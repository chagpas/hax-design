import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slug } from './slug.mjs';

test('tytuł z polskimi znakami i interpunkcją', () => {
  assert.equal(slug('Wakacje w Łebie 2027!'), 'wakacje-w-lebie-2027');
});

test('spacje na brzegach i podwójne, ogonki', () => {
  assert.equal(slug('  Zażółć  gęślą jaźń '), 'zazolc-gesla-jazn');
});

test('pusty tekst', () => {
  assert.equal(slug(''), '');
});
