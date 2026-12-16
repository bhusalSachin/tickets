import { useEffect, useState } from 'react'

interface TierRow {
  id: number
  name: string
  price_cents: number
  remaining: number
  booked: number
}

interface TicketCatalogProps {
  tiers: TierRow[]
  onBook: (tierId: number, quantity: number) => void
}

function TicketCatalog({ tiers, onBook }: TicketCatalogProps) {
  const [quantities, setQuantities] = useState<number[]>(tiers.map(() => 1))

  useEffect(() => {
    setQuantities(tiers.map(() => 1))
  }, [tiers])

  const handleQuantityChange = (
    tierIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = Math.max(1, parseInt(e.target.value) || 1)
    setQuantities((prev) => {
      const next = [...prev]
      next[tierIndex] = value
      return next
    })
  }

  const handleBookClick = (tierIndex: number) => {
    const quantity = quantities[tierIndex]
    const tier = tiers[tierIndex]
    if (quantity > tier.remaining) {
      alert(`Only ${tier.remaining} tickets remaining for ${tier.name}`)
      return
    }
    onBook(tier.id, quantity)
    // Reset quantity after successful book attempt
    setQuantities(tiers.map(() => 1))
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Ticket Catalog</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '600px', margin: '0 auto' }}>
        {tiers.map((tier, i) => (
          <div
            key={tier.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              textAlign: 'center',
              background: '#fafafa',
            }}
          >
            <h3 style={{ margin: '0 0 10px', color: '#333' }}>{tier.name}</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '5px 0' }}>${tier.price_cents / 100}
              <span style={{ fontSize: '14px', color: '#666' }}>ticket</span></p>
            <p style={{ margin: '10px 0', color: '#666' }}>
              ${tier.price_cents / 100},{" "}{tier.remaining} remaining
            </p>
            <div style={{ margin: '10px 0' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Quantity:</label>
              <input
                type="number"
                min="1"
                value={quantities[i]}
                onChange={handleQuantityChange.bind(null, i)}
                style={{
                  width: '60px',
                  padding: '5px',
                  fontSize: '14px',
                }}
              />
            </div>
            <button
              onClick={() => handleBookClick(i)}
              style={{
                width: '100%',
                padding: '10px',
                background: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              Book {quantities[i]} Ticket(s)
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TicketCatalog