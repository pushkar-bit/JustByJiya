import { useEffect, useRef, useState, useCallback } from 'react';
import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';

const useHandTracking = (videoRef) => {
    const [landmarks, setLandmarks] = useState(null);
    const [isReady, setIsReady] = useState(false);
    const [error, setError] = useState(null);
    const [facingMode, setFacingMode] = useState('user');
    const handsRef = useRef(null);
    const cameraRef = useRef(null);

    // Fingertip Indices: Thumb: 4, Index: 8, Middle: 12, Ring: 16, Pinky: 20
    const FINGERTIP_INDICES = [4, 8, 12, 16, 20];

    const onResults = useCallback((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            setLandmarks(results.multiHandLandmarks[0]);
        } else {
            setLandmarks(null);
        }
    }, []);

    const initHands = useCallback(() => {
        handsRef.current = new Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        handsRef.current.setOptions({
            maxNumHands: 1,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });

        handsRef.current.onResults(onResults);
    }, [onResults]);

    const startTracking = useCallback(async () => {
        if (!videoRef.current) {
            console.log("No video element found yet.");
            return;
        }

        if (!handsRef.current) {
            console.log("Initializing hands...");
            initHands();
        }

        try {
            console.log("Starting camera...");
            cameraRef.current = new Camera(videoRef.current, {
                onFrame: async () => {
                    if (videoRef.current && handsRef.current) {
                        try {
                            await handsRef.current.send({ image: videoRef.current });
                        } catch (e) {
                            console.error("Hands send error:", e);
                        }
                    }
                },
                width: 1280,
                height: 720,
                facingMode: facingMode
            });

            await cameraRef.current.start();
            console.log("Camera started successfully.");
            setIsReady(true);
            setError(null);
        } catch (err) {
            console.error("Camera error:", err);
            setError("Camera access denied or device not found.");
            setIsReady(false);
        }
    }, [videoRef, facingMode, initHands]);

    const stopTracking = useCallback(() => {
        if (cameraRef.current) {
            cameraRef.current.stop();
            cameraRef.current = null;
        }
        setIsReady(false);
    }, []);

    const switchCamera = useCallback(() => {
        stopTracking();
        setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    }, [stopTracking]);

    const calculateDistance = (p1, p2) => {
        return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
    };

    const calculateAngle = (p1, p2) => {
        const angle = Math.atan2(p1.y - p2.y, p2.x - p1.x) - Math.PI / 2;
        return angle;
    };

    const getRecommendation = useCallback(() => {
        if (!landmarks) return 'short_oval';

        try {
            const p0 = landmarks[0];   // Wrist
            const p5 = landmarks[5];   // Index MCP
            const p9 = landmarks[9];   // Middle MCP
            const p12 = landmarks[12]; // Middle Tip
            const p17 = landmarks[17]; // Pinky MCP

            const fingerLen = calculateDistance(p9, p12);
            const palmLen = calculateDistance(p0, p9);
            const handWidth = calculateDistance(p5, p17);

            const ratio = fingerLen / palmLen;
            const widthRatio = handWidth / palmLen;

            if (ratio > 0.8) return 'almond';
            if (widthRatio > 1.2) return 'long_square';
            return 'short_oval';
        } catch (e) {
            return 'short_oval';
        }
    }, [landmarks]);

    const getAdvancedFingerData = useCallback(() => {
        if (!landmarks) return [];

        const fingerIndices = [
            { tip: 4, base: 2, id: 'thumb' },
            { tip: 8, base: 5, id: 'index' },
            { tip: 12, base: 9, id: 'middle' },
            { tip: 16, base: 13, id: 'ring' },
            { tip: 20, base: 17, id: 'pinky' }
        ];

        return fingerIndices.map(f => {
            const tip = landmarks[f.tip];
            const base = landmarks[f.base];
            return {
                id: f.id,
                x: tip.x,
                y: tip.y,
                angle: calculateAngle(base, tip),
                distance: calculateDistance(base, tip)
            };
        });
    }, [landmarks]);

    const getFingerCoordinates = useCallback(() => {
        if (!landmarks) return [];
        return FINGERTIP_INDICES.map(idx => ({
            index: idx,
            x: landmarks[idx].x,
            y: landmarks[idx].y,
            z: landmarks[idx].z || 0
        }));
    }, [landmarks, FINGERTIP_INDICES]);

    useEffect(() => {
        let active = true;
        const start = async () => {
            if (!videoRef.current) {
                let attempts = 0;
                while (!videoRef.current && attempts < 20) {
                    await new Promise(r => setTimeout(r, 100));
                    attempts++;
                }
            }
            if (active && videoRef.current) startTracking();
        };
        start();
        return () => {
            active = false;
            stopTracking();
        };
    }, [facingMode]); // Removed startTracking/stopTracking to prevent potential loops

    return {
        landmarks,
        isReady,
        error,
        startTracking,
        stopTracking,
        switchCamera,
        getFingerCoordinates,
        getAdvancedFingerData,
        getRecommendation,
        handDetected: !!landmarks
    };
};

export { useHandTracking };
export default useHandTracking;
