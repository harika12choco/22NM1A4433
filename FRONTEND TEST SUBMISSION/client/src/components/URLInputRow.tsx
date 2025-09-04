import React, { useState } from 'react';

interface URLInputRowProps {
    index: number;
    onRemove: (index: number) => void;
    onChange: (index: number, longUrl: string, validity: number | undefined, shortcode: string | undefined) => void;
}

const URLInputRow: React.FC<URLInputRowProps> = ({ index, onRemove, onChange }) => {
    const [longUrl, setLongUrl] = useState('');
    const [validity, setValidity] = useState<number | undefined>(undefined);
    const [shortcode, setShortcode] = useState<string | undefined>(undefined);

    const handleLongUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLongUrl(e.target.value);
        onChange(index, e.target.value, validity, shortcode);
    };

    const handleValidityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setValidity(value ? parseInt(value) : undefined);
        onChange(index, longUrl, value ? parseInt(value) : undefined, shortcode);
    };

    const handleShortcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setShortcode(e.target.value);
        onChange(index, longUrl, validity, e.target.value);
    };

    return (
        <div className="url-input-row">
            <input
                type="text"
                placeholder="Enter long URL"
                value={longUrl}
                onChange={handleLongUrlChange}
            />
            <input
                type="number"
                placeholder="Validity (minutes)"
                value={validity !== undefined ? validity : ''}
                onChange={handleValidityChange}
            />
            <input
                type="text"
                placeholder="Preferred shortcode"
                value={shortcode}
                onChange={handleShortcodeChange}
            />
            <button onClick={() => onRemove(index)}>Remove</button>
        </div>
    );
};

export default URLInputRow;