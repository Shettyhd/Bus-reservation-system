import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const BookingConfirmPage = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/bookings/my')
      .then(r => {
        const found = r.data.find(b => b._id === id);
        setBooking(found);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!booking) return <div className="empty-state"><div className="icon">❌</div><h3>Booking not found</h3><Link to="/my-bookings" className="btn btn-primary" style={{ marginTop: 16 }}>View My Bookings</Link></div>;

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="confirm-card">
          <div className="confirm-header">
            <div className="check-icon">✓</div>
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', marginBottom: 6 }}>Booking Confirmed!</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 12 }}>Your ticket has been booked successfully</p>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>PNR Number</div>
              <div className="pnr-code">{booking.pnr}</div>
            </div>
          </div>

          <div className="confirm-body">
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', marginBottom: 16 }}>Trip Details</h3>

            <div className="info-row"><span className="label">Bus</span><span className="value">{booking.bus?.busName}</span></div>
            <div className="info-row"><span className="label">Route</span><span className="value">{booking.bus?.from} → {booking.bus?.to}</span></div>
            <div className="info-row"><span className="label">Departure</span><span className="value">{booking.bus?.departureTime}</span></div>
            <div className="info-row"><span className="label">Arrival</span><span className="value">{booking.bus?.arrivalTime}</span></div>
            <div className="info-row"><span className="label">Date</span><span className="value">{booking.bus?.date}</span></div>
            <div className="info-row"><span className="label">Status</span>
              <span className={`status-badge status-${booking.bookingStatus.toLowerCase()}`}>{booking.bookingStatus}</span>
            </div>

            <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.2rem', margin: '24px 0 16px' }}>Passengers</h3>
            {booking.passengers.map((p, i) => (
              <div key={i} className="info-row">
                <span className="label">{p.name} (Seat {p.seatNumber})</span>
                <span className="value">{p.age} yrs, {p.gender}</span>
              </div>
            ))}

            <div style={{ background: '#fff5f7', border: '2px solid var(--accent)', borderRadius: 12, padding: 20, marginTop: 24 }}>
              <div className="info-row" style={{ borderBottom: 'none', padding: 0 }}>
                <span style={{ fontWeight: 700, fontSize: '1rem' }}>Total Paid</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>₹{booking.totalFare}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <Link to="/my-bookings" className="btn btn-secondary" style={{ flex: 1 }}>My Bookings</Link>
              <Link to="/" className="btn btn-primary" style={{ flex: 1 }}>Book Another</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmPage;
