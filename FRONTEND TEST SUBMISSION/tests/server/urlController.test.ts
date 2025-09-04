import { Request, Response } from 'express';
import { shortenUrl, getUrlStatistics } from '../services/shortenerService';
import { Url } from '../models/urlModel';

describe('URL Controller', () => {
    describe('shortenUrl', () => {
        it('should shorten a valid URL', async () => {
            const req = {
                body: {
                    longUrl: 'https://example.com',
                    validityPeriod: 60,
                    shortcode: 'exmpl'
                }
            } as Request;

            const res = {
                json: jest.fn(),
                status: jest.fn().mockReturnThis()
            } as unknown as Response;

            await shortenUrl(req, res);

            expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
                shortenedUrl: expect.any(String),
                expiryDate: expect.any(String)
            }));
        });

        it('should return an error for invalid URL', async () => {
            const req = {
                body: {
                    longUrl: 'invalid-url',
                    validityPeriod: 60,
                    shortcode: 'exmpl'
                }
            } as Request;

            const res = {
                json: jest.fn(),
                status: jest.fn().mockReturnThis()
            } as unknown as Response;

            await shortenUrl(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: 'Invalid URL format' });
        });
    });

    describe('getUrlStatistics', () => {
        it('should return statistics for a shortened URL', async () => {
            const req = {
                params: {
                    shortcode: 'exmpl'
                }
            } as Request;

            const res = {
                json: jest.fn(),
                status: jest.fn().mockReturnThis()
            } as unknown as Response;

            await getUrlStatistics(req, res);

            expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
                clicks: expect.any(Number),
                clickData: expect.any(Array)
            }));
        });

        it('should return an error for non-existent shortcode', async () => {
            const req = {
                params: {
                    shortcode: 'nonexistent'
                }
            } as Request;

            const res = {
                json: jest.fn(),
                status: jest.fn().mockReturnThis()
            } as unknown as Response;

            await getUrlStatistics(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: 'Shortcode not found' });
        });
    });
});