import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const getBadgeClass = (type) => {
  const map = { 'AC': 'badge-ac', 'Non-AC': 'badge-non-ac', 'Sleeper': 'badge-sleeper', 'Semi-Sleeper': 'badge-semi-sleeper' };
  return map[type] || 'badge-ac';
};

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    date: searchParams.get('date') || '',
  });
  const [searched, setSearched] = useState(false);
  const [sortBy, setSortBy] = useState('fare');

  useEffect(() => {
    if (form.from || form.to) doSearch();
    // eslint-disable-next-line
  }, []);

  const doSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const params = {};
      if (form.from) params.from = form.from;
      if (form.to) params.to = form.to;
      if (form.date) params.date = form.date;
      const { data } = await axios.get('/api/buses/search', { params });
      setBuses(data);
    } catch {
      setBuses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => { e.preventDefault(); doSearch(); };

  const sorted = [...buses].sort((a, b) => {
    if (sortBy === 'fare') return a.fare - b.fare;
    if (sortBy === 'seats') return b.availableSeats - a.availableSeats;
    if (sortBy === 'departure') return a.departureTime.localeCompare(b.departureTime);
    return 0;
  });

  return (
    <div style={{ minHeight: 'calc(100vh - 68px)' }}>
      {/* Search bar */}
      <div style={{ background: 'var(--primary)', padding: '24px' }}>
        <div className="container">
          <form onSubmit={handleSearch}>
            <div className="search-grid">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>From</label>
                <input type="text" className="form-control" placeholder="Departure city" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>To</label>
                <input type="text" className="form-control" placeholder="Destination" value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Date</label>
                <input type="date" className="form-control" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-primary btn-lg">Search</button>
            </div>
          </form>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {searched && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem' }}>
                {loading ? 'Searching...' : `${sorted.length} bus${sorted.length !== 1 ? 'es' : ''} found`}
              </h2>
              {(form.from || form.to) && !loading && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {form.from && `From: ${form.from}`}{form.from && form.to && ' → '}{form.to && form.to}
                </p>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sort by:</label>
              <select className="form-control" style={{ width: 'auto' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="fare">Lowest Fare</option>
                <option value="seats">Most Seats</option>
                <option value="departure">Departure Time</option>
              </select>
            </div>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div className="spinner" style={{ margin: '0 auto' }}></div>
            <p style={{ marginTop: 16, color: 'var(--text-muted)' }}>Finding the best buses for you...</p>
          </div>
        )}

        {!loading && searched && sorted.length === 0 && (
          <div className="empty-state">
            <div className="icon">🚌</div>
            <h3>No buses found</h3>
            <p>Try different cities or dates. <br />You can also <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={async () => {
              await axios.get('/api/buses/seed');
              doSearch();
            }}>Load Sample Buses</button></p>
          </div>
        )}

        {!loading && !searched && (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>Search for Buses</h3>
            <p>Enter departure city and destination above to find available buses.</p>
          </div>
        )}

        {!loading && sorted.map(bus => (
          <div key={bus._id} className="bus-card">
            <div className="bus-header">
              <div>
                <div className="bus-name">{bus.busName}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>#{bus.busNumber}</div>
              </div>
              <span className={`bus-type-badge ${getBadgeClass(bus.busType)}`}>{bus.busType}</span>
            </div>

            <div className="bus-route">
              <div className="route-city">
                <div className="time">{bus.departureTime}</div>
                <div className="city-name">{bus.from}</div>
              </div>
              <div className="route-line">
                <span>🚌 Direct</span>
              </div>
              <div className="route-city" style={{ textAlign: 'right' }}>
                <div className="time">{bus.arrivalTime}</div>
                <div className="city-name">{bus.to}</div>
              </div>
            </div>

            {bus.amenities?.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                {bus.amenities.map((a, i) => (
                  <span key={i} className="amenity-tag">✓ {a}</span>
                ))}
              </div>
            )}

            <div className="bus-footer">
              <div>
                <div className="bus-fare">₹{bus.fare} <span>/ seat</span></div>
                <div className="seats-info"><strong>{bus.availableSeats}</strong> seats available</div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link to={`/bus/${bus._id}`} className="btn btn-outline">View Details</Link>
                <Link to={`/book/${bus._id}`} className="btn btn-primary">
                  Book Now →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
