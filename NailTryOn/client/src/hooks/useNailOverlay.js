import { useRef, useCallback } from 'react';

/**
 * Hook for managing nail overlay rendering logic
 * Includes LERP smoothing and distance-based scaling
 */
const useNailOverlay = () => {
    const smoothedPoints = useRef({});

    // Linear Interpolation for smoothing
    const lerp = (start, end, amt) => {
        return (1 - amt) * start + amt * end;
    };

    /**
     * Calculates the target position and scale for a nail image
     * @param {Object} landmark - Current fingertip landmark
     * @param {Object} baseLandmark - Knuckle landmark for distance scaling
     * @param {number} userScale - Global scale multiplier from context
     * @param {string} id - Unique ID for the finger (e.g., 'index')
     */
    const getOverlayTransform = useCallback((landmark, baseLandmark, userScale, id) => {
        if (!landmark || !baseLandmark) return null;

        // Smoothing factor (0.3 = smooth, 1.0 = instant)
        const factor = 0.4;

        // Initialize or update smoothed coordinates
        if (!smoothedPoints.current[id]) {
            smoothedPoints.current[id] = { x: landmark.x, y: landmark.y };
        } else {
            smoothedPoints.current[id].x = lerp(smoothedPoints.current[id].x, landmark.x, factor);
            smoothedPoints.current[id].y = lerp(smoothedPoints.current[id].y, landmark.y, factor);
        }

        // Calculate distance between fingertip and knuckle for scaling
        // This makes nails look bigger when the hand is closer to the camera
        const dx = landmark.x - baseLandmark.x;
        const dy = landmark.y - baseLandmark.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Base scale Factor
        const baseScale = distance * 400 * userScale;

        return {
            x: smoothedPoints.current[id].x,
            y: smoothedPoints.current[id].y,
            scale: baseScale,
            rotation: Math.atan2(dy, dx) + Math.PI / 2 // Rotate nail to align with finger
        };
    }, []);

    return { getOverlayTransform };
};

export { useNailOverlay };
export default useNailOverlay;
