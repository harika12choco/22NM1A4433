import { v4 as uuidv4 } from 'uuid';
import { UrlModel } from '../models/urlModel';

interface ShortenedUrl {
    originalUrl: string;
    shortenedUrl: string;
    expiryDate: Date;
    validityPeriod: number;
    clicks: number;
    clickData: Array<{ timestamp: Date; referrer: string; location: string }>;
}

const shortenedUrls: ShortenedUrl[] = [];

export const shortenUrl = (originalUrl: string, validityPeriod?: number, preferredShortcode?: string): ShortenedUrl => {
    const shortcode = preferredShortcode || uuidv4().slice(0, 8);
    const expiryDate = validityPeriod ? new Date(Date.now() + validityPeriod * 60000) : null;

    const newShortenedUrl: ShortenedUrl = {
        originalUrl,
        shortenedUrl: `https://short.ly/${shortcode}`,
        expiryDate: expiryDate || new Date(Date.now() + 30 * 60000), // Default to 30 minutes if no validity period is provided
        validityPeriod: validityPeriod || 30,
        clicks: 0,
        clickData: []
    };

    shortenedUrls.push(newShortenedUrl);
    return newShortenedUrl;
};

export const getShortenedUrls = () => {
    return shortenedUrls;
};

export const recordClick = (shortenedUrl: string, referrer: string, location: string) => {
    const urlEntry = shortenedUrls.find(url => url.shortenedUrl === shortenedUrl);
    if (urlEntry) {
        urlEntry.clicks++;
        urlEntry.clickData.push({ timestamp: new Date(), referrer, location });
    }
};