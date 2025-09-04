export interface ShortenedURL {
    originalUrl: string;
    shortenedUrl: string;
    expiryDate: Date;
    validityPeriod?: number; // in minutes
    preferredShortcode?: string;
    clickCount: number;
    clickData: ClickData[];
}

export interface ClickData {
    timestamp: Date;
    referrer: string;
    location: string; // coarse-grained geographical location
}

export interface URLInput {
    longUrl: string;
    validityPeriod?: number; // in minutes
    preferredShortcode?: string;
}