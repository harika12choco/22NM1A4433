import { Router } from 'express';
import { shortenUrl, getUrlStatistics } from '../controllers/urlController';

const router = Router();

// Route to shorten URLs
router.post('/shorten', shortenUrl);

// Route to get statistics for a shortened URL
router.get('/stats/:shortcode', getUrlStatistics);

export default router;