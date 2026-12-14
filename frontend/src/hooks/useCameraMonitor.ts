import { useEffect, useRef, useState } from "react";
import { CAMERA_TUNING, MEDIAPIPE_BASE, MEDIAPIPE_MODEL } from "../lib/constants";
import type { MonitorMode, Pt } from "../types/monitor";

const MP_BASE = MEDIAPIPE_BASE;
const MP_MODEL = MEDIAPIPE_MODEL;

/** Tuning knobs. Open the app with ?debug to see the live eye-texture numbers while calibrating. */
export const PATCH_RATIO = CAMERA_TUNING.patchRatio;
export const MIN_EYE_TEXTURE = CAMERA_TUNING.minEyeTexture;
const SAMPLE_MS = CAMERA_TUNING.sampleMs;
const PATCH_ON_AFTER = CAMERA_TUNING.patchOnAfter;
const PATCH_OFF_AFTER = CAMERA_TUNING.patchOffAfter;
const FACE_LOST_AFTER = CAMERA_TUNING.faceLostAfter;

let landmarkerPromise: Promise<any> | null = null;
function loadLandmarker(): Promise<any> {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision: any = await import(/* @vite-ignore */ `${MP_BASE}/vision_bundle.mjs`);
      const files = await vision.FilesetResolver.forVisionTasks(`${MP_BASE}/wasm`);
      const make = (delegate: "GPU" | "CPU") =>
        vision.FaceLandmarker.createFromOptions(files, {
          baseOptions: { modelAssetPath: MP_MODEL, delegate },
          runningMode: "VIDEO",
          numFaces: 1,
        });
      try { return await make("GPU"); } catch { return await make("CPU"); }
    })().catch((e) => { landmarkerPromise = null; throw e; });
  }
  return landmarkerPromise;
}

const EYE_L = { corners: [362, 263], ring: [362, 263, 386, 374, 385, 380, 387, 373] };
const EYE_R = { corners: [33, 133], ring: [33, 133, 159, 145, 160, 144, 158, 153] };
const SW = 64, SH = 40;

/** Mean absolute pixel gradient inside the eye box. High = visible eye, low = flat patch. */
function eyeTexture(ctx: CanvasRenderingContext2D, video: HTMLVideoElement, lm: Pt[], eye: typeof EYE_L): number | null {
  const W = video.videoWidth, H = video.videoHeight;
  const a = lm[eye.corners[0]], b = lm[eye.corners[1]];
  const ew = Math.hypot((a.x - b.x) * W, (a.y - b.y) * H);
  if (!(ew >= 10)) return null;
  const cx = ((a.x + b.x) / 2) * W;
  const cy = (eye.ring.reduce((s, i) => s + lm[i].y, 0) / eye.ring.length) * H;
  const hw = ew * 0.7, hh = ew * 0.45;
  ctx.drawImage(video, cx - hw, cy - hh, hw * 2, hh * 2, 0, 0, SW, SH);
  const d = ctx.getImageData(0, 0, SW, SH).data;
  const g = new Float32Array(SW * SH);
  for (let i = 0; i < g.length; i++) g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
  let sum = 0;
  for (let y = 0; y < SH - 1; y++)
    for (let x = 0; x < SW - 1; x++) {
      const i = y * SW + x;
      sum += Math.abs(g[i + 1] - g[i]) + Math.abs(g[i + SW] - g[i]);
    }
  return sum / ((SW - 1) * (SH - 1));
}


export function useCameraMonitor(enabled: boolean) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<MonitorMode>("loading"); // full = face + patch, face = face only, none = nothing
  const [facePresent, setFacePresent] = useState(false);
  const [patchOn, setPatchOn] = useState(false);
  const [attention, setAttention] = useState(100);
  const [lost, setLost] = useState(0);
  const [error, setError] = useState("");
  const [eyes, setEyes] = useState<[number, number] | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setMode("loading"); setFacePresent(false); setPatchOn(false); setAttention(100); setLost(0); setError(""); setEyes(null);
    if (!enabled) return;

    let stream: MediaStream | null = null;
    let timer: number | undefined;
    let cancelled = false;
    const samples: boolean[] = [];
    let faceNow = false, faceMiss = 0, patchNow = false, patchYes = 0, patchNo = 0;

    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) { setError("The camera needs a secure page (https or localhost)."); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      } catch (error) {
        const permissionDenied =
          error instanceof DOMException &&
          (error.name === "NotAllowedError" || error.name === "PermissionDeniedError");
        setError(
          permissionDenied
            ? "Camera access is blocked. Allow camera access for this site in your browser settings, then press Try again."
            : "Could not access the camera. Check your camera connection and browser settings, then press Try again.",
        );
        return;
      }
      if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
      stream.getVideoTracks()[0]?.addEventListener("ended", () => setError("The camera stopped working."));

      const v = videoRef.current;
      if (!v) { setError("Could not show the camera."); return; }
      v.srcObject = stream;
      await v.play().catch(() => {});

      let lm: any = null, fd: any = null;
      try { lm = await loadLandmarker(); setMode("full"); }
      catch {
        const FD = (window as any).FaceDetector;
        if (FD) { fd = new FD({ fastMode: true, maxDetectedFaces: 1 }); setMode("face"); } else { setMode("none"); return; }
      }
      if (cancelled) return;

      const cv = document.createElement("canvas"); cv.width = SW; cv.height = SH;
      const ctx = cv.getContext("2d", { willReadFrequently: true })!;
      let busy = false;

      timer = window.setInterval(async () => {
        if (busy || cancelled || v.readyState < 2 || !v.videoWidth) return;
        busy = true;
        try {
          let face = false;
          let patchSample: boolean | null = null;
          if (lm) {
            const pts: Pt[] | undefined = lm.detectForVideo(v, performance.now()).faceLandmarks?.[0];
            if (pts) {
              face = true;
              const l = eyeTexture(ctx, v, pts, EYE_L), r = eyeTexture(ctx, v, pts, EYE_R);
              if (l !== null && r !== null) {
                setEyes([Math.round(l * 10) / 10, Math.round(r * 10) / 10]);
                const hi = Math.max(l, r), lo = Math.min(l, r);
                if (hi >= MIN_EYE_TEXTURE) patchSample = lo / hi < PATCH_RATIO;
              }
            }
          } else {
            face = (await fd.detect(v)).length > 0;
          }

          // face presence (debounced)
          if (face) { faceMiss = 0; faceNow = true; }
          else if (++faceMiss >= FACE_LOST_AFTER && faceNow) { faceNow = false; setLost((n) => n + 1); }
          setFacePresent(faceNow);

          // patch state (debounced; unknown samples keep the previous state)
          if (lm && face && patchSample !== null) {
            if (patchSample) { patchYes++; patchNo = 0; if (patchYes >= PATCH_ON_AFTER) patchNow = true; }
            else { patchNo++; patchYes = 0; if (patchNo >= PATCH_OFF_AFTER) patchNow = false; }
          }
          setPatchOn(patchNow);

          samples.push(faceNow); if (samples.length > 20) samples.shift();
          setAttention(Math.round((100 * samples.filter(Boolean).length) / samples.length));
        } catch { /* skip this frame */ }
        busy = false;
      }, SAMPLE_MS);
    })();

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      stream?.getTracks().forEach((t) => t.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
    };
  }, [enabled, attempt]);

  return { videoRef, mode, facePresent, patchOn, attention, lost, error, eyes, restart: () => setAttempt((n) => n + 1) };
}