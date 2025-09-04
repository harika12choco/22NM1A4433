import React, { useState } from 'react';
import URLInputRow from '../components/URLInputRow';
import ShortenResults from '../components/ShortenResults';
import { validateURL, validateValidityPeriod } from '../hooks/useValidation';

const ShortenerPage: React.FC = () => {
    const [urlInputs, setUrlInputs] = useState([{ longUrl: '', validity: '', shortcode: '' }]);
    const [results, setResults] = useState<any[]>([]);

    const handleInputChange = (index: number, field: string, value: string) => {
        const newUrlInputs = [...urlInputs];
        newUrlInputs[index][field] = value;
        setUrlInputs(newUrlInputs);
    };

    const handleAddInput = () => {
        if (urlInputs.length < 5) {
            setUrlInputs([...urlInputs, { longUrl: '', validity: '', shortcode: '' }]);
        }
    };

    const handleShortenUrls = async () => {
        const validInputs = urlInputs.filter(input => 
            validateURL(input.longUrl) && 
            (input.validity === '' || validateValidityPeriod(input.validity))
        );

        const newResults = await Promise.all(validInputs.map(async (input) => {
            // Call the API to shorten the URL
            const response = await fetch('/api/shorten', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            });
            return response.json();
        }));

        setResults(newResults);
    };

    return (
        <div>
            <h1>URL Shortener</h1>
            {urlInputs.map((input, index) => (
                <URLInputRow
                    key={index}
                    index={index}
                    longUrl={input.longUrl}
                    validity={input.validity}
                    shortcode={input.shortcode}
                    onInputChange={handleInputChange}
                />
            ))}
            <button onClick={handleAddInput}>Add another URL</button>
            <button onClick={handleShortenUrls}>Shorten URLs</button>
            <ShortenResults results={results} />
        </div>
    );
};

export default ShortenerPage;