import test from 'node:test';
import assert from 'node:assert/strict';
import { getDemoResponse } from './demoData.js';

test('returns demo negocio data for the public booking page', () => {
  const response = getDemoResponse('/negocios/barberia-demo');

  assert.ok(response);
  assert.equal(response.slug, 'barberia-demo');
  assert.ok(Array.isArray(response.servicios));
  assert.ok(response.servicios.length > 0);
});

test('returns mock reservation data for booking submissions', () => {
  const response = getDemoResponse('/reservas', { method: 'POST' });

  assert.ok(response);
  assert.equal(response.estado, 'confirmada');
  assert.ok(response.id);
});
