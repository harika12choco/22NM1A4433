import React from 'react';

interface ShortenResultProps {
    originalUrl: string;
    shortenedUrl: string;
    expiryDate: string;
}

const ShortenResults: React.FC<ShortenResultProps> = ({ originalUrl, shortenedUrl, expiryDate }) => {
    return (
        <div className="shorten-result">
            <p><strong>Original URL:</strong> {originalUrl}</p>
            <p><strong>Shortened URL:</strong> <a href={shortenedUrl} target="_blank" rel="noopener noreferrer">{shortenedUrl}</a></p>
            <p><strong>Expiry Date:</strong> {expiryDate}</p>
        </div>
    );
};

export default ShortenResults;