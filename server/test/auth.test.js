process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret-that-is-long-enough-to-sign-session-tokens';
process.env.AUTH_COOKIE_SAME_SITE = 'lax';

const { after, before, describe, it } = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcrypt');
const request = require('supertest');
const User = require('../src/models/User');
const database = require('../src/config/db');
const { buildLeadQueryScope } = require('../src/security/leadQueryScope');

database.getDatabaseStatus = () => ({ isConnected: true, mode: 'mongodb' });
const APP = require('../src/app');
const PASSWORD = 'CorrectHorseBattery!42';
const accounts = new Map();
let userSequence = 1;

function query(valueFactory) {
  return {
    select() { return this; },
    sort() { return Promise.resolve(valueFactory()); },
    then(resolve, reject) { return Promise.resolve(valueFactory()).then(resolve, reject); },
    catch(reject) { return Promise.resolve(valueFactory()).catch(reject); },
  };
}

function getUserById(id) {
  return [...accounts.values()].find((user) => user._id === String(id)) || null;
}

function safeClone(user) {
  return user ? { ...user } : null;
}

function cookieFrom(response) {
  const cookie = response.headers['set-cookie']?.[0];
  assert.ok(cookie, 'login should set a session cookie');
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /SameSite=Lax/i);
  assert.doesNotMatch(cookie, /passwordHash/i);
  return cookie.split(';')[0];
}

async function login(email, password = PASSWORD, ip = '198.51.100.10') {
  return request(APP)
    .post('/api/v1/auth/login')
    .set('X-Forwarded-For', ip)
    .send({ email, password });
}

async function getSession(email, ip) {
  const response = await login(email, PASSWORD, ip);
  assert.equal(response.status, 200, response.text);
  return cookieFrom(response);
}

describe('Authentication and authorization foundation', () => {
  before(async () => {
    const passwordHash = await bcrypt.hash(PASSWORD, 4);
    const seeds = [
      { _id: 'user-admin', name: 'Test Admin', email: 'admin@example.com', role: 'ADMIN', isActive: true },
      { _id: 'user-sales-a', name: 'Sales A', email: 'sales.a@example.com', role: 'SALES', isActive: true },
      { _id: 'user-sales-b', name: 'Sales B', email: 'sales.b@example.com', role: 'SALES', isActive: true },
      { _id: 'user-disabled', name: 'Disabled', email: 'disabled@example.com', role: 'SALES', isActive: false },
    ];
    for (const seed of seeds) accounts.set(seed.email, { ...seed, passwordHash, sessionVersion: 0 });

    User.findOne = ({ email }) => query(() => safeClone(accounts.get(email)));
    User.findById = (id) => query(() => safeClone(getUserById(id)));
    User.findByIdAndUpdate = async (id, update) => {
      const user = getUserById(id);
      if (user && update.$inc?.sessionVersion) user.sessionVersion += update.$inc.sessionVersion;
      return safeClone(user);
    };
    User.find = () => query(() => [...accounts.values()].map(safeClone));
    User.create = async (record) => {
      if (accounts.has(record.email)) {
        const error = new Error('duplicate key');
        error.code = 11000;
        throw error;
      }
      const user = {
        ...record,
        _id: `created-${userSequence++}`,
        isActive: true,
        sessionVersion: 0,
      };
      accounts.set(user.email, user);
      return safeClone(user);
    };
  });

  after(() => {
    // These tests run in a separate Node process and use no persistent database.
    accounts.clear();
  });

  it('requires authentication for Admin APIs and blocks Sales from Admin settings', async () => {
    const anonymous = await request(APP).get('/api/v1/admin/settings');
    assert.equal(anonymous.status, 401);

    const salesCookie = await getSession('sales.a@example.com', '198.51.100.11');
    const salesResponse = await request(APP).get('/api/v1/admin/settings').set('Cookie', salesCookie);
    assert.equal(salesResponse.status, 403);
    assert.equal(salesResponse.body.error.code, 'FORBIDDEN');

    const adminCookie = await getSession('admin@example.com', '198.51.100.12');
    const adminResponse = await request(APP).get('/api/v1/admin/settings').set('Cookie', adminCookie);
    assert.equal(adminResponse.status, 501, 'Admin passes authorization; settings are intentionally deferred');
  });

  it('requires a session for solar planning, reports, installers, financial, and assistant APIs', async () => {
    const attempts = [
      request(APP).get('/api/solar/panels'),
      request(APP).post('/api/solar/sizing').send({}),
      request(APP).get('/api/reports'),
      request(APP).get('/api/installers'),
      request(APP).post('/api/financial/calculate').send({}),
      request(APP).post('/api/assistant/chat').send({}),
    ];

    const responses = await Promise.all(attempts);
    for (const response of responses) {
      assert.equal(response.status, 401, response.text);
      assert.equal(response.body.error.code, 'UNAUTHENTICATED');
    }
  });

  it('rejects invalid credentials and inactive accounts without issuing a cookie', async () => {
    const unknown = await login('missing@example.com', PASSWORD, '198.51.100.13');
    assert.equal(unknown.status, 401);
    assert.equal(unknown.body.error.code, 'INVALID_CREDENTIALS');
    assert.equal(unknown.headers['set-cookie'], undefined);

    const wrongPassword = await login('admin@example.com', 'WrongPassword!123', '198.51.100.14');
    assert.equal(wrongPassword.status, 401);
    assert.equal(wrongPassword.headers['set-cookie'], undefined);

    const inactive = await login('disabled@example.com', PASSWORD, '198.51.100.15');
    assert.equal(inactive.status, 401);
    assert.equal(inactive.headers['set-cookie'], undefined);
  });

  it('registers a customer account, signs it in, and rejects duplicate or elevated-role signup', async () => {
    const details = { name: 'Solar Customer', email: 'customer@example.com', password: 'CustomerSignup!234' };
    const registered = await request(APP).post('/api/v1/auth/register').send(details);
    assert.equal(registered.status, 201, registered.text);
    assert.equal(registered.body.data.user.role, 'CUSTOMER');
    assert.equal('passwordHash' in registered.body.data.user, false);
    assert.notEqual(accounts.get(details.email).passwordHash, details.password);
    const customerCookie = cookieFrom(registered);
    const adminAccess = await request(APP).get('/api/v1/admin/users').set('Cookie', customerCookie);
    assert.equal(adminAccess.status, 403);

    const duplicate = await request(APP).post('/api/v1/auth/register').send(details);
    assert.equal(duplicate.status, 409);

    const escalation = await request(APP).post('/api/v1/auth/register').send({ ...details, email: 'escalation@example.com', role: 'ADMIN' });
    assert.equal(escalation.status, 400);
  });

  it('sets an HttpOnly cookie, exposes a safe current-user payload, and revokes on logout', async () => {
    const response = await login('admin@example.com', PASSWORD, '198.51.100.16');
    assert.equal(response.status, 200);
    const cookie = cookieFrom(response);
    assert.equal(response.body.data.user.role, 'ADMIN');
    assert.equal('passwordHash' in response.body.data.user, false);
    assert.equal('sessionVersion' in response.body.data.user, false);

    const me = await request(APP).get('/api/v1/auth/me').set('Cookie', cookie);
    assert.equal(me.status, 200);
    assert.equal(me.body.data.user.email, 'admin@example.com');
    assert.equal('passwordHash' in me.body.data.user, false);

    const logout = await request(APP).post('/api/v1/auth/logout').set('Cookie', cookie);
    assert.equal(logout.status, 200);
    assert.match(logout.headers['set-cookie'][0], /Expires=Thu, 01 Jan 1970/i);

    const revoked = await request(APP).get('/api/v1/auth/me').set('Cookie', cookie);
    assert.equal(revoked.status, 401);
  });

  it('allows only Admin to create users and never returns a password hash', async () => {
    const body = { name: 'New Sales', email: 'new.sales@example.com', password: 'FreshStrongPassword!345', role: 'SALES' };
    const anonymous = await request(APP).post('/api/v1/admin/users').send(body);
    assert.equal(anonymous.status, 401);

    const salesCookie = await getSession('sales.b@example.com', '198.51.100.17');
    const forbidden = await request(APP).post('/api/v1/admin/users').set('Cookie', salesCookie).send(body);
    assert.equal(forbidden.status, 403);

    const adminCookie = await getSession('admin@example.com', '198.51.100.18');
    const created = await request(APP).post('/api/v1/admin/users').set('Cookie', adminCookie).send(body);
    assert.equal(created.status, 201, created.text);
    assert.equal(created.body.data.user.email, body.email);
    assert.equal(created.body.data.user.role, 'SALES');
    assert.equal('passwordHash' in created.body.data.user, false);
    assert.notEqual(accounts.get(body.email).passwordHash, body.password);

    const invalid = await request(APP).post('/api/v1/admin/users').set('Cookie', adminCookie).send({ ...body, email: 'not-an-email' });
    assert.equal(invalid.status, 400);
    assert.equal(invalid.body.error.code, 'VALIDATION_ERROR');
  });

  it('scopes Sales lead database filters to the signed-in user', () => {
    const salesA = { id: 'user-sales-a', role: 'SALES' };
    const salesB = { id: 'user-sales-b', role: 'SALES' };
    const admin = { id: 'user-admin', role: 'ADMIN' };

    assert.deepEqual(
      buildLeadQueryScope(salesA, { city: 'Agra', assignedTo: salesB.id }),
      { city: 'Agra', assignedTo: salesA.id },
    );
    assert.deepEqual(buildLeadQueryScope(salesB, { stage: 'NEW' }), { stage: 'NEW', assignedTo: salesB.id });
    assert.deepEqual(buildLeadQueryScope(admin, { assignedTo: salesB.id }), { assignedTo: salesB.id });
    assert.throws(() => buildLeadQueryScope({ id: 'customer-1', role: 'CUSTOMER' }), { code: 'FORBIDDEN' });
  });

  it('starts with no demo installer records', () => {
    assert.deepEqual(database.memoryStore.installers, []);
  });

  it('rate-limits repeated login attempts', async () => {
    const ip = '198.51.100.99';
    let last;
    for (let attempt = 0; attempt < 10; attempt += 1) {
      last = await login('admin@example.com', 'incorrect-password', ip);
      assert.equal(last.status, 401);
    }
    const limited = await login('admin@example.com', 'incorrect-password', ip);
    assert.equal(limited.status, 429);
    assert.equal(limited.body.error.code, 'LOGIN_RATE_LIMITED');
  });
});
