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

def main():
    # Define absolute paths
    assets_dir = os.path.join(module_path, "assets", "nails")
    
    # Initialize components
    try:
        cam = Camera(camera_index=0)
    except Exception as e:
        print(f"Error: {e}")
        return

    detector = HandDetector()
    overlay = NailOverlay(assets_dir)
    recommender = NailRecommender(assets_dir)

    print("Virtual Nail Try-On Started...")
    print("Press ESC to exit.")

    while True:
        frame = cam.get_frame()
        if frame is None:
            print("Failed to grab frame.")
            break

        # 1. Detect Hand
        if detector.process(frame):
            pixel_lms = detector.get_pixel_landmarks(frame)
            
            if pixel_lms:
                # 2. Get Recommendation (returns asset path)
                recommended_path = recommender.recommend(pixel_lms)
                
                # 3. Get finger data (structured for overlay)
                finger_data = detector.get_finger_data(pixel_lms)
                
                # 4. Apply Overlay
                frame = overlay.apply_nails(frame, finger_data, recommended_path)
                
                # Display recommendation name on screen
                style_name = os.path.basename(recommended_path).replace(".png", "").replace("_", " ").title()
                cv2.putText(
                    frame, f"Style: {style_name}", 
                    (10, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2
                )

        # Show the result
        cv2.imshow("Virtual Nail Try-On", frame)

        # ESC to exit
        if cv2.waitKey(1) & 0xFF == 27:
            print("Exiting...")
            break

    cam.release()

if __name__ == "__main__":
    main()
