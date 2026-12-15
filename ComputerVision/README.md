# Lazy Eye (Amblyopia) Patch Therapy Monitor

A real-time computer-vision app that watches a webcam during eye-patch therapy for amblyopia ("lazy eye") and automatically **times how long the patch is actually worn**. It warns the user when the patch is removed, when both eyes are covered, or when the uncovered eye is closed for too long.

Detection is done with a custom-trained **YOLO11** model, and eye-closure is measured with **MediaPipe Face Landmarker** blendshapes.

---

## How it works

1. **YOLO** detects two classes in each frame: `eye_normal` (uncovered eye) and `eye_patched` (eye under a patch).
2. **MediaPipe Face Landmarker** estimates how closed the uncovered eye is (blink score).
3. A **session state machine** votes over the last 50 frames (80% agreement needed) to avoid flicker, then decides whether the timer runs.

| Situation | State | Timer |
|---|---|---|
| 1 patched + 1 normal eye | `THERAPY` | Running |
| 1 normal eye only (patch assumed on the other) | `THERAPY` | Running |
| Both eyes visible | `BOTH_OPEN` | Paused + warning |
| Both eyes patched | `BOTH_PATCHED` | Paused + warning |
| No face / no eye detected | `LOST` | Paused + warning |
| Uncovered eye closed for 2 s | alert | Paused + beep |

When the session ends (press **q**), a summary is saved to `session_log.json` with total therapy time, paused time, and a timeline of events.

---

## Project structure

```
.
├── cv.py                  # Real-time monitoring app
├── requirements.txt
├── models/
│   └── best (1).pt        # Trained YOLO weights (eye_normal / eye_patched)
├── notebooks/
│   └── *.ipynb            # Dataset generation + YOLO training/evaluation (Kaggle)
└── face_landmarker.task   # MediaPipe model (download, see below)
```

---

## Installation

**Requirements:** Python 3.9 – 3.12, a webcam.

```bash
# 1. (Recommended) create a virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

# 2. Install dependencies
pip install -r requirements.txt
```

### Download the MediaPipe model

Place `face_landmarker.task` in the project root (next to `cv.py`):

```bash
curl -o face_landmarker.task https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
```

---

## Usage

```bash
python cv.py
```

- A window opens showing the camera feed, the therapy timer, and a status message.
- Press **q** to stop. The session summary is written to `session_log.json`.

### Configuration

Settings are at the top of `cv.py`:

| Setting | Default | Description |
|---|---|---|
| `VIDEO_SOURCE` | `0` | Webcam index, or a path to a video file |
| `YOLO_DEVICE` | `"cpu"` | Use `0` for an NVIDIA GPU |
| `YOLO_CONF` | `0.2` | Detection confidence threshold |
| `CLOSED_SECONDS` | `2.0` | Seconds of eye closure before the alert |
| `BLINK_THRESHOLD` | `0.5` | Blink score above which the eye counts as closed |
| `CONFIRM_FRAMES` / `CONFIRM_RATIO` | `50` / `0.8` | Temporal voting window for stable state changes |
| `OUTPUT_VIDEO` | `None` | Set e.g. `"annotated_output.mp4"` to save the annotated video |
| `SHOW_WINDOW` | `True` | Show the live preview window |

Paths can also be overridden with environment variables:

```bash
set YOLO_WEIGHTS=C:\path\to\best.pt
set LANDMARKER_PATH=C:\path\to\face_landmarker.task
```

---

## Model training (notebook)

The notebook in `notebooks/` was run on Kaggle and covers the full training pipeline:

1. **Synthetic dataset generation:** takes face images (the Kaggle *Human Faces* dataset) and, using MediaPipe landmarks, draws a randomly styled patch (plain, skin, pattern, fabric, pirate, velcro) over one eye. Each face yields a clean and a patched version, and both always go to the same split (80/10/10) to avoid leakage.
2. **Detection model:** YOLO11n trained for up to 50 epochs at 640 px.
3. **Classification model:** YOLO11n-cls (patch / no patch) trained at 224 px for comparison.

### Results (test split, 1,402 images)

| Model | Metric | Score |
|---|---|---|
| Detection (YOLO11n) | Precision / Recall | 0.994 / 0.998 |
| Detection (YOLO11n) | mAP50 / mAP50-95 | 0.994 / 0.953 |
| Classification (YOLO11n-cls) | Top-1 accuracy | 0.996 |
| Detector used as patch / no-patch classifier | Accuracy | 0.999 |

> These results are on **synthetic** patches. Real-world performance may differ depending on lighting, camera, and patch type, so test with real patches and adjust `YOLO_CONF` if needed.

---

## Troubleshooting

- **`YOLO weights not found`**: make sure the weights file is at `models/best (1).pt`, or set `YOLO_WEIGHTS`.
- **`MediaPipe model file not found`**: download `face_landmarker.task` (see above) or set `LANDMARKER_PATH`.
- **`Could not open video source`**: try another camera index in `VIDEO_SOURCE` (`1`, `2`, ...) and close other apps using the camera.
- **Low FPS**: set `YOLO_DEVICE = 0` if you have an NVIDIA GPU, or reduce `YOLO_IMGSZ`.

---

## Disclaimer

This project is an educational tool to help track patch-wearing time. It is **not a medical device** and does not replace the advice of an eye-care professional.
