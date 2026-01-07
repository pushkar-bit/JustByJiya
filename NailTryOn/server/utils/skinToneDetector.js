const sharp = require('sharp');

/**
 * Detects the skin tone category from an image buffer.
 * It resizes the image to a small scale, calculates the average color,
 * and maps it to a human-readable skin tone category.
 */
const detectSkinTone = async (imageBuffer) => {
    try {
        // Resize to 100x100 and get stats to find average color
        const stats = await sharp(imageBuffer)
            .resize(100, 100, { fit: 'cover' })
            .stats();

        const { channels } = stats;
        const r = Math.round(channels[0].mean);
        const g = Math.round(channels[1].mean);
        const b = Math.round(channels[2].mean);

        // Convert to hex for reference
        const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;

        // Categorization logic based on RGB brightness and saturation
        // This is a simplified heuristic
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;

        let category = 'Medium';
        if (brightness > 200) {
            category = 'Fair/Light';
        } else if (brightness > 150) {
            category = 'Medium';
        } else if (brightness > 100) {
            category = 'Tan/Olive';
        } else {
            category = 'Deep/Dark';
        }

        return {
            r, g, b,
            hex,
            category
        };
    } catch (error) {
        console.error('Skin tone detection error:', error);
        return { category: 'Unknown', error: error.message };
    }
};

module.exports = { detectSkinTone };
