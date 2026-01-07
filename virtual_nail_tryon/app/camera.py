import cv2

class Camera:
    def __init__(self, camera_index=0):
        """Initialize the webcam."""
        self.cap = cv2.VideoCapture(camera_index)
        if not self.cap.isOpened():
            raise Exception("Could not open webcam.")

    def get_frame(self):
        """Read a frame, flip it horizontally, and return."""
        ret, frame = self.cap.read()
        if not ret:
            return None
        # Flip frame for a mirror effect
        frame = cv2.flip(frame, 1)
        return frame

    def release(self):
        """Safely release the camera and close windows."""
        self.cap.release()
        cv2.destroyAllWindows()
