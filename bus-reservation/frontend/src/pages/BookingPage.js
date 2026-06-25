import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [step, setStep] = useState(1); // 1: seats, 2: passenger details, 3: review
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    axios.get(`/api/buses/${id}`)
      .then(r => { setBus(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const toggleSeat = (seatNum) => {
    if (bus.bookedSeats.includes(seatNum)) return;
    setSelectedSeats(prev =>
      prev.includes(seatNum) ? prev.filter(s => s !== seatNum) : [...prev, seatNum]
    );
  };

  const handleSeatsConfirm = () => {
    if (selectedSeats.length === 0) { toast.error('Please select at least one seat'); return; }
    setPassengers(selectedSeats.map(seat => ({ name: '', age: '', gender: 'Male', seatNumber: seat })));
    setStep(2);
  };

  const updatePassenger = (idx, field, value) => {
    const updated = [...passengers];
    updated[idx] = { ...updated[idx], [field]: value };
    setPassengers(updated);
  };

  const handlePassengersConfirm = () => {
    for (const p of passengers) {
      if (!p.name.trim()) { toast.error('Please enter name for all passengers'); return; }
      if (!p.age || p.age < 1) { toast.error('Please enter valid age for all passengers'); return; }
    }
    setStep(3);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const { data } = await axios.post('/api/bookings', { busId: id, passengers });
      toast.success('Booking confirmed! 🎉');
      navigate(`/booking-confirm/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!bus) return <div className="empty-state"><div className="icon">❌</div><h3>Bus not found</h3></div>;

  const totalSeats = bus.totalSeats;
  const rows = Math.ceil(totalSeats / 4);

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: 900 }}>
        {/* Progress Steps */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
          {['Select Seats', 'Passenger Details', 'Review & Pay'].map((s, i) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.9rem',
                  background: step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--accent)' : 'var(--border)',
                  color: step >= i + 1 ? 'white' : 'var(--text-muted)'
                }}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: step === i + 1 ? 700 : 400, color: step === i + 1 ? 'var(--accent)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: step > i + 1 ? 'var(--success)' : 'var(--border)', margin: '20px 8px 0', maxWidth: 80 }}></div>}
            </React.Fragment>
          ))}
        </div>

        {/* Bus Info Header */}
        <div className="card" style={{ marginBottom: 24, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem' }}>{bus.busName}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{bus.from} → {bus.to} • {bus.departureTime} - {bus.arrivalTime}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'Playfair Display', fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent)' }}>₹{bus.fare}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>per seat</div>
            </div>
          </div>
        </div>

        {/* STEP 1: Seat Selection */}
        {step === 1 && (
          <div className="card">
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', marginBottom: 8 }}>Select Your Seats</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Click on available seats to select them</p>

            {/* Legend */}
            <div className="seat-legend">
              <div className="legend-item"><div className="legend-box" style={{ background: 'white', borderColor: 'var(--border)' }}></div> Available</div>
              <div className="legend-item"><div className="legend-box" style={{ background: 'var(--accent)', borderColor: 'var(--accent)' }}></div> Selected</div>
              <div className="legend-item"><div className="legend-box" style={{ background: '#f3f4f6', borderColor: '#d1d5db' }}></div> Booked</div>
            </div>

            {/* Seat map */}
            <div style={{ display: 'flex', gap: 40, marginTop: 20, flexWrap: 'wrap' }}>
              <div>
                <div style={{ textAlign: 'center', background: 'var(--primary)', color: 'white', borderRadius: '8px 8px 0 0', padding: '8px 16px', marginBottom: 16, fontSize: '0.85rem' }}>
                  🚌 Driver
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 48px)', gap: 8 }}>
                  {Array.from({ length: rows }, (_, r) => (
                    <React.Fragment key={r}>
                      {[0, 1].map(col => {
                        const seatNum = r * 4 + col + 1;
                        if (seatNum > totalSeats) return <div key={col} style={{ width: 48, height: 48 }}></div>;
                        const isBooked = bus.bookedSeats.includes(seatNum);
                        const isSelected = selectedSeats.includes(seatNum);
                        return (
                          <button
                            key={col}
                            className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
                            style={{ width: 48, height: 48 }}
                            onClick={() => toggleSeat(seatNum)}
                            disabled={isBooked}
                          >
                            {seatNum}
                          </button>
                        );
                      })}
                      {/* Aisle */}
                      <div style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                        {r === 0 ? 'AISLE' : ''}
                      </div>
                      {[2, 3].map(col => {
                        const seatNum = r * 4 + col + 1;
                        if (seatNum > totalSeats) return <div key={col} style={{ width: 48, height: 48 }}></div>;
                        const isBooked = bus.bookedSeats.includes(seatNum);
                        const isSelected = selectedSeats.includes(seatNum);
                        return (
                          <button
                            key={col}
                            className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
                            style={{ width: 48, height: 48 }}
                            onClick={() => toggleSeat(seatNum)}
                            disabled={isBooked}
                          >
                            {seatNum}
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Selection summary */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ background: 'var(--surface2)', borderRadius: 12, padding: 20 }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Booking Summary</h3>
                  {selectedSeats.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No seats selected yet</p>
                  ) : (
                    <>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Selected Seats</div>
                        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{selectedSeats.sort((a,b)=>a-b).join(', ')}</div>
                      </div>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No. of Passengers</div>
                        <div style={{ fontWeight: 700 }}>{selectedSeats.length}</div>
                      </div>
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 12 }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Fare</div>
                        <div style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>
                          ₹{bus.fare * selectedSeats.length}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 32, textAlign: 'right' }}>
              <button className="btn btn-primary btn-lg" onClick={handleSeatsConfirm} disabled={selectedSeats.length === 0}>
                Continue with {selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''} →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Passenger Details */}
        {step === 2 && (
          <div className="card">
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', marginBottom: 8 }}>Passenger Details</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>Enter details for {passengers.length} passenger{passengers.length !== 1 ? 's' : ''}</p>

            {passengers.map((p, i) => (
              <div key={i} className="passenger-section">
                <div className="passenger-title">
                  🧑 Passenger {i + 1} — <span style={{ color: 'var(--accent)' }}>Seat {p.seatNumber}</span>
                </div>
                <div className="passenger-grid">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Passenger name"
                      value={p.name}
                      onChange={e => updatePassenger(i, 'name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Age *</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Age"
                      value={p.age}
                      onChange={e => updatePassenger(i, 'age', e.target.value)}
                      min={1}
                      max={120}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Gender *</label>
                    <select className="form-control" value={p.gender} onChange={e => updatePassenger(i, 'gender', e.target.value)}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
              <button className="btn btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary btn-lg" onClick={handlePassengersConfirm}>
                Review Booking →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Review */}
        {step === 3 && (
          <div className="card">
            <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', marginBottom: 28 }}>Review Your Booking</h2>

            <div style={{ background: 'var(--surface2)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
              <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Trip Details</h3>
              <div className="info-row"><span className="label">Bus</span><span className="value">{bus.busName}</span></div>
              <div className="info-row"><span className="label">Route</span><span className="value">{bus.from} → {bus.to}</span></div>
              <div className="info-row"><span className="label">Departure</span><span className="value">{bus.departureTime}, {bus.date}</span></div>
              <div className="info-row"><span className="label">Seats</span><span className="value">{selectedSeats.sort((a,b)=>a-b).join(', ')}</span></div>
            </div>

            <div style={{ background: 'var(--surface2)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
              <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Passengers</h3>
              {passengers.map((p, i) => (
                <div key={i} className="info-row">
                  <span className="label">Seat {p.seatNumber} — {p.name}</span>
                  <span className="value">{p.age} yrs, {p.gender}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#fff5f7', border: '2px solid var(--accent)', borderRadius: 12, padding: 24, marginBottom: 28 }}>
              <div className="info-row">
                <span style={{ color: 'var(--text-muted)' }}>Fare × {passengers.length} seat{passengers.length !== 1 ? 's' : ''}</span>
                <span>₹{bus.fare} × {passengers.length}</span>
              </div>
              <div className="info-row" style={{ borderBottom: 'none' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Amount</span>
                <span style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>₹{bus.fare * passengers.length}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <button className="btn btn-outline" onClick={() => setStep(2)}>← Edit Details</button>
              <button className="btn btn-success btn-lg" onClick={handleSubmit} disabled={submitting}>
                {submitting ? '⏳ Confirming...' : '✓ Confirm & Pay ₹' + bus.fare * passengers.length}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
