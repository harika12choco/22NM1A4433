import { Request, Response } from 'express';
import shortenerService from '../services/shortenerService';
import statsService from '../services/statsService';

const urlController = {
    shortenUrl: async (req: Request, res: Response) => {
        const { longUrl, validityPeriod, shortcode } = req.body;

        try {
            const result = await shortenerService.shortenUrl(longUrl, validityPeriod, shortcode);
            res.status(201).json(result);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    getUrlStatistics: async (req: Request, res: Response) => {
        const { shortcode } = req.params;

        try {
            const stats = await statsService.getStatistics(shortcode);
            res.status(200).json(stats);
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    },

    getAllStatistics: async (req: Request, res: Response) => {
        try {
            const allStats = await statsService.getAllStatistics();
            res.status(200).json(allStats);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

export default urlController;