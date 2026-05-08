const request = require('supertest');
const express = require('express');
const app = require('./server');

describe('GET /', () => {
    it('returns 200 status', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
    });
});

describe('GET /health', () => {
    it('returns status ok', async () => {
        const response = await request(app).get('/health');
        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('ok');
    });
});