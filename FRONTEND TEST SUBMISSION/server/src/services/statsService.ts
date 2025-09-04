import { UrlModel } from '../models/urlModel';

export const getUrlStatistics = async (shortCode: string) => {
    const urlData = await UrlModel.findOne({ shortCode });

    if (!urlData) {
        throw new Error('URL not found');
    }

    return {
        shortUrl: urlData.shortCode,
        creationDate: urlData.createdAt,
        expiryDate: urlData.expiryDate,
        clickCount: urlData.clickCount,
        clickDetails: urlData.clicks.map(click => ({
            timestamp: click.timestamp,
            referrer: click.referrer,
            location: click.location,
        })),
    };
};

export const getAllUrlStatistics = async () => {
    const allUrls = await UrlModel.find({});
    return allUrls.map(urlData => ({
        shortUrl: urlData.shortCode,
        creationDate: urlData.createdAt,
        expiryDate: urlData.expiryDate,
        clickCount: urlData.clickCount,
        clickDetails: urlData.clicks.map(click => ({
            timestamp: click.timestamp,
            referrer: click.referrer,
            location: click.location,
        })),
    }));
};