import { Request, Response, NextFunction } from 'express';

export const validateUrlInput = (req: Request, res: Response, next: NextFunction) => {
    const { urls } = req.body;

    if (!Array.isArray(urls) || urls.length === 0 || urls.length > 5) {
        return res.status(400).json({ error: 'You must provide between 1 and 5 URLs.' });
    }

    for (const urlObj of urls) {
        const { longUrl, validityPeriod, shortcode } = urlObj;

        // Validate long URL
        const urlPattern = /^(https?:\/\/[^\s]+)/;
        if (!urlPattern.test(longUrl)) {
            return res.status(400).json({ error: `Invalid URL format: ${longUrl}` });
        }

        // Validate validity period if provided
        if (validityPeriod && (!Number.isInteger(validityPeriod) || validityPeriod <= 0)) {
            return res.status(400).json({ error: `Invalid validity period: ${validityPeriod}` });
        }

        // Validate shortcode if provided
        if (shortcode && typeof shortcode !== 'string') {
            return res.status(400).json({ error: `Invalid shortcode: ${shortcode}` });
        }
    }

    next();
};