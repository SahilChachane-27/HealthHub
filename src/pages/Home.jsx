import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Rating } from '../components/ui/Rating';
import { 
  Search, ShieldAlert, Heart, Users, Sparkles, Video, Calendar, ArrowRight, CheckCircle2, ChevronRight, PhoneCall
} from 'lucide-react';

export const Home = () => {
  const { doctors } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  // Extract unique specialties
  const specialties = ['Cardiology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'Neurology', 'General Medicine', 'Gynaecology'];

  // Handle hero search submit
  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append('search', searchQuery);
    if (selectedSpecialty) params.append('specialty', selectedSpecialty);
    navigate(`/doctors?${params.toString()}`);
  };

  // Get top-rated doctors
  const featuredDoctors = [...doctors]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-500 via-sky-400 to-indigo-500 text-white rounded-b-[40px] px-6 py-16 sm:py-24 lg:px-8 overflow-hidden shadow-xl">
        <div className="mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Box */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold border border-white/10 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-amber-300 animate-spin-slow" />
              <span>Compassionate Care Meets Technology</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight">
              Book Your Doctor <br />
              <span className="text-amber-200">Appointment Online</span>
            </h1>
            <p className="text-base sm:text-lg text-sky-50 leading-relaxed max-w-2xl">
              Connect with top-rated medical specialists near you. Request secure video consultations, book in-person visits, and manage all your healthcare reports in one premium platform.
            </p>
            
            {/* Quick Badges */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm text-sky-50 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                <CheckCircle2 className="h-4.5 w-4.5 text-amber-200 flex-shrink-0" />
                <span>500+ Top Doctors</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-sky-50 bg-white/5 px-4 py-2 rounded-2xl border border-white/5">
                <Video className="h-4.5 w-4.5 text-amber-200 flex-shrink-0" />
                <span>Simulated Telehealth</span>
              </div>
            </div>
          </div>

          {/* Right Search Card Panel */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold font-display tracking-tight text-center mb-6">
              Search & Book Instantly
            </h3>
            <form onSubmit={handleSearch} className="space-y-4">
              
              {/* Specialty Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Select Specialty
                </label>
                <select
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500"
                >
                  <option value="">All Specialties</option>
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Doctor Name Search */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Doctor Name or Keyword
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Sterling, Cardiologist, Clinic..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-sky-500"
                  />
                  <Search className="absolute left-4 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
              >
                <span>Find Availabilities</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

            </form>
          </div>

        </div>

        {/* Ambient background rings */}
        <div className="absolute top-0 right-0 h-64 w-64 bg-white/10 rounded-full blur-3xl translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 left-0 h-80 w-80 bg-sky-600 rounded-full blur-3xl -translate-x-40 translate-y-40"></div>
      </section>

      {/* 2. Specialties Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
            Browse by Medical Specialty
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Find the right clinical expert according to your health condition. Instant slot previews.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {specialties.map((spec) => (
            <Link
              key={spec}
              to={`/doctors?specialty=${spec}`}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-5 text-center transition-all duration-200 hover:scale-105 hover:shadow-md hover:border-sky-500/30 group"
            >
              <div className="h-12 w-12 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-500 dark:text-sky-400 flex items-center justify-center mx-auto mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-250">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm tracking-tight leading-snug">
                {spec}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="bg-slate-100/60 dark:bg-slate-900/20 py-16 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
              How HealthHub Works
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Book a consultation in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 relative">
            
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 text-center relative border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-4">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 h-10 w-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold font-display shadow-md shadow-sky-200 dark:shadow-none">
                1
              </span>
              <div className="h-12 w-12 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-xl flex items-center justify-center mx-auto">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Search Specialists</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Filter our list of medical professionals by specialty, consultation fees, ratings, or location.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 text-center relative border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-4">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 h-10 w-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold font-display shadow-md shadow-sky-200 dark:shadow-none">
                2
              </span>
              <div className="h-12 w-12 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-xl flex items-center justify-center mx-auto">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Select Date & Time</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Compare available time slots across working days and pick a schedule that works for you.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 text-center relative border border-slate-200/50 dark:border-slate-800 shadow-sm space-y-4">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 h-10 w-10 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold font-display shadow-md shadow-sky-200 dark:shadow-none">
                3
              </span>
              <div className="h-12 w-12 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-xl flex items-center justify-center mx-auto">
                <Video className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white">Complete Consultation</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Receive an appointment summary and connect via secure video link or visit the clinic in person.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Featured Doctors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="text-left space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
              Top Rated Specialists
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl">
              Meet our board-certified clinical leaders. Book direct consultations today.
            </p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-500 hover:text-sky-600 hover:gap-1.5 transition-all self-start md:self-auto"
          >
            <span>View All Doctors</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col group"
            >
              
              {/* Photo */}
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={doc.photo}
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-250"
                  loading="lazy"
                />
                <span className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded-xl text-xs font-semibold shadow text-slate-800 dark:text-white">
                  ${doc.fee} / visit
                </span>
              </div>

              {/* Bio Details */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-sky-500">
                    {doc.specialty}
                  </span>
                  <h3 className="font-display font-bold text-base text-slate-800 dark:text-white line-clamp-1">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate leading-relaxed">
                    {doc.qualification}
                  </p>
                  
                  {/* Rating */}
                  <Rating rating={doc.rating} count={doc.reviewsCount} size={14} />
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 flex gap-2">
                  <Link
                    to={`/doctors/${doc.id}`}
                    className="flex-1 text-center py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-300 rounded-xl transition-colors"
                  >
                    Profile
                  </Link>
                  <Link
                    to={`/booking/${doc.id}`}
                    className="flex-1 text-center py-2 bg-sky-500 hover:bg-sky-600 text-xs font-bold text-white rounded-xl transition-colors shadow-lg shadow-sky-100 dark:shadow-none"
                  >
                    Book Now
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. Patient Testimonials */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-950 text-white py-16 sm:py-20 rounded-[40px] mx-4 sm:mx-6 lg:mx-8 px-6 overflow-hidden shadow-2xl relative">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-white">
              What Our Patients Say
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Read authentic feedback from patients who booked specialists through HealthHub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Review 1 */}
            <div className="bg-slate-850/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 text-left space-y-4">
              <Rating rating={5} size={14} />
              <p className="text-slate-300 text-xs leading-relaxed italic">
                "The video consultation setup was flawless. I was able to talk to Dr. Sterling about my high blood pressure reports from the comfort of my living room. He cleared my doubts and prescribed medicine immediately."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center text-xs">SJ</div>
                <div>
                  <h4 className="text-xs font-bold text-white">Sarah Jenkins</h4>
                  <span className="text-[10px] text-slate-500">Seattle, WA</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-slate-850/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 text-left space-y-4">
              <Rating rating={5} size={14} />
              <p className="text-slate-300 text-xs leading-relaxed italic">
                "Booking an appointment for my children's vaccinations used to be a long telephone process. With HealthHub, I could view Dr. Elena's slots instantly, book on Wednesday, and get a success SMS within seconds."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center text-xs">EW</div>
                <div>
                  <h4 className="text-xs font-bold text-white">Emma Watson</h4>
                  <span className="text-[10px] text-slate-500">Portland, OR</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-slate-850/60 backdrop-blur-md rounded-2xl p-6 border border-slate-800 text-left space-y-4">
              <Rating rating={5} size={14} />
              <p className="text-slate-300 text-xs leading-relaxed italic">
                "Finding a dermatologist who accepts insurance and has weekend availability is difficult. The filtration sidebar allowed me to find Dr. Martinez and check her diagnostic certifications before visiting."
              </p>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center text-xs">MB</div>
                <div>
                  <h4 className="text-xs font-bold text-white">Michael Brown</h4>
                  <span className="text-[10px] text-slate-500">Tacoma, WA</span>
                </div>
              </div>
            </div>

          </div>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 right-0 h-64 w-64 bg-sky-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 h-64 w-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </section>

      {/* 6. Emergency Contact Alert Card */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 text-left">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="h-5 w-5 flex-shrink-0 animate-bounce" />
              <span className="font-display font-extrabold text-sm uppercase tracking-wider">
                Emergency Hotline & Trauma Support
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-800 dark:text-white leading-tight">
              In Need of Immediate Medical Attention?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              If you or a loved one is experiencing chest pain, severe bleeding, difficulty breathing, or acute physical injury, please call our 24/7 dispatcher immediately. Do not wait for online booking.
            </p>
          </div>
          <a
            href="tel:18005550199"
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-semibold shadow-lg shadow-rose-200 dark:shadow-none hover:scale-102 transition-all cursor-pointer whitespace-nowrap self-start md:self-auto"
          >
            <PhoneCall className="h-5 w-5" />
            <span>Call Hotline: (800) 555-0199</span>
          </a>
        </div>
      </section>

    </div>
  );
};
