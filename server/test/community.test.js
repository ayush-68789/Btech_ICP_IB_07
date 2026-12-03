process.env.NODE_ENV = 'test';

const { before, after, describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const database = require('../src/config/db');

const originalStatus = database.getDatabaseStatus;
database.getDatabaseStatus = () => ({ isConnected: false, mode: 'in-memory' });
const APP = require('../src/app');

describe('Public SolarSense community forms', () => {
  before(() => {
    database.memoryStore.enquiries.length = 0;
    database.memoryStore.newsletterSubscribers.length = 0;
  });

  after(() => {
    database.memoryStore.enquiries.length = 0;
    database.memoryStore.newsletterSubscribers.length = 0;
    database.getDatabaseStatus = originalStatus;
  });

  it('saves a valid enquiry in the active memory store and deduplicates retries', async () => {
    const enquiry = {
      submissionId: 'submission-test-001',
      fullName: 'Solar Customer',
      email: 'CUSTOMER@example.com',
      propertyType: 'home',
      city: 'Pune',
      monthlyBill: 3200,
      message: 'I would like to understand the roof fit for my home.',
      contactConsent: true,
    };

    const first = await request(APP).post('/api/community/enquiries').send(enquiry);
    assert.equal(first.status, 201, first.text);
    assert.equal(first.body.success, true);
    assert.equal(first.body.storage, 'temporary');
    assert.equal(database.memoryStore.enquiries.length, 1);
    assert.equal(database.memoryStore.enquiries[0].email, 'customer@example.com');

    const retry = await request(APP).post('/api/community/enquiries').send(enquiry);
    assert.equal(retry.status, 201, retry.text);
    assert.equal(retry.body.enquiryId, first.body.enquiryId);
    assert.equal(database.memoryStore.enquiries.length, 1);
  });

  it('rejects invalid enquiry fields and email addresses', async () => {
    const response = await request(APP).post('/api/community/enquiries').send({
      submissionId: 'short', fullName: '', email: 'invalid', propertyType: 'unknown', city: '', message: 'tiny',
    });
    assert.equal(response.status, 400);
    assert.equal(response.body.error.code, 'VALIDATION_ERROR');
  });

  it('saves one newsletter subscription and rejects duplicate addresses', async () => {
    const first = await request(APP).post('/api/community/newsletter').send({ email: 'News@example.com' });
    assert.equal(first.status, 201, first.text);
    assert.equal(first.body.storage, 'temporary');
    assert.equal(database.memoryStore.newsletterSubscribers[0].email, 'news@example.com');

    const duplicate = await request(APP).post('/api/community/newsletter').send({ email: 'news@example.com' });
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.error.code, 'ALREADY_SUBSCRIBED');
    assert.equal(database.memoryStore.newsletterSubscribers.length, 1);
  });
});
