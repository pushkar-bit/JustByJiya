import os
from .utils import calculate_distance

class NailRecommender:
    def __init__(self, assets_dir):
        """Initialize with the directory containing nail assets."""
        self.assets_dir = assets_dir

    def recommend(self, pixel_lms):
        """
        Analyze hand landmarks and recommend a nail style asset path.
        short fingers → short_oval.png
        long fingers → almond.png
        wide hand → long_square.png
        """
        if not pixel_lms or len(pixel_lms) < 21:
            return os.path.join(self.assets_dir, "short_oval.png")

        try:
            # Indices for landmarks
            p0 = pixel_lms[0]   # Wrist
            p5 = pixel_lms[5]   # Index MCP
            p9 = pixel_lms[9]   # Middle MCP
            p12 = pixel_lms[12] # Middle Tip
            p17 = pixel_lms[17] # Pinky MCP

            # Finger length (middle finger)
            finger_len = calculate_distance(p9, p12)
            # Palm length (approximate)
            palm_len = calculate_distance(p0, p9)
            # Hand width (knuckles)
            hand_width = calculate_distance(p5, p17)

            ratio = finger_len / palm_len if palm_len > 0 else 0
            width_ratio = hand_width / palm_len if palm_len > 0 else 0

            # Recommendation logic
            if ratio > 0.8:
                style = "almond.png"
            elif width_ratio > 1.2:
                style = "long_square.png"
            else:
                style = "short_oval.png"
                
            return os.path.join(self.assets_dir, style)
            
        except Exception:
            return os.path.join(self.assets_dir, "short_oval.png")
