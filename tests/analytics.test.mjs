import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldRenderAnalytics } from '../src/lib/analytics.mjs';

test('shouldRenderAnalytics wyłącza skrypty wyłącznie dla wartości "1"', () => {
  assert.equal(shouldRenderAnalytics('1'), false);
  assert.equal(shouldRenderAnalytics(undefined), true);
  assert.equal(shouldRenderAnalytics(''), true);
  assert.equal(shouldRenderAnalytics('0'), true);
  assert.equal(shouldRenderAnalytics('true'), true);
});

test('shouldRenderAnalytics domyślnie odczytuje NEXT_PUBLIC_DISABLE_ANALYTICS ze środowiska', () => {
  const prev = process.env.NEXT_PUBLIC_DISABLE_ANALYTICS;
  try {
    delete process.env.NEXT_PUBLIC_DISABLE_ANALYTICS;
    assert.equal(shouldRenderAnalytics(), true);

    for (const value of ['', '0', 'true']) {
      process.env.NEXT_PUBLIC_DISABLE_ANALYTICS = value;
      assert.equal(shouldRenderAnalytics(), true);
    }

    process.env.NEXT_PUBLIC_DISABLE_ANALYTICS = '1';
    assert.equal(shouldRenderAnalytics(), false);
  } finally {
    if (prev === undefined) delete process.env.NEXT_PUBLIC_DISABLE_ANALYTICS;
    else process.env.NEXT_PUBLIC_DISABLE_ANALYTICS = prev;
  }
});
