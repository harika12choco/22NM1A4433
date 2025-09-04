import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const shortenUrl = async (longUrl, validityPeriod, shortcode) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/shorten`, {
            longUrl,
            validityPeriod,
            shortcode
        });
        return response.data;
    } catch (error) {
        throw new Error('Error shortening URL: ' + error.message);
    }
};

export const getUrlStatistics = async (shortcode) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/stats/${shortcode}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching URL statistics: ' + error.message);
    }
};