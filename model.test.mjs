import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, handbook } from './model.mjs';

test('rank and cite evidence', () => {
  assert.deepEqual(analyze('When are tools due?'), [handbook[0], handbook[1]]);
});

test('ignore noise and repeated terms', () => {
  assert.deepEqual(analyze('GOGGLES goggles!!'), [handbook[2]]);
});

test('unknown or empty question', () => {
  for (const q of ['', 'how do I', 'astronomy']) assert.equal(analyze(q)[0][0], 'No matching rule');
});

test('source order breaks ties', () => {
  assert.deepEqual(analyze('bench drill'), [handbook[2], handbook[3]]);
});
