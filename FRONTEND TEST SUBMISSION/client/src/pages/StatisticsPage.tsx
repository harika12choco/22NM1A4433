import React, { useEffect, useState } from 'react';
import { fetchStatistics } from '../services/api';
import StatsList from '../components/StatsList';

const StatisticsPage: React.FC = () => {
    const [stats, setStats] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getStatistics = async () => {
            try {
                const data = await fetchStatistics();
                setStats(data);
            } catch (err) {
                setError('Failed to fetch statistics');
            } finally {
                setLoading(false);
            }
        };

        getStatistics();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>URL Shortener Statistics</h1>
            {stats.length > 0 ? (
                <StatsList stats={stats} />
            ) : (
                <div>No statistics available.</div>
            )}
        </div>
    );
};

export default StatisticsPage;