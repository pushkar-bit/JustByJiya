import os
import cv2
import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
import numpy as np

class HandDetector:
    def __init__(self, mode=False, max_hands=1, detection_con=0.7, track_con=0.7):
        """Initialize MediaPipe Hand Landmarker Task."""
        # Path to the model file
        model_path = os.path.join(os.path.dirname(__file__), "hand_landmarker.task")
        
        # Initialize the Task API
        base_options = python.BaseOptions(model_asset_path=model_path)
        options = vision.HandLandmarkerOptions(
            base_options=base_options,
            num_hands=max_hands,
            min_hand_detection_confidence=detection_con,
            min_hand_presence_confidence=track_con,
            running_mode=vision.RunningMode.IMAGE
        )
        self.detector = vision.HandLandmarker.create_from_options(options)
        self.results = None

    def process(self, frame):
        """Process frame and find hand landmarks using the Task API."""
        # Convert BGR to RGB
        img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        # Create MediaPipe Image object
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=img_rgb)
        
        # Detect landmarks
        self.results = self.detector.detect(mp_image)
        return len(self.results.hand_landmarks) > 0

    def get_pixel_landmarks(self, frame):
        """Extract all landmarks in pixel coordinates."""
        pixel_lms = {}
        if self.results and self.results.hand_landmarks:
            h, w, _ = frame.shape
            # Focus on the first hand detected
            hand_lms = self.results.hand_landmarks[0]
            for i, lm in enumerate(hand_lms):
                pixel_lms[i] = (int(lm.x * w), int(lm.y * h))
        return pixel_lms

    def get_finger_data(self, pixel_lms):
        """
        Organize landmarks into finger-specific tip and base pairs.
        Thumb: 4 (tip), 2 (base)
        Index: 8 (tip), 5 (base)
        Middle: 12 (tip), 9 (base)
        Ring: 16 (tip), 13 (base)
        Pinky: 20 (tip), 17 (base)
        """
        if not pixel_lms:
            return []
            
        finger_indices = [
            (4, 2), (8, 5), (12, 9), (16, 13), (20, 17)
        ]
        
        finger_data = []
        for tip_id, base_id in finger_indices:
            # Check if IDs exist in pixel_lms
            if tip_id in pixel_lms and base_id in pixel_lms:
                finger_data.append({
                    'tip': pixel_lms[tip_id],
                    'base': pixel_lms[base_id],
                    'id': tip_id
                })
        return finger_data
