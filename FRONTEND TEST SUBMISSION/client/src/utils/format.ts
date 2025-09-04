export const formatDate = (date: Date): string => {
    return date.toLocaleString();
};

export const formatExpiryDate = (expiryMinutes: number): string => {
    const expiryDate = new Date(Date.now() + expiryMinutes * 60000);
    return formatDate(expiryDate);
};

export const formatClickData = (clicks: Array<{ timestamp: string; referrer: string; location: string }>): string => {
    return clicks.map(click => {
        return `Clicked at: ${formatDate(new Date(click.timestamp))}, Referrer: ${click.referrer}, Location: ${click.location}`;
    }).join('\n');
};