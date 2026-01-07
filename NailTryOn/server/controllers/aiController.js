const OpenAI = require('openai');
const Nail = require('../models/Nail');
const { detectSkinTone } = require('../utils/skinToneDetector');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Controller to handle AI recommendations.
 * 1. Detect skin tone from uploaded image.
 * 2. Get user style preferences.
 * 3. Fetch available nail designs.
 * 4. Use OpenAI to recommend the best matches.
 */
exports.getAIRecommendations = async (req, res) => {
    try {
        const { stylePreferences } = req.body;
        const imageBuffer = req.file ? req.file.buffer : null;

        if (!imageBuffer) {
            return res.status(400).json({ message: 'Hand photo is required for skin tone detection.' });
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({ message: 'OpenAI API key is missing. Please contact administrator.' });
        }

        // 1. Detect Skin Tone
        const skinInfo = await detectSkinTone(imageBuffer);

        // 2. Fetch all nail designs
        const allNails = await Nail.find();

        // 3. Prepare prompt for OpenAI
        const nailListString = allNails.map(n => `ID: ${n._id}, Name: ${n.name}, Category: ${n.category}, Description: ${n.description}`).join('\n');

        const prompt = `
      You are a fashion expert assistant for NailAura, an AR nail try-on brand.
      User has the following skin tone: ${skinInfo.category} (Hex: ${skinInfo.hex}).
      User style preferences: ${stylePreferences || 'None specified'}.
      
      Available Nail Designs:
      ${nailListString}
      
      Please recommend the top 3 nail designs from the list above that would best suit the user's skin tone and style preferences.
      Provide the response in JSON format:
      {
        "recommendations": [
          {
            "nailId": "ID of the nail",
            "reason": "Short reason why this suits them (max 20 words)"
          }
        ],
        "overallAdvice": "A short general tip for their skin tone"
      }
    `;

        // 4. Call OpenAI
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo-0125",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
        });

        const aiResult = JSON.parse(response.choices[0].message.content);

        // 5. Enrich suggestions with full nail data
        const enhancedRecommendations = aiResult.recommendations.map(rec => {
            const nailData = allNails.find(n => n._id.toString() === rec.nailId);
            return {
                ...nailData.toObject(),
                reason: rec.reason
            };
        }).filter(n => n.name); // Filter out any that weren't found

        res.json({
            skinTone: skinInfo,
            recommendations: enhancedRecommendations,
            overallAdvice: aiResult.overallAdvice
        });

    } catch (error) {
        console.error('AI Recommendation Error:', error);
        res.status(500).json({ message: 'Failed to get AI recommendations.', error: error.message });
    }
};
