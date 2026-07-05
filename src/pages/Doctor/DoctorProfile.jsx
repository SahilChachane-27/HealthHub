import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Rating } from '../../components/ui/Rating';
import { 
  GraduationCap, Award, Languages, MapPin, Calendar, Clock, Heart, ShieldAlert, ArrowLeft, HeartPulse 
} from 'lucide-react';

export const DoctorProfile = () => {
  const { id } = useParams();
  const { doctors } = useApp();

  // Find target doctor
  const doctor = doctors.find((doc) => doc.id === id);

  if (!doctor) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Doctor Profile Not Found</h2>
        <p className="text-slate-500">The profile you are trying to view does not exist or has been removed.</p>
        <Link to="/doctors" className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-xl font-semibold">
          Back to Listings
        </Link>
      </div>
    );
  }

  // Get similar doctors
  const similarDoctors = doctors
    .filter((doc) => doc.specialty === doctor.specialty && doc.id !== doctor.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 relative">
      
      {/* Back button and navigation header */}
      <div className="text-left">
        <Link
          to="/doctors"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-sky-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Doctor Listings</span>
        </Link>
      </div>

      {/* Main Grid Layout: Profile Head Card + Detailed Left side + Sidebar right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Core Info & Tabs */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* Header Doctor Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            {/* Image */}
            <div className="h-32 w-32 md:h-40 md:w-40 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 shadow-inner">
              <img
                src={doctor.photo}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Bio Metadata */}
            <div className="space-y-4 flex-grow text-center sm:text-left">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                  {doctor.specialty}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
                  {doctor.name}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
                  {doctor.qualification}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3">
                  <Rating rating={doctor.rating} count={doctor.reviewsCount} size={15} />
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    📍 {doctor.hospital}
                  </span>
                </div>
              </div>

              {/* Consultation Fee Call-to-action */}
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-left border border-slate-100 dark:border-slate-750">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-bold">
                    Consultation Fee
                  </span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white font-mono">
                    ${doctor.fee}
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-left border border-slate-100 dark:border-slate-750">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-bold">
                    Experience
                  </span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white font-mono">
                    {doctor.experience} Yrs
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Details Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Bio */}
            <div className="space-y-2.5">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Biography</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {doctor.bio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-6">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-sky-500" />
                <span>Education & Training</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {doctor.education.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-sky-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience Detail */}
            <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-6">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-sky-500" />
                <span>Experience History</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {doctor.experienceDetails.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-sky-500 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages & Awards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-6">
              
              {/* Languages */}
              <div className="space-y-2.5">
                <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Languages className="h-4 w-4 text-sky-500" />
                  <span>Languages Spoken</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang) => (
                    <span key={lang} className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-750">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Awards */}
              <div className="space-y-2.5">
                <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Award className="h-4 w-4 text-sky-500" />
                  <span>Awards & Honors</span>
                </h3>
                <div className="space-y-1.5">
                  {doctor.awards.map((award, idx) => (
                    <div key={idx} className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1">
                      <span className="text-amber-500">🏆</span>
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Location & Map Placeholder */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white flex items-center gap-2">
              <MapPin className="h-5 w-5 text-sky-500" />
              <span>Hospital Location</span>
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {doctor.hospital} &mdash; 📍 health district coordinates.
            </p>

            {/* Stylized visual map placeholder */}
            <div className="w-full h-48 rounded-2xl bg-sky-50 dark:bg-slate-950 border border-sky-100 dark:border-slate-850 relative overflow-hidden flex items-center justify-center">
              {/* Map mockup vector visual */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute h-px w-full bg-slate-900 dark:bg-slate-100 top-1/4"></div>
                <div className="absolute h-px w-full bg-slate-900 dark:bg-slate-100 top-2/4"></div>
                <div className="absolute h-px w-full bg-slate-900 dark:bg-slate-100 top-3/4"></div>
                <div className="absolute w-px h-full bg-slate-900 dark:bg-slate-100 left-1/4"></div>
                <div className="absolute w-px h-full bg-slate-900 dark:bg-slate-100 left-2/4"></div>
                <div className="absolute w-px h-full bg-slate-900 dark:bg-slate-100 left-3/4"></div>
                <div className="absolute h-20 w-20 rounded-full border border-sky-400 left-1/3 top-1/3 animate-ping"></div>
              </div>
              <div className="text-center relative z-10 space-y-2 p-4">
                <MapPin className="h-8 w-8 text-rose-500 mx-auto animate-bounce" />
                <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300">Clinic Map Preview</h4>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(doctor.hospital)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-750 px-3.5 py-1.5 rounded-xl text-[10px] font-bold shadow hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  View in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Patient Reviews list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">
              Patient Reviews ({doctor.reviews.length})
            </h3>
            
            <div className="space-y-4">
              {doctor.reviews.length === 0 ? (
                <p className="text-xs text-slate-400">No reviews yet for this doctor.</p>
              ) : (
                doctor.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-100 dark:border-slate-800/40 rounded-2xl space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-sky-500 text-white font-bold text-xs flex items-center justify-center">
                          {rev.patientName[0]}
                        </div>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{rev.patientName}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <Rating rating={rev.rating} size={12} />
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Schedule and Sticky Book Trigger Sidebar */}
        <div className="lg:col-span-4 space-y-6 text-left">
          
          {/* Availability Calendar Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Calendar className="h-5 w-5 text-sky-500" />
              <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider">
                Availability Schedule
              </h3>
            </div>

            <div className="space-y-3.5">
              {Object.entries(doctor.slots).map(([day, slotsList]) => (
                <div key={day} className="flex justify-between items-start text-xs border-b border-slate-50 dark:border-slate-800/40 pb-2.5 last:border-0 last:pb-0">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{day}</span>
                  <div className="text-right space-y-1 max-w-[170px] flex flex-wrap gap-1 justify-end">
                    {slotsList.slice(0, 3).map((slot) => (
                      <span key={slot} className="bg-slate-50 dark:bg-slate-850 px-2 py-0.5 border border-slate-100 dark:border-slate-800 rounded text-[9px] text-slate-500 dark:text-slate-400">
                        {slot}
                      </span>
                    ))}
                    {slotsList.length > 3 && (
                      <span className="text-[9px] text-sky-500 font-semibold self-center">
                        +{slotsList.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Link
              to={`/booking/${doctor.id}`}
              className="w-full block text-center py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
            >
              Book Appointment
            </Link>
          </div>

          {/* Similar Specialists Recommendation */}
          {similarDoctors.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
              <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
                Similar Specialists
              </h3>
              
              <div className="space-y-3.5">
                {similarDoctors.map((sim) => (
                  <Link
                    key={sim.id}
                    to={`/doctors/${sim.id}`}
                    className="flex gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/20 p-2 rounded-2xl transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800"
                  >
                    <div className="h-11 w-11 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                      <img src={sim.photo} alt={sim.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">{sim.name}</h4>
                      <p className="text-[10px] text-slate-400">{sim.qualification}</p>
                      <Rating rating={sim.rating} size={10} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
