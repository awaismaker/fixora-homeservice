import Link from 'next/link';
import { Star } from 'lucide-react';

export default function TestimonialsPage() {
  const reviews = [
    { name: "Daniel K.", role: "Homeowner", text: "Quick, reliable, and professional! I booked an AC repair online and within 30 minutes the technician arrived, identified the issue, and fixed it right away.", img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80" },
    { name: "Sarah M.", role: "Property Manager", text: "The cleaning team exceeded my expectations. They arrived on time, worked with attention to detail, and left my entire home sparkling clean.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" },
    { name: "Priya S.", role: "Homeowner", text: "What I appreciate most is the combination of affordable pricing and trustworthy professionals. They explained everything clearly.", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80" },
    { name: "Marcus T.", role: "Homeowner", text: "Exceptional electrical work. The technician was courteous, wore shoe covers, and finished the fixture installations cleanly and safely.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-black selection:text-white relative overflow-hidden">
      <div className="absolute top-10 left-10 w-[600px] h-[600px] bg-emerald-200/40 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-20 right-10 w-[550px] h-[550px] bg-amber-200/50 rounded-full blur-[120px] pointer-events-none -z-0" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">F</div>
          <span className="text-xl font-bold tracking-tight">Fixora</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition">Home</Link>
          <Link href="/services" className="hover:text-black transition">Services</Link>
          <Link href="/pricing" className="hover:text-black transition">Pricing</Link>
          <Link href="/testimonials" className="text-black font-semibold">Testimonials</Link>
          <Link href="/contact" className="hover:text-black transition">Contact</Link>
        </nav>
        <Link href="/contact" className="bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-gray-800 transition shadow-sm">
          Order Now
        </Link>
      </header>

      {/* Testimonials Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Loved By Thousands</h1>
          <p className="text-gray-600 text-base">Read verified feedback from homeowners who trust Fixora with their properties.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <p className="text-sm text-gray-600 leading-relaxed mb-6">"{review.text}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.role}</p>
                  <div className="flex text-amber-500 text-xs mt-1">★★★★★</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4 relative z-10 mt-20">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white font-bold text-xs">F</div>
          <span className="font-bold text-black text-sm">Fixora</span>
        </div>
        <p>© 2026 Fixora Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/contact" className="hover:text-black transition">Support</Link>
        </div>
      </footer>
    </div>
  );
}