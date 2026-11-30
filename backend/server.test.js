const request = require('supertest');
const app = require('./server');

describe('API', () => {
  test('GET / zwraca 200', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
  });

  test('GET /health zwraca status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.body.status).toBe('ok');
  });

  test('POST /dodaj sumuje dwie liczby', async () => {
    const res = await request(app).post('/dodaj').send({ a: 2, b: 3 });
    expect(res.body.wynik).toBe(5);
  });

  test('POST /dodaj z blednymi danymi zwraca 400', async () => {
    const res = await request(app).post('/dodaj').send({ a: 'x', b: 3 });
    expect(res.statusCode).toBe(400);
  });
});
