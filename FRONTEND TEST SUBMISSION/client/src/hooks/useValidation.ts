import { useState } from 'react';

const useValidation = () => {
    const [errors, setErrors] = useState({});

    const validateURL = (url) => {
        const urlPattern = /^(https?:\/\/[^\s$.?#].[^\s]*)$/i;
        return urlPattern.test(url);
    };

    const validateValidityPeriod = (period) => {
        return Number.isInteger(period) && period > 0;
    };

    const validateInputs = (inputs) => {
        const newErrors = {};
        inputs.forEach((input, index) => {
            if (!validateURL(input.longUrl)) {
                newErrors[`longUrl${index}`] = 'Invalid URL format';
            }
            if (input.validityPeriod && !validateValidityPeriod(input.validityPeriod)) {
                newErrors[`validityPeriod${index}`] = 'Validity period must be a positive integer';
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    return { errors, validateInputs };
};

export default useValidation;