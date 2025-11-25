import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Wishlist App",
  description: "Tugas Next.js Jovian",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
          body {
            /* Set Font Global ke Times New Roman */
            font-family: 'Times New Roman', Times, serif !important;
            
            /* Background Gradasi */
            background: linear-gradient(135deg, #0a2342 0%, #2a5298 100%);
            background-attachment: fixed;
            min-height: 100vh;
            color: #ffffff;
          }

          /* Navbar Transparan */
          .navbar {
            background-color: rgba(0, 0, 0, 0.3) !important;
            backdrop-filter: blur(10px);
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }

          /* Card Transparan */
          .card, .list-group-item {
             background-color: rgba(255, 255, 255, 0.92) !important;
             color: #212529; /* Text dalam card tetap hitam agar terbaca */
             border: none;
          }
          
          /* Judul Text Shadow */
          h1, h2, h3, h4 {
            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
          }
        `}</style>
      </head>
      
      <body>
        <nav className="navbar navbar-expand-lg navbar-dark mb-4 fixed-top">
          <div className="container">
            <a className="navbar-brand fw-bold" href="/">TravelApp</a>
            <div className="collapse navbar-collapse" id="navbarNav">
              <div className="navbar-nav ms-auto align-items-center">
                <a className="nav-link" href="/">Home</a>
                <a className="nav-link" href="/explore">Explore API</a>
                <a className="nav-link" href="/wishlist">My Wishlist</a>
                <a className="nav-link btn btn-sm btn-outline-warning text-warning ms-2 px-3 rounded-pill" href="/halaman-ngawur">
                  Test 404
                </a>
              </div>
            </div>
          </div>
        </nav>
        
        <div className="container pb-5" style={{ paddingTop: '80px' }}>
          {children}
        </div>
      </body>
    </html>
  );
}