process.env.GROQ_MODEL = 'llama-3.3-70b-versatile';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { buildGroqMessages, buildGroqRequestBody } = require('../src/services/aiService');

describe('Groq assistant request architecture', () => {
  it('uses the configured Groq model and Chat Completions message format', () => {
    const body = buildGroqRequestBody(
      'Will solar work on my roof?',
      { systemSizeKW: 5 },
      [
        { role: 'user', text: 'I use 600 units monthly.' },
        { role: 'assistant', text: 'A 5 kW system may fit.' },
      ],
    );

    assert.equal(body.model, 'llama-3.3-70b-versatile');
    assert.equal(body.stream, false);
    assert.equal(body.messages[0].role, 'system');
    assert.match(body.messages[0].content, /"systemSizeKW": 5/);
    assert.deepEqual(body.messages.slice(1).map(({ role }) => role), ['user', 'assistant', 'user']);
    assert.equal(body.messages.at(-1).content, 'Will solar work on my roof?');
  });

  it('limits retained conversation history and preserves local solar advice fallback inputs', () => {
    const history = Array.from({ length: 9 }, (_, index) => ({ role: 'user', text: `question-${index}` }));
    const messages = buildGroqMessages('current question', {}, history);

    assert.equal(messages.length, 8); // system + six recent turns + current query
    assert.equal(messages[1].content, 'question-3');
    assert.equal(messages.at(-1).content, 'current question');
  });
});
