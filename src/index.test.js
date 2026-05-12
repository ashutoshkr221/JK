const test = require('node:test');
const assert = require('node:assert/strict');
const { greeting } = require('./index');

test('default greeting', () => {
  assert.equal(greeting(), 'Hello, world!');
});

test('named greeting', () => {
  assert.equal(greeting('JK'), 'Hello, JK!');
});
