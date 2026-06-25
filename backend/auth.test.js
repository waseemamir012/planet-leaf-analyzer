if (typeof TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

const request = require('supertest');

// Mock external dependencies
jest.mock('mongoose', () => ({
  connect: jest.fn(),
  connection: { readyState: 1 },
  model: jest.fn()
}));

jest.mock('./db', () => jest.fn());

jest.mock('./models/User', () => {
  let mockUser = null;
  return class {
    constructor(data) {
      this._id = 'mocked-id';
      Object.assign(this, data);
      // Store the user when instantiated (registration)
      mockUser = this;
    }
    async save() { return this; }
    static async findOne(query) {
      // Return stored user if email matches, otherwise null
      if (mockUser && query && query.email === mockUser.email) {
        return mockUser;
      }
      return null;
    }
    async comparePassword() { return true; }
  };
});

jest.mock('./models/Scan', () => ({
  find: jest.fn(() => []),
  findOne: jest.fn(() => null),
  sort: jest.fn(() => ({ limit: jest.fn(() => []) }))
}));

jest.mock('./models/Sample', () => ({
  countDocuments: jest.fn(() => 0),
  aggregate: jest.fn(() => [])
}));

const app = require('./server');

describe('Authentication', function () {
  const testUser = {
    username: 'testuser',
    email: 'testuser@example.com',
    password: 'Password123'
  };

  test('Register new user', async function () {
    const res = await request(app)
      .post('/register')
      .send(testUser);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toMatchObject({
      username: testUser.username,
      email: testUser.email
    });
  });

  test('Login with registered user', async function () {
    const loginRes = await request(app)
      .post('/login')
      .send({ email: testUser.email, password: testUser.password });
    expect(loginRes.statusCode).toBe(200);
    expect(loginRes.body).toHaveProperty('token');
    expect(loginRes.body).toHaveProperty('user');
    expect(loginRes.body.user).toMatchObject({
      email: testUser.email,
      username: testUser.username
    });
  });
});
