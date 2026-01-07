import numpy as np
import cv2
import math

def calculate_distance(p1, p2):
    """Calculate Euclidean distance between two points (x, y)."""
    return math.sqrt((p2[0] - p1[0])**2 + (p2[1] - p1[1])**2)

def calculate_angle(p1, p2):
    """Calculate the angle of the line connecting p1 and p2 in degrees."""
    # p1 is usually the base (MCP), p2 is the tip
    angle = math.degrees(math.atan2(p1[1] - p2[1], p2[0] - p1[0])) - 90
    return angle

def overlay_transparent(background, overlay, x, y):
    """
    Overlay a transparent PNG image onto a background image.
    Handles alpha blending correctly.
    """
    bg_h, bg_w = background.shape[:2]
    h, w = overlay.shape[:2]

    if x >= bg_w or y >= bg_h or x + w <= 0 or y + h <= 0:
        return background

    # Calculate regions to overlay
    x1, y1 = max(0, x), max(0, y)
    x2, y2 = min(bg_w, x + w), min(bg_h, y + h)

    ol_x1, ol_y1 = x1 - x, y1 - y
    ol_x2, ol_y2 = ol_x1 + (x2 - x1), ol_y1 + (y2 - y1)

    overlay_crop = overlay[ol_y1:ol_y2, ol_x1:ol_x2]
    background_crop = background[y1:y2, x1:x2]

    if overlay_crop.shape[2] == 4:
        alpha = overlay_crop[:, :, 3] / 255.0
        for c in range(3):
            background[y1:y2, x1:x2, c] = (
                (1 - alpha) * background_crop[:, :, c] +
                alpha * overlay_crop[:, :, c]
            )
    else:
        background[y1:y2, x1:x2] = overlay_crop

    return background
