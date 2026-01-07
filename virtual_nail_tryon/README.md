# Virtual Nail Try-On

A real-time virtual nail try-on application using OpenCV and MediaPipe.

## Features
- **Real-time hand tracking**: Uses MediaPipe to detect hand landmarks.
- **Dynamic Recommendation**: Analyzes finger proportions to suggest the best nail style.
- **Smart Overlay**: Automatically resizes and rotates nail assets to fit your fingers.
- **Seamless Blending**: Alpha blending for realistic nail application.

## Structure
- `app/`: Core logic (Camera, Hand Detection, Overlay, Recommender).
- `assets/nails/`: Transparent PNG nail designs.
- `main.py`: Entry point for the application.

## Installation
1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Usage
Run the application:
```bash
python main.py
```
- Position your hand in front of the camera.
- The system will detect your hand and overlay the recommended nail style.
- Press **ESC** to exit.

## Recommended Styles
- **Short Fingers**: Short Oval
- **Long Fingers**: Almond
- **Wide Nail Bed**: Long Square
