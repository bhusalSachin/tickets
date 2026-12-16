import { pool } from './db';
import { AvailableTier, Booking, Tier } from './models';

interface TierRow extends Tier {
  booked: number | string;
  remaining: number | string;
}

export async function getTiersRepository(): Promise<AvailableTier[]> {
  const { rows } = await pool.query<TierRow>(`
    SELECT
      t.id,
      t.name,
      t.price_cents,
      t.total_capacity,
      COALESCE(SUM(b.quantity) FILTER (WHERE b.status = 'confirmed'), 0) AS booked,
      t.total_capacity - COALESCE(SUM(b.quantity) FILTER (WHERE b.status = 'confirmed'), 0) AS remaining
    FROM tiers t
    LEFT JOIN bookings b ON b.tier_id = t.id
    GROUP BY t.id, t.name, t.price_cents, t.total_capacity
    ORDER BY t.id
  `);

  return rows.map((tier) => ({
    ...tier,
    booked: Number(tier.booked),
    remaining: Number(tier.remaining),
  }));
}

export async function getTierByIdRepository(id: number): Promise<Tier | null> {
  const { rows } = await pool.query('SELECT * FROM tiers WHERE id = $1', [id]);
  return rows[0] ? (rows[0] as Tier) : null;
}

export async function bookTicketsRepository(tierId: number, quantity: number, userCountry: string): Promise<Booking | null> {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const { rows: tierRows } = await client.query('SELECT * FROM tiers WHERE id = $1 FOR UPDATE', [tierId]);
    const tier = tierRows[0] as Tier | undefined;
    if (!tier) {
      await client.query('ROLLBACK');
      return null;
    }

    const { rows: bookingRows } = await client.query(`
      SELECT COALESCE(SUM(quantity), 0) as total_booked FROM bookings WHERE tier_id = $1 AND status = 'confirmed'
    `, [tierId]);
    const totalBooked = Number((bookingRows[0] as { total_booked: number | string }).total_booked);
    const remaining = tier.total_capacity - totalBooked;

    if (quantity > remaining) {
      await client.query('ROLLBACK');
      return null;
    }

    const insertResult = await client.query<
      { id: number; tier_id: number; quantity: number; user_country: string; created_at: string }
    >(
      `INSERT INTO bookings (tier_id, quantity, user_country, status) VALUES ($1, $2, $3, 'confirmed') RETURNING *`,
      [tierId, quantity, userCountry]
    );
    await client.query('COMMIT');

    return {
      id: insertResult.rows[0].id,
      tier_id: insertResult.rows[0].tier_id,
      quantity: insertResult.rows[0].quantity,
      user_country: insertResult.rows[0].user_country,
      created_at: insertResult.rows[0].created_at,
      tier_name: tier.name,
      price_cents: tier.price_cents,
    } as Booking;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

export async function getBookingsRepository(): Promise<Booking[]> {
  const { rows } = await pool.query(`
    SELECT b.id, b.tier_id, b.quantity, b.user_country, b.created_at, t.name as tier_name, t.price_cents
    FROM bookings b
    JOIN tiers t ON b.tier_id = t.id
    WHERE b.status = 'confirmed'
    ORDER BY b.created_at DESC
  `);
  return rows as Booking[];
}