import os
import cv2
import numpy as np
from .utils import overlay_transparent, calculate_angle, calculate_distance

class NailOverlay:
    def __init__(self, assets_dir):
        """Pre-load all nail assets from the specified directory."""
        self.nail_assets = {}
        if not os.path.exists(assets_dir):
            print(f"Error: Assets directory {assets_dir} does not exist.")
            return

        for filename in os.listdir(assets_dir):
            if filename.endswith(".png"):
                path = os.path.join(assets_dir, filename)
                img = cv2.imread(path, cv2.IMREAD_UNCHANGED)
                if img is not None:
                    # Store both by filename and full path for flexibility
                    self.nail_assets[filename] = img
                    self.nail_assets[path] = img
                else:
                    print(f"Warning: Failed to load {path}")

    def apply_nails(self, frame, finger_data, nail_path):
        """
        Place nails on fingers based on tip/base coordinates.
        finger_data: list of {'tip': (x,y), 'base': (x,y)}
        nail_path: key or path to a pre-loaded nail asset
        """
        if not finger_data or nail_path not in self.nail_assets:
            return frame

        nail_img = self.nail_assets[nail_path]

        for finger in finger_data:
            tip = finger['tip']
            base = finger['base']

            # Calculate orientation and scale
            angle = calculate_angle(base, tip)
            dist = calculate_distance(base, tip)
            
            # Scale nail relative to finger size
            nail_w = int(dist * 0.45)
            # Make sure it's at least 1px
            nail_w = max(1, nail_w)
            nail_h = int(dist * 0.75)
            nail_h = max(1, nail_h)

            # Resize and rotate nail
            resized_nail = cv2.resize(nail_img, (nail_w, nail_h))
            
            # Rotation matrix
            center = (nail_w // 2, nail_h // 2)
            M = cv2.getRotationMatrix2D(center, angle, 1.0)
            
            # Rotate and clip
            rotated_nail = cv2.warpAffine(
                resized_nail, M, (nail_w, nail_h), 
                flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0,0,0,0)
            )

            # Offset to center on tip
            offset_x = tip[0] - nail_w // 2
            offset_y = tip[1] - nail_h // 2
            
            frame = overlay_transparent(frame, rotated_nail, offset_x, offset_y)
        
        return frame
