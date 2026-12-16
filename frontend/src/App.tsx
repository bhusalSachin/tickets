import { useState, useEffect } from 'react'
import TicketCatalog from './components/TicketCatalog'
import BookingConfirmation from './components/BookingConfirmation'

type BookingState = {
  tierId: number | null
  quantity: number
  userCountry: string
  success: boolean
}

function App() {
  const [tiers, setTiers] = useState<Array<{ id: number; name: string; price_cents: number; remaining: number }>>([])
  const [booking, setBooking] = useState<BookingState>({
    tierId: null,
    quantity: 1,
    userCountry: 'US',
    success: false,
  })

  useEffect(() => {
    fetch('/api/tiers')
      .then((r) => r.json())
      .then(setTiers)
      .catch((e) => console.error('Failed to fetch tiers:', e))
  }, [])

  const handleBook = async (tierId: number, quantity: number) => {
    const country = booking.userCountry
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tier_id: tierId, quantity, user_country: country }),
    })
    const data = await response.json()

    if (response.ok && data.success) {
      setBooking({
        tierId: data.booking?.tier_id ?? tierId,
        quantity: data.booking?.quantity ?? quantity,
        userCountry: country,
        success: true,
      })
      fetch('/api/tiers')
        .then((r) => r.json())
        .then(setTiers)
        .catch((e) => console.error('Failed to refresh tiers:', e))
    } else {
      alert(data.error || 'Booking failed')
      setBooking({
        ...booking,
        success: false,
      })
    }
  }

  const handleClose = () => {
    setBooking({
      tierId: null,
      quantity: 1,
      userCountry: 'US',
      success: false,
    })
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'system-ui' }}>
      {booking.success && booking.tierId ? (
        <BookingConfirmation
          tierName={tiers.find((t) => t.id === booking.tierId)?.name ?? 'Unknown'}
          totalPrice={booking.quantity * (tiers.find((t) => t.id === booking.tierId)?.price_cents ?? 0)}
          onClose={handleClose}
        />
      ) : (
        <TicketCatalog
          tiers={tiers}
          onBook={handleBook}
        />
      )}
    </div>
  )
}

export default App