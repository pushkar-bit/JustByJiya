from flask import Flask, Response, render_template_string
import cv2
import os
import sys

# Ensure the module directory is in path for imports
module_path = os.path.dirname(os.path.abspath(__file__))
if module_path not in sys.path:
    sys.path.append(module_path)

from app.camera import Camera
from app.hand_detector import HandDetector
from app.nail_overlay import NailOverlay
from app.recommender import NailRecommender

app = Flask(__name__)

# Initialize components globally
assets_dir = os.path.join(module_path, "assets", "nails")
detector = HandDetector()
overlay = NailOverlay(assets_dir)
recommender = NailRecommender(assets_dir)
cam = Camera(camera_index=0)

def generate_frames():
    while True:
        frame = cam.get_frame()
        if frame is None:
            break

        # 1. Detect Hand
        if detector.process(frame):
            pixel_lms = detector.get_pixel_landmarks(frame)
            
            if pixel_lms:
                # 2. Get Recommendation
                recommended_path = recommender.recommend(pixel_lms)
                
                # 3. Get finger data
                finger_data = detector.get_finger_data(pixel_lms)
                
                # 4. Apply Overlay
                frame = overlay.apply_nails(frame, finger_data, recommended_path)
                
                # Display recommendation name
                style_name = os.path.basename(recommended_path).replace(".png", "").replace("_", " ").title()
                cv2.putText(
                    frame, f"Style: {style_name}", 
                    (10, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2
                )

        # Encode frame as JPEG
        ret, buffer = cv2.imencode('.jpg', frame)
        frame = buffer.tobytes()
        
        # Stream the frame
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/')
def index():
    # Simple HTML page with centered video stream
    html_content = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Virtual Nail Try-On</title>
        <style>
            body { 
                background: #121212; 
                color: white; 
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                display: flex; 
                flex-direction: column; 
                align-items: center; 
                justify-content: center; 
                height: 100vh; 
                margin: 0;
            }
            .container {
                text-align: center;
                background: #1e1e1e;
                padding: 20px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            }
            img { 
                border-radius: 10px; 
                border: 2px solid #333;
                max-width: 90vw;
            }
            h1 { margin-bottom: 20px; color: #ff4081; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>✨ Virtual Nail Try-On ✨</h1>
            <img src="{{ url_for('video_feed') }}">
            <p>Show your hand to the camera to try on nails!</p>
        </div>
    </body>
    </html>
    """
    return render_template_string(html_content)

@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

if __name__ == "__main__":
    # Run the server on localhost:5000
    print("Starting server at http://127.0.0.1:5000")
    app.run(host='0.0.0.0', port=5000, debug=False)
