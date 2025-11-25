import Link from 'next/link';

const vacationTypes = [
  {
    title: "Cruise Vacations",
    desc: "Welcome aboard! I can help you plan Royal Caribbean, Celebrity, Princess, Carnival, Norwegian, and Disney cruises. These cruise lines have destinations all over the world. Set sail for 3 nights or 3 weeks!",
    img: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Universal Vacations",
    desc: "Universal has two locations - Universal Orlando Resort and Universal Studios Hollywood. Universal Orlando includes a variety of hotel accommodations, Universal City Walk and three theme parks.",
    img: "/uni.png"
  },
  {
    title: "Beach Vacations",
    desc: "Ready for some fun in the sun? I can help with all-inclusive resorts, hotels, vacation packages (hotel + flight), and more. Beach vacations are great for the whole family.",
    img: "https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "U.S. Travel",
    desc: "Looking for a quick trip to Boston, NYC, D.C., Myrtle Beach, New Orleans, Sedona, or another U.S. destination? Let me see what I can find for you on my travel planner access.",
    img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-element {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-0 { animation-delay: 0.1s; }
        .delay-1 { animation-delay: 0.3s; }
        .delay-2 { animation-delay: 0.5s; }
        .delay-3 { animation-delay: 0.7s; }
        .delay-4 { animation-delay: 0.9s; }
      `}</style>

      <div className="row justify-content-center mt-5 mb-5 fade-in-element delay-0">
        <div className="col-md-10 text-center">
          <div className="card shadow p-5 border-0">
            <h1 className="display-4 text-primary fw-bold">My Travel Wishlist</h1>
            <hr className="my-4" />
            <h3 className="mb-3">Tugas Next.js Web App</h3>
            
            <div className="mt-4 text-start d-inline-block border p-4 rounded shadow-sm" style={{backgroundColor: 'white'}}>
              <p className="h5"><strong>Nama:</strong> Yudhistira Jovian I</p>
              <p className="h5"><strong>NIM:</strong> 535240169</p>
              <p className="h5"><strong>Topik:</strong> Travel Planner & Country Explorer</p>
            </div>

            <div className="mt-5 d-flex justify-content-center gap-3">
              <Link href="/explore" className="btn btn-outline-primary btn-lg">
                Explore Countries
              </Link>
              <Link href="/wishlist" className="btn btn-primary btn-lg">
                Manage Wishlist
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        {vacationTypes.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div 
              key={index} 
              className={`row align-items-center mb-5 fade-in-element delay-${index + 1}`}
              style={{ minHeight: '300px' }}
            >
              <div className={`col-md-6 ${isEven ? 'order-md-1' : 'order-md-2'}`}>
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="img-fluid rounded shadow w-100"
                  style={{ objectFit: 'cover', height: '350px' }}
                />
              </div>

              <div className={`col-md-6 p-5 ${isEven ? 'order-md-2' : 'order-md-1'}`}>
                <h2 className="display-6 fw-bold mb-3 text-white">{item.title}</h2>
                <p className="lead fs-6 text-white">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}