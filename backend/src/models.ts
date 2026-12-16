export interface Tier {
  id: number;
  name: string;
  price_cents: number;
  total_capacity: number;
}

export interface AvailableTier extends Tier {
  booked: number;
  remaining: number;
}

export interface Booking {
  id: number;
  tier_id: number;
  quantity: number;
  user_country: string;
  created_at: string;
  tier_name?: string;
  price_cents: number;
}