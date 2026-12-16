interface BookingConfirmationProps {
  tierName: string
  totalPrice: number
  onClose: () => void
}

function BookingConfirmation({ tierName, totalPrice, onClose }: BookingConfirmationProps) {
  const totalUsd = totalPrice / 100
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '30px', fontFamily: 'system-ui', textAlign: 'center' }}>
      <h2 style={{ color: '#0066cc', marginBottom: '10px' }}>Booking Confirmation</h2>
      <p style={{ fontSize: '18px', margin: '10px 0' }}>
        Thank you for your booking!
      </p>
      <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#333', margin: '10px 0' }}>
        {tierName} Ticket(s)
      </p>
      <p style={{ fontSize: '18px', margin: '20px 0' }}>Total: ${totalUsd.toFixed(2)}</p>
      <button
        onClick={onClose}
        style={{
          padding: '10px 20px',
          background: '#0066cc',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        Done
      </button>
    </div>
  )
}

export default BookingConfirmation