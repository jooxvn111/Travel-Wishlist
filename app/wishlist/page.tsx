"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

type Trip = { id: number; countryName: string; notes: string; budget: number };

export default function WishlistPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ countryName: '', notes: '', budget: '' });
  const [allCountries, setAllCountries] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  useEffect(() => {
    fetchTrips();
    fetchCountryNames();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await fetch('/api/trips');
      if (res.ok) setTrips(await res.json());
    } catch (error) { console.error(error); } 
    finally { setLoading(false); }
  };

  const fetchCountryNames = async () => {
    try {
      const res = await fetch('https://restcountries.com/v3.1/all?fields=name');
      const data = await res.json();
      const names = data.map((c: any) => c.name.common).sort();
      setAllCountries(names);
    } catch (error) {
      console.error("Gagal load negara", error);
    }
  };

  const handleCountryInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setForm({ ...form, countryName: userInput });

    if (userInput.length > 0) {
      const filtered = allCountries.filter((country) =>
        country.toLowerCase().startsWith(userInput.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (name: string) => {
    setForm({ ...form, countryName: name });
    setShowSuggestions(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.countryName || !form.budget) {
      alert("Mohon isi nama negara dan budget!");
      return;
    }

    try {
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setForm({ countryName: '', notes: '', budget: '' });
        fetchTrips();
      } else {
        alert("Gagal menyimpan");
      }
    } catch (error) { alert("Error: " + error); }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Yakin hapus?')) {
      await fetch(`/api/trips/${id}`, { method: 'DELETE' });
      fetchTrips();
    }
  };

  return (
    <div className="row">
      <div className="col-md-5 mb-4">
        <div className="card p-4 shadow border-0" style={{ backgroundColor: 'white' }}>
          <h4 className="mb-3 text-primary fw-bold">Add New Trip</h4>
          <form onSubmit={handleSubmit} autoComplete="off">
            
            <div className="mb-3 position-relative">
              <label className="form-label fw-bold">Country Name</label>
              <input 
                type="text" className="form-control" required 
                value={form.countryName}
                onChange={handleCountryInput}
                placeholder="Ketik nama negara (ex: Japan)"
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              />
              
              {showSuggestions && suggestions.length > 0 && (
                <ul className="list-group position-absolute w-100 shadow" style={{ zIndex: 1000, maxHeight: '200px', overflowY: 'auto' }}>
                  {suggestions.map((suggestion, index) => (
                    <li 
                      key={index} 
                      className="list-group-item list-group-item-action"
                      style={{ cursor: 'pointer' }}
                      onMouseDown={() => selectSuggestion(suggestion)}
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Budget (IDR)</label>
              <input 
                type="number" className="form-control" required 
                value={form.budget}
                onChange={(e) => setForm({...form, budget: e.target.value})}
                placeholder="Contoh: 10000000"
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-bold">Notes</label>
              <textarea 
                className="form-control" rows={3} required
                value={form.notes}
                onChange={(e) => setForm({...form, notes: e.target.value})}
                placeholder="Rencana kegiatan..."
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold py-2">
              + Add to Wishlist
            </button>
          </form>
        </div>
      </div>

      <div className="col-md-7">
        <h4 className="mb-3 text-white fw-bold">My Wishlist</h4>
        
        {loading ? (
          <p className="text-white">Loading data...</p>
        ) : trips.length === 0 ? (
          <div className="alert alert-info opacity-75">Belum ada wishlist. Yuk tambah sekarang!</div>
        ) : (
          <div className="list-group shadow-sm">
            {trips.map((trip) => (
              <div key={trip.id} className="list-group-item d-flex justify-content-between align-items-center p-3 mb-2 rounded border-0">
                <div>
                  <Link href={`/wishlist/${trip.id}`} className="h5 text-decoration-none text-primary fw-bold">
                    {trip.countryName}
                  </Link>
                  <div className="text-secondary small mt-1">Budget: Rp {Number(trip.budget).toLocaleString('id-ID')}</div>
                  <div className="text-muted small fst-italic text-truncate" style={{maxWidth: '300px'}}>{trip.notes}</div>
                </div>
                <div className="d-flex gap-2">
                  <Link href={`/wishlist/${trip.id}/edit`} className="btn btn-sm btn-warning fw-bold text-white">Edit</Link>
                  <button onClick={() => handleDelete(trip.id)} className="btn btn-sm btn-danger fw-bold">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}