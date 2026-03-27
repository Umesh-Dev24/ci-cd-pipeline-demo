const request = require('supertest');
const app = require('../server');

describe('Health Check', () => {
  test('GET /health returns 200 with ok status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.timestamp).toBeDefined();
  });
});

describe('Pipeline Status API', () => {
  test('GET /api/pipeline/status returns pipeline data', async () => {
    const res = await request(app).get('/api/pipeline/status');
    expect(res.statusCode).toBe(200);
    expect(res.body.stages).toBeInstanceOf(Array);
    expect(res.body.stages.length).toBeGreaterThan(0);
  });

  test('All pipeline stages have required fields', async () => {
    const res = await request(app).get('/api/pipeline/status');
    res.body.stages.forEach(stage => {
      expect(stage).toHaveProperty('name');
      expect(stage).toHaveProperty('status');
      expect(stage).toHaveProperty('duration');
    });
  });

  test('Metrics include expected keys', async () => {
    const res = await request(app).get('/api/pipeline/status');
    const { metrics } = res.body;
    expect(metrics).toHaveProperty('userEngagementIncrease');
    expect(metrics).toHaveProperty('efficiencyBoost');
    expect(metrics).toHaveProperty('processingTimeReduction');
  });
});

describe('Static Frontend', () => {
  test('GET / serves index.html', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
  });
});
