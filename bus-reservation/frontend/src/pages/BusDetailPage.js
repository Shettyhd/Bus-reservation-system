import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const BusDetailPage = () => {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/buses/${id}`).then(r => { setBus(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!bus) return <div className="empty-state"><div className="icon">❌</div><h3>Bus not found</h3></div>;

  const getBadgeClass = (t) => ({ 'AC': 'badge-ac', 'Non-AC': 'badge-non-ac', 'Sleeper': 'badge-sleeper', 'Semi-Sleeper': 'badge-semi-sleeper' }[t] || 'badge-ac');

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: 800 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
            <div>
              <h1 style={{ fontFamily: 'Playfair Display', fontSize: '2rem', marginBottom: 4 }}>{bus.busName}</h1>
              <p style={{ color: 'var(--text-muted)' }}>Bus No: {bus.busNumber} • {bus.date}</p>
            </div>
            <span className={`bus-type-badge ${getBadgeClass(bus.busType)}`} style={{ fontSize: '0.9rem', padding: '6px 18px' }}>{bus.busType}</span>
          </div>

          {/* Route */}
          <div style={{ background: 'var(--surface2)', borderRadius: 16, padding: 24, marginBottom: 28 }}>
            <div className="bus-route">
              <div className="route-city">
                <div className="time" style={{ fontSize: '2rem' }}>{bus.departureTime}</div>
                <div className="city-name" style={{ fontSize: '1.3rem' }}>{bus.from}</div>
              </div>
              <div className="route-line" style={{ flexDirection: 'column', gap: 4 }}>
                <div style={{ width: '100%', height: 2, background: 'var(--border)' }}></div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>🚌 Direct</span>
              </div>
              <div className="route-city" style={{ textAlign: 'right' }}>
                <div className="time" style={{ fontSize: '2rem' }}>{bus.arrivalTime}</div>
                <div className="city-name" style={{ fontSize: '1.3rem' }}>{bus.to}</div>
              </div>
            </div>
          </div>

          {/* Info grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginBottom: 28 }}>
            {[
              { label: 'Total Seats', value: bus.totalSeats },
              { label: 'Available Seats', value: bus.availableSeats, highlight: true },
              { label: 'Fare per Seat', value: `₹${bus.fare}`, accent: true },
              { label: 'Bus Type', value: bus.busType },
            ].map((item, i) => (
              <div key={i} style={{ background: 'var(--surface2)', borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 6 }}>{item.label}</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: item.accent ? 'var(--accent)' : item.highlight ? 'var(--success)' : 'var(--primary)', fontFamily: 'Playfair Display' }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Amenities */}
          {bus.amenities?.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ marginBottom: 14, fontSize: '1.1rem' }}>Amenities</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {bus.amenities.map((a, i) => (
                  <span key={i} className="amenity-tag" style={{ fontSize: '0.9rem', padding: '6px 16px' }}>✓ {a}</span>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 24, borderTop: '1px solid var(--border)', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/search" className="btn btn-outline">← Back to Search</Link>
            <Link to={`/book/${bus._id}`} className="btn btn-primary btn-lg">
              Book This Bus →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusDetailPage;
