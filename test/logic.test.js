const test = require('node:test'), assert = require('node:assert');
const { isAbusive, points, oversText } = require('../logic');

test('prediction points', () => {
  assert.equal(points('6-10', 6), 10);
  assert.equal(points('6-10', 10), 10);
  assert.equal(points('0-5', 7), 3);
  assert.equal(points('11+', 10), 3);
  assert.equal(points('0-5', 11), 0);
});

test('overs count legal balls', () => {
  assert.equal(oversText(0), '0.0');
  assert.equal(oversText(7), '1.1');
  assert.equal(oversText(120), '20.0');
});

test('word list blocks abuse and allows normal chat', () => {
  for (const bad of ['bc', 'harami', 'BHENCHOD']) assert.ok(isAbusive(bad), bad);
  for (const ok of ['hello', 'what a match', 'abc']) assert.ok(!isAbusive(ok), ok);
});
