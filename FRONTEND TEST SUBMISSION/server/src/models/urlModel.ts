import { Schema, model } from 'mongoose';

const urlSchema = new Schema({
    originalUrl: {
        type: String,
        required: true,
        validate: {
            validator: function(v) {
                const urlRegex = /^(https?:\/\/[^\s$.?#].[^\s]*)$/;
                return urlRegex.test(v);
            },
            message: props => `${props.value} is not a valid URL!`
        }
    },
    shortenedUrl: {
        type: String,
        required: true,
        unique: true
    },
    expiryDate: {
        type: Date,
        required: true
    },
    clickCount: {
        type: Number,
        default: 0
    },
    clickData: [{
        timestamp: {
            type: Date,
            default: Date.now
        },
        referrer: String,
        location: {
            type: String,
            required: false
        }
    }]
});

const UrlModel = model('Url', urlSchema);

export default UrlModel;