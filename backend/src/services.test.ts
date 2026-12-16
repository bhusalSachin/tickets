import assert from 'node:assert/strict';
import test from 'node:test';
import { bookTicketsService } from './services';

test('rejects an invalid tier ID', async () => {
  await assert.rejects(
    () => bookTicketsService(0, 1, 'US'),
    (error: unknown) => error instanceof RangeError
  );
});

test('rejects an invalid quantity', async () => {
  await assert.rejects(
    () => bookTicketsService(1, 0, 'US'),
    (error: unknown) => error instanceof RangeError
  );
});

test('rejects an invalid country code', async () => {
  await assert.rejects(
    () => bookTicketsService(1, 1, 'USA'),
    (error: unknown) => error instanceof RangeError
  );
});
