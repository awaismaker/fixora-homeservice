import Image from "next/image";
import { Search, Star, CheckCircle, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-black selection:text-white relative overflow-hidden">
      
      {/* ================= BACKGROUND AMBIENT GLOWS ================= */}
      <div className="absolute top-10 left-10 w-[600px] h-[600px] bg-emerald-200/40 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-20 right-10 w-[550px] h-[550px] bg-amber-200/50 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-[800px] left-1/3 w-[500px] h-[500px] bg-orange-100/60 rounded-full blur-[120px] pointer-events-none -z-0" />

      {/* ================= HEADER ================= */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
            F
          </div>
          <span className="text-xl font-bold tracking-tight">Fixora</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-black transition">Home</a>
          <a href="#" className="hover:text-black transition flex items-center gap-1">Services <span className="text-xs">▼</span></a>
          <a href="#" className="hover:text-black transition">Pricing</a>
          <a href="#" className="hover:text-black transition">Testimonials</a>
          <a href="#" className="hover:text-black transition">Contact</a>
        </nav>

        <button className="bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-gray-800 transition shadow-sm">
          Order Now
        </button>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-6 space-y-8">
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Reliable Home Services, Right at your doorstep
          </h1>
          <p className="text-gray-600 text-lg max-w-lg leading-relaxed">
            From Cleaning And Repairs To Expert Maintenance — Book Trusted Professionals With Just A Click.
          </p>

          <div className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg border border-gray-100 flex items-center max-w-md">
            <div className="pl-4 text-gray-400">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search for a service" 
              className="w-full px-4 py-3 bg-transparent text-sm focus:outline-none placeholder:text-gray-400"
            />
            <button className="bg-black text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition">
              Search
            </button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-1 text-sm font-bold">
                Rated <span className="text-amber-500 flex items-center"><Star size={14} className="fill-amber-500 inline ml-0.5" /> 4.8/5</span> By Our
              </div>
              <p className="text-xs text-gray-500">Customers</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative flex justify-center">
          <div className="relative w-full max-w-md bg-gradient-to-b from-amber-50/70 to-orange-100/40 rounded-3xl p-6 border border-orange-100/60 shadow-xl backdrop-blur-sm">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] relative">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80" 
                alt="Professional Home Service Workers" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-10 left-[-15px] md:left-[-25px] bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" alt="Emily" className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold">Emily Johnson</p>
                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                  <Star size={10} className="fill-amber-500 text-amber-500" /> 4.9
                </div>
              </div>
            </div>

            <div className="absolute bottom-10 right-[-5px] md:right-[-15px] bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" alt="Sophia" className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold">Sophia Lee</p>
                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                  <Star size={10} className="fill-amber-500 text-amber-500" /> 5.0
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUSTED BY THOUSANDS / STATS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-4xl font-extrabold tracking-tight leading-tight">
              Trusted By Thousands Of Homeowners.
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              For Years, We've Been Helping Families Take Care Of Their Homes By Providing Reliable, Professional Services That Make Life Easier And More Convenient. Our Mission Is To Simplify Home Maintenance.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#FEF9D9] p-8 rounded-3xl flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-4xl font-extrabold mb-2">15k+</h3>
                <p className="text-sm font-bold text-gray-800">Homes Served</p>
              </div>
              <p className="text-xs text-gray-600 mt-6">Across Multiple Cities And Neighborhoods</p>
            </div>

            <div className="bg-[#FCEAE8] p-8 rounded-3xl flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-4xl font-extrabold mb-2">95%</h3>
                <p className="text-sm font-bold text-gray-800">On-Time Service</p>
              </div>
              <p className="text-xs text-gray-600 mt-6">We Value Your Time And Deliver As Promised</p>
            </div>
          </div>
        </div>

        {/* Second Row of Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
              <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=200&auto=format&fit=crop&q=80" alt="Worker" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-3xl font-extrabold mb-1">500+</h3>
              <p className="text-sm font-bold text-gray-800">Certified Professionals</p>
              <p className="text-xs text-gray-500 mt-2">Skilled, Trained, And Background-Checked</p>
            </div>
          </div>

          <div className="bg-[#EBF5FB] p-8 rounded-3xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-extrabold mb-1">4.9/5</h3>
              <p className="text-sm font-bold text-gray-800">Customer Rating</p>
            </div>
            <p className="text-xs text-gray-600 mt-6">Based On Thousands Of Verified Reviews</p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES GRID SECTION (ALL 6 SERVICES) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Our Core Services</h2>
          <p className="text-gray-600 text-sm">Professional home maintenance solutions tailored to your schedule.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6 font-bold text-xl">🧹</div>
              <h3 className="text-xl font-bold mb-2">Cleaning & Sanitization</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Regular Upkeep, Deep Cleaning, And Sanitizing Services To Keep Your Home Spotless.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 font-bold text-xl">🔧</div>
              <h3 className="text-xl font-bold mb-2">Plumbing & Repairs</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Fast Leak Fixes, Pipe Installations, And Bathroom Repairs By Certified Experts.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-black text-white rounded-xl text-sm font-semibold hover:bg-gray-800 transition">
              Get Started
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 font-bold text-xl">💡</div>
              <h3 className="text-xl font-bold mb-2">Electrical & Lighting</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Wiring, Fixture Installation, And Appliance Setup To Keep Your Home-Powered Safely.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6 font-bold text-xl">🎨</div>
              <h3 className="text-xl font-bold mb-2">Painting & Renovation</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Transform Your Space With Professional Interior And Exterior Painting Solutions.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 font-bold text-xl">🔨</div>
              <h3 className="text-xl font-bold mb-2">Handyman Services</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Small Repairs, Furniture Assembly, And Odd Jobs—Done Quickly And Reliably.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 font-bold text-xl">🌿</div>
              <h3 className="text-xl font-bold mb-2">Landscaping & Gardening</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Lawn Care, Garden Maintenance, And Landscape Design For A Beautiful Outdoor.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-gray-50 rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* ================= THE REASONS PEOPLE COUNT ON US ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden aspect-[16/11] shadow-xl relative">
              <img 
                src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&auto=format&fit=crop&q=80" 
                alt="Cleaning service in action" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
              The Reasons People Count On Us
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              We're More Than Just A Delivery Service—We're Your Daily Companion For Groceries, Meals, Medicines, And Packages.
            </p>

            <ul className="space-y-4 pt-2">
              <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                <CheckCircle size={18} className="text-emerald-600 shrink-0" /> Verified & Skilled Professionals
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                <CheckCircle size={18} className="text-emerald-600 shrink-0" /> Transparent Pricing, No Hidden Costs
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                <CheckCircle size={18} className="text-emerald-600 shrink-0" /> On-Time Service Guarantee
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                <CheckCircle size={18} className="text-emerald-600 shrink-0" /> 24/7 Customer Support
              </li>
            </ul>

            <button className="mt-4 bg-black text-white text-sm font-medium px-8 py-3.5 rounded-full hover:bg-gray-800 transition">
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Loved By Thousands Of Happy Homeowners</h2>
          <p className="text-gray-600 text-sm">Read what our clients have to say about our professional services.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              "Quick, reliable, and professional! I booked an AC repair online and within 30 minutes the technician arrived, identified the issue, and fixed it right away."
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80" alt="Daniel" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold">Daniel K.</p>
                <div className="flex text-amber-500 text-[10px]">★★★★★</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              "The cleaning team exceeded my expectations. They arrived on time, worked with attention to detail, and left my entire home sparkling clean. It honestly feels like I'm living in a brand-new house."
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Sarah" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold">Sarah M.</p>
                <div className="flex text-amber-500 text-[10px]">★★★★★</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              "What I appreciate most is the combination of affordable pricing and trustworthy professionals. They explained everything clearly, charged exactly what was promised."
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
              <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80" alt="Priya" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold">Priya S.</p>
                <div className="flex text-amber-500 text-[10px]">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA & FOOTER ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="bg-gradient-to-r from-emerald-50/60 to-amber-50/60 border border-gray-100 p-12 rounded-3xl text-center space-y-6 shadow-sm">
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Need Help Today? We're Just A Click Away.</h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">Order Now And Experience The Way It Should Be — Fast, Safe, And Simple.</p>
          <button className="bg-black text-white text-sm font-medium px-8 py-3.5 rounded-full hover:bg-gray-800 transition">
            Book A Service Now
          </button>
        </div>

        <footer className="mt-20 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white font-bold text-xs">F</div>
            <span className="font-bold text-black text-sm">Fixora</span>
          </div>
          <p>© 2026 Fixora Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition">Privacy Policy</a>
            <a href="#" className="hover:text-black transition">Terms of Service</a>
            <a href="#" className="hover:text-black transition">Support</a>
          </div>
        </footer>
      </section>

    </div>
  );
}