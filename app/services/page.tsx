import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const allServices = [
    { title: "Cleaning & Sanitization", icon: "🧹", color: "bg-amber-50 text-amber-600", desc: "Regular upkeep, deep cleaning, and sanitizing services to keep your home spotless." },
    { title: "Plumbing & Repairs", icon: "🔧", color: "bg-blue-50 text-blue-600", desc: "Fast leak fixes, pipe installations, and bathroom repairs by certified experts." },
    { title: "Electrical & Lighting", icon: "💡", color: "bg-green-50 text-green-600", desc: "Wiring, fixture installation, and appliance setup to keep your home powered safely." },
    { title: "Painting & Renovation", icon: "🎨", color: "bg-purple-50 text-purple-600", desc: "Transform your space with professional interior and exterior painting solutions." },
    { title: "Handyman Services", icon: "🔨", color: "bg-orange-50 text-orange-600", desc: "Small repairs, furniture assembly, and odd jobs—done quickly and reliably." },
    { title: "Landscaping & Gardening", icon: "🌿", color: "bg-emerald-50 text-emerald-600", desc: "Lawn care, garden maintenance, and landscape design for a beautiful outdoor." }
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
          <Link href="/services" className="text-black font-semibold">Services</Link>
          <Link href="/pricing" className="hover:text-black transition">Pricing</Link>
          <Link href="/testimonials" className="hover:text-black transition">Testimonials</Link>
          <Link href="/contact" className="hover:text-black transition">Contact</Link>
        </nav>
        <Link href="/contact" className="bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-gray-800 transition shadow-sm">
          Order Now
        </Link>
      </header>

      {/* Services Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Professional Home Services</h1>
          <p className="text-gray-600 text-base">Explore our full suite of expert home maintenance and repair solutions tailored for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 font-bold text-xl ${service.color}`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
              </div>
              <Link href="/contact" className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold text-center hover:bg-black hover:text-white transition block">
                Book Service
              </Link>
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