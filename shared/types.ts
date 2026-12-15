export interface Tier {
  id: number;
  name: 'VIP' | 'Front Row' | 'GA';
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
  tier_name: string;
  price_cents: number;
  total_price_cents: number;
}

export interface BookTicketsRequest {
  tier_id: number;
  quantity: number;
  user_country: string;
}

export interface BookTicketsResponse {
  success: boolean;
  booking?: BookTicketsResponse.Booking;
  error?: string;
}

export namespace BookTicketsResponse {
  export interface Booking {
    id: number;
    tier_id: number;
    quantity: number;
    user_country: string;
    created_at: string;
    tier_name: string;
    price_cents: number;
    total_price_cents: number;
  }
}