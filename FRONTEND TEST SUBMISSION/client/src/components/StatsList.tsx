import React from 'react';

interface ClickData {
    timestamp: string;
    referrer: string;
    location: string;
}

interface StatsItem {
    shortenedUrl: string;
    creationDate: string;
    expiryDate: string;
    clickCount: number;
    clickData: ClickData[];
}

interface StatsListProps {
    stats: StatsItem[];
}

const StatsList: React.FC<StatsListProps> = ({ stats }) => {
    return (
        <div>
            <h2>Shortened URL Statistics</h2>
            <ul>
                {stats.map((item, index) => (
                    <li key={index}>
                        <h3>{item.shortenedUrl}</h3>
                        <p>Created on: {item.creationDate}</p>
                        <p>Expires on: {item.expiryDate}</p>
                        <p>Click Count: {item.clickCount}</p>
                        <h4>Click Data:</h4>
                        <ul>
                            {item.clickData.map((click, clickIndex) => (
                                <li key={clickIndex}>
                                    <p>Timestamp: {click.timestamp}</p>
                                    <p>Referrer: {click.referrer}</p>
                                    <p>Location: {click.location}</p>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StatsList;