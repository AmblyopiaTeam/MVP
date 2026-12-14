export const API_BASE = import.meta.env.VITE_API_URL ?? "/api";

export const MEDIAPIPE_BASE =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
export const MEDIAPIPE_MODEL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

export const CAMERA_TUNING = {
  patchRatio: 0.6,
  minEyeTexture: 2.5,
  sampleMs: 400,
  patchOnAfter: 2,
  patchOffAfter: 4,
  faceLostAfter: 2,
} as const;
