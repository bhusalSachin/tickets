import { Router, Request, Response } from 'express';
import {
  getTiersService,
  bookTicketsService,
  getBookingsService,
} from './services';

const router = Router();

// GET /api/tiers - list all tiers with remaining capacity
router.get('/tiers', async (_req: Request, res: Response) => {
  try {
    const tiers = await getTiersService();
    res.json(tiers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tiers' });
  }
});

// GET /api/bookings - list all bookings (for admin/verification)
router.get('/bookings', async (_req: Request, res: Response) => {
  try {
    const bookings = await getBookingsService();
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// POST /api/bookings - book tickets
router.post(
  '/bookings',
  async (req: Request<{}, {}, { tier_id: number; quantity: number; user_country: string }>, res: Response) => {
    try {
      const { tier_id, quantity, user_country } = req.body;

      if (!Number.isInteger(tier_id) || tier_id < 1) {
        return res.status(400).json({ error: 'tier_id must be a positive integer' });
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ error: 'quantity must be a positive integer' });
      }

      if (typeof user_country !== 'string' || !/^[A-Za-z]{2}$/.test(user_country)) {
        return res.status(400).json({ error: 'user_country must be a two-letter country code' });
      }

      const booking = await bookTicketsService(tier_id, quantity, user_country);

      if (!booking) {
        return res.status(409).json({ error: 'Not enough capacity or tier not found' });
      }

      res.status(201).json({
        success: true,
        booking: {
          id: booking.id,
          tier_id: booking.tier_id,
          quantity: booking.quantity,
          user_country: booking.user_country,
          created_at: booking.created_at,
          tier_name: booking.tier_name,
          price_cents: booking.price_cents,
          total_price_cents: booking.quantity * booking.price_cents,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Booking failed' });
    }
  }
);

export default router;