import axios from 'axios';

const API_URL = '/api/ai';

/**
 * Sends the hand photo and style preferences to the backend for AI recommendations.
 * @param {File} handImage - The image file of the user's hand.
 * @param {string} stylePreferences - User-provided style notes.
 * @param {string} token - Auth token for the protected route.
 */
export const getRecommendations = async (handImage, stylePreferences, token) => {
    const formData = new FormData();
    formData.append('handImage', handImage);
    formData.append('stylePreferences', stylePreferences);

    const response = await axios.post(`${API_URL}/recommend`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};
