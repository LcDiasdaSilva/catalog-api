import { DateTime } from 'luxon';

export function generateExpiryTimestamp(min: number) {
  const now = DateTime.now();
  const expiryTimestamp = now.plus({ minutes: min });
  return expiryTimestamp.toMillis();
}

export function hasExpired(timestamp: number) {
  const now = DateTime.now().toMillis();
  return now > timestamp;
}