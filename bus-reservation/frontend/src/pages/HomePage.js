import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const popularRoutes = [
  { from: 'Bangalore', to: 'Mysore' },
  { from: 'Chennai', to: 'Bangalore' },
  { from: 'Bangalore', to: 'Hubli' },
  { from: 'Mysore', to: 'Bangalore' },
];

const features = [
  { icon: '🔒', title: 'Secure Booking', desc: 'Your data is encrypted and protected with industry-standard security.' },
  { icon: '🎫', title: 'Instant Confirmation', desc: 'Get your PNR and ticket confirmation immediately after booking.' },
  { icon: '💺', title: 'Choose Your Seat', desc: 'Interactive seat map to pick your preferred seat.' },
  { icon: '🔄', title: 'Easy Cancellation', desc: 'Cancel your ticket anytime with hassle-free refund processing.' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ from: '', to: '', date: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(search);
    navigate(`/search?${params.toString()}`);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Travel Smart,<br />Travel with <span>BusYatra</span></h1>
          <p>Book bus tickets across India in seconds. Choose your seat, compare prices, and travel comfortably.</p>
        </div>

        {/* Search Box */}
        <div className="search-box" style={{ marginTop: 40 }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', marginBottom: 20, textAlign: 'left', color: 'var(--primary)' }}>
            🔍 Find Your Bus
          </h2>
          <form onSubmit={handleSearch}>
            <div className="search-grid">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">From</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Departure city"
                  value={search.from}
                  onChange={e => setSearch({ ...search, from: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">To</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Destination city"
                  value={search.to}
                  onChange={e => setSearch({ ...search, to: e.target.value })}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={search.date}
                  min={today}
                  onChange={e => setSearch({ ...search, date: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg">
                Search
              </button>
            </div>
          </form>

          {/* Popular routes */}
          <div style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', alignSelf: 'center' }}>Popular:</span>
            {popularRoutes.map((r, i) => (
              <button
                key={i}
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearch({ ...search, from: r.from, to: r.to });
                  navigate(`/search?from=${r.from}&to=${r.to}`);
                }}
              >
                {r.from} → {r.to}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="page-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Why Choose BusYatra?</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Everything you need for a seamless bus journey experience</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--primary)', padding: '60px 24px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, textAlign: 'center' }}>
            {[
              { num: '500+', label: 'Routes Available' },
              { num: '1M+', label: 'Happy Passengers' },
              { num: '200+', label: 'Bus Operators' },
              { num: '24/7', label: 'Customer Support' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent)' }}>{s.num}</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
