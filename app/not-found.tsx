import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center mt-5 pt-5">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <p className="lead">Oops! Halaman yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="btn btn-primary mt-3">
        Kembali ke Home
      </Link>
    </div>
  );
}