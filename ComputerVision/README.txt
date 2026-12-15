# ---- Core: required to run cv.py (real-time session monitor) ----
ultralytics>=8.3.0        # YOLO11 detection model (eye_normal / eye_patched)
opencv-python>=4.8.0      # camera capture, drawing, video I/O
numpy>=1.24.0
mediapipe>=0.10.14        # Face Landmarker (Tasks API) for blink detection

# ---- Notebook only: training / evaluation (notebooks/*.ipynb) ----
pandas>=2.0.0
matplotlib>=3.7.0
scikit-learn>=1.3.0

# PyTorch is installed automatically with ultralytics.
# For NVIDIA GPU support, install the CUDA build first: https://pytorch.org/get-started/locally/
