import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getTrip(id: string) {
  const res = await fetch(`http://localhost:3000/api/trips/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export default async function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const trip = await getTrip(id);

  if (!trip) return notFound();

  return (
    <div className="row justify-content-center mt-5">
        <div className="col-md-8">
            <div className="card shadow border-0">
                <div className="card-header bg-info text-white">
                    <h4 className="mb-0">Trip Detail</h4>
                </div>
                <div className="card-body p-5">
                    <h2 className="card-title text-primary fw-bold mb-4">{trip.countryName}</h2>
                    
                    <div className="mb-3">
                        <label className="text-muted small text-uppercase fw-bold">Budget Plan</label>
                        <p className="fs-4">Rp {Number(trip.budget).toLocaleString('id-ID')}</p>
                    </div>

                    <div className="mb-4">
                        <label className="text-muted small text-uppercase fw-bold">Notes</label>
                        <p className="lead">{trip.notes}</p>
                    </div>

                    <p className="text-muted small border-top pt-3">
                        Trip ID: #{trip.id} | Created at: {new Date(trip.createdAt).toLocaleDateString()}
                    </p>
                    
                    <Link href="/wishlist" className="btn btn-secondary mt-3">
                    &larr; Back to List
                    </Link>
                </div>
            </div>
        </div>
    </div>
  );
}