"use client";
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';

export default function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  const [form, setForm] = useState({ countryName: '', notes: '', budget: '' });
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/trips/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
            alert("Data tidak ditemukan");
            router.push('/wishlist');
        } else {
            setForm(data);
        }
      });
  }, [id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/trips/${id}`, {
      method: 'PUT',
      body: JSON.stringify(form),
    });
    router.push('/wishlist');
    router.refresh();
  };

  return (
    <div className="container col-md-6 mt-5">
      <div className="card shadow border-0">
        <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Edit Trip</h4>
        </div>
        <form onSubmit={handleUpdate} className="card-body p-4">
            <div className="mb-3">
            <label className="fw-bold">Country Name</label>
            <input 
                type="text" className="form-control" 
                value={form.countryName} 
                onChange={(e) => setForm({...form, countryName: e.target.value})} 
            />
            </div>
            <div className="mb-3">
            <label className="fw-bold">Budget</label>
            <input 
                type="number" className="form-control" 
                value={form.budget} 
                onChange={(e) => setForm({...form, budget: e.target.value})} 
            />
            </div>
            <div className="mb-3">
            <label className="fw-bold">Notes</label>
            <textarea 
                className="form-control" rows={4}
                value={form.notes} 
                onChange={(e) => setForm({...form, notes: e.target.value})} 
            />
            </div>
            <button type="submit" className="btn btn-success w-100">Update Trip</button>
        </form>
      </div>
    </div>
  );
}