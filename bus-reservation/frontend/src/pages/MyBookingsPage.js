import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = () => {
    setLoading(true);
    axios.get('/api/bookings/my')
      .then(r => { setBookings(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await axios.put(`/api/bookings/cancel/${id}`);
      toast.success('Booking cancelled and refund initiated');
      fetchBookings();
    } catch {
      toast.error('Failed to cancel booking');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: 800 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem' }}>My Bookings</h1>
            <p style={{ color: 'var(--text-muted)' }}>{bookings.length} booking{bookings.length !== 1 ? 's' : ''} found</p>
          </div>
          <Link to="/search" className="btn btn-primary">+ Book New Ticket</Link>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🎫</div>
            <h3>No Bookings Yet</h3>
            <p>Book your first bus ticket now!</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>Explore Buses</Link>
          </div>
        ) : (
          bookings.map(booking => (
            <div key={booking._id} className="booking-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.3rem', marginBottom: 4 }}>
                    {booking.bus?.from} → {booking.bus?.to}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{booking.bus?.busName} • {booking.bus?.date}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span className={`status-badge status-${booking.bookingStatus.toLowerCase()}`}>{booking.bookingStatus}</span>
                  <span style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)' }}>₹{booking.totalFare}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PNR</div>
                  <div style={{ fontFamily: 'Courier New', fontWeight: 700, fontSize: '0.9rem' }}>{booking.pnr}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Departure</div>
                  <div style={{ fontWeight: 600 }}>{booking.bus?.departureTime}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Passengers</div>
                  <div style={{ fontWeight: 600 }}>{booking.passengers.length}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Seats</div>
                  <div style={{ fontWeight: 600 }}>{booking.passengers.map(p => p.seatNumber).join(', ')}</div>
                </div>
              </div>

              {/* Passengers */}
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '12px 16px', marginBottom: 16 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 8, color: 'var(--text-muted)' }}>PASSENGERS</div>
                {booking.passengers.map((p, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '4px 0', borderBottom: i < booking.passengers.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <span>{p.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>Seat {p.seatNumber} • {p.age}y • {p.gender}</span>
                  </div>
                ))}
              </div>

              {booking.bookingStatus === 'Confirmed' && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking._id)}>
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
