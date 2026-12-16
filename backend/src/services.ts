import {
  getTiersRepository,
  bookTicketsRepository,
  getBookingsRepository,
  getTierByIdRepository,
} from './repository';
import { AvailableTier, Tier, Booking } from './models';

export type { AvailableTier, Tier, Booking };

export async function getTiersService(): Promise<AvailableTier[]> {
  return getTiersRepository();
}

export async function getTierByIdService(id: number): Promise<Tier | null> {
  return getTierByIdRepository(id);
}

export async function bookTicketsService(tierId: number, quantity: number, userCountry: string): Promise<Booking | null> {
  if (!Number.isInteger(tierId) || tierId < 1) {
    throw new RangeError('tier_id must be a positive integer');
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError('quantity must be a positive integer');
  }
  if (!/^[A-Za-z]{2}$/.test(userCountry)) {
    throw new RangeError('user_country must be a two-letter country code');
  }

  return bookTicketsRepository(tierId, quantity, userCountry.toUpperCase());
}

export async function getBookingsService(): Promise<Booking[]> {
  return getBookingsRepository();
}