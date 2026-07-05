import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Rating } from '../../components/ui/Rating';
import { 
  Search, SlidersHorizontal, Grid, List, Check, ArrowUpDown, ChevronLeft, ChevronRight, CalendarCheck, Clock 
} from 'lucide-react';

export const DoctorListing = () => {
  const { doctors } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state sync
  const initialSpecialty = searchParams.get('specialty') || '';
  const initialSearch = searchParams.get('search') || '';

  // Local filter states
  const [search, setSearch] = useState(initialSearch);
  const [specialtyFilter, setSpecialtyFilter] = useState(initialSpecialty);
  const [feeFilter, setFeeFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [experienceFilter, setExperienceFilter] = useState('All');
  const [sortOption, setSortOption] = useState('rating-desc');
  const [isGridView, setIsGridView] = useState(true);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Sync state with URL params
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setSpecialtyFilter(searchParams.get('specialty') || '');
    setCurrentPage(1);
  }, [searchParams]);

  // Handle Search Input Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (search) params.set('search', search);
    else params.delete('search');
    setSearchParams(params);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearch('');
    setSpecialtyFilter('');
    setFeeFilter('All');
    setRatingFilter(0);
    setExperienceFilter('All');
    setSearchParams({});
  };

  // Filtering Logic
  const filteredDoctors = doctors.filter((doc) => {
    // Search keyword check
    const matchesSearch = 
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(search.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(search.toLowerCase());

    // Specialty filter check
    const matchesSpecialty = !specialtyFilter || doc.specialty === specialtyFilter;

    // Fee filter check
    let matchesFee = true;
    if (feeFilter === 'under-100') matchesFee = doc.fee < 100;
    else if (feeFilter === '100-150') matchesFee = doc.fee >= 100 && doc.fee <= 150;
    else if (feeFilter === 'over-150') matchesFee = doc.fee > 150;

    // Rating filter check
    const matchesRating = doc.rating >= ratingFilter;

    // Experience filter check
    let matchesExperience = true;
    if (experienceFilter === 'less-10') matchesExperience = doc.experience < 10;
    else if (experienceFilter === '10-15') matchesExperience = doc.experience >= 10 && doc.experience <= 15;
    else if (experienceFilter === 'over-15') matchesExperience = doc.experience > 15;

    return matchesSearch && matchesSpecialty && matchesFee && matchesRating && matchesExperience;
  });

  // Sorting Logic
  const sortedDoctors = [...filteredDoctors].sort((a, b) => {
    if (sortOption === 'rating-desc') return b.rating - a.rating;
    if (sortOption === 'fee-asc') return a.fee - b.fee;
    if (sortOption === 'fee-desc') return b.fee - a.fee;
    if (sortOption === 'exp-desc') return b.experience - a.experience;
    return 0;
  });

  // Pagination Logic
  const totalPages = Math.ceil(sortedDoctors.length / itemsPerPage);
  const paginatedDoctors = sortedDoctors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const specialties = ['Cardiology', 'Pediatrics', 'Dermatology', 'Orthopedics', 'Neurology', 'General Medicine', 'Gynaecology'];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Breadcrumbs */}
      <div className="text-left space-y-1">
        <span className="text-xs text-slate-400 font-medium">
          <Link to="/" className="hover:text-sky-500">Home</Link> &gt; Find Doctors
        </span>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          Find Top Healthcare Specialists
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Showing {filteredDoctors.length} doctors based on your selection.
        </p>
      </div>

      {/* Main Container: Sidebar + Listing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Filter Panels */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 space-y-6 text-left shadow-sm">
          
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="h-4.5 w-4.5 text-sky-500" />
              <span>Filters</span>
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-sky-500 hover:text-sky-600 focus:outline-none"
            >
              Reset All
            </button>
          </div>

          {/* Specialty Filters */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Specialty</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="radio"
                  name="specialty"
                  checked={specialtyFilter === ''}
                  onChange={() => setSpecialtyFilter('')}
                  className="h-4 w-4 rounded-full text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                />
                <span>All Specialties</span>
              </label>
              {specialties.map((spec) => (
                <label key={spec} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="specialty"
                    checked={specialtyFilter === spec}
                    onChange={() => setSpecialtyFilter(spec)}
                    className="h-4 w-4 rounded-full text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                  />
                  <span>{spec}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Fee Range Filters */}
          <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Consultation Fee</h4>
            <div className="space-y-2">
              {[
                { label: 'All Fees', value: 'All' },
                { label: 'Under $100', value: 'under-100' },
                { label: '$100 - $150', value: '100-150' },
                { label: 'Over $150', value: 'over-150' },
              ].map((item) => (
                <label key={item.value} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="fee"
                    checked={feeFilter === item.value}
                    onChange={() => setFeeFilter(item.value)}
                    className="h-4 w-4 rounded-full text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Minimum Rating Filters */}
          <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Minimum Rating</h4>
            <div className="space-y-2">
              {[0, 4.5, 4.7, 4.9].map((rating) => (
                <label key={rating} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={ratingFilter === rating}
                    onChange={() => setRatingFilter(rating)}
                    className="h-4 w-4 rounded-full text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                  />
                  <span>{rating === 0 ? 'Any Rating' : `${rating} ★ & Above`}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Experience Filters */}
          <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Experience Level</h4>
            <div className="space-y-2">
              {[
                { label: 'All Levels', value: 'All' },
                { label: 'Under 10 Years', value: 'less-10' },
                { label: '10 - 15 Years', value: '10-15' },
                { label: 'Over 15 Years', value: 'over-15' },
              ].map((item) => (
                <label key={item.value} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="experience"
                    checked={experienceFilter === item.value}
                    onChange={() => setExperienceFilter(item.value)}
                    className="h-4 w-4 rounded-full text-sky-500 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-sky-500"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Search + Filter Bar + List Card Grid */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Top Actions: Search field + Sorting + View Switch */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-4 shadow-sm">
            
            {/* Search query box */}
            <form onSubmit={handleSearchSubmit} className="relative w-full sm:flex-grow">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctors by name, hospital..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white rounded-2xl pl-10 pr-16 py-2.5 text-sm border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-sky-500"
              />
              <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
              <button
                type="submit"
                className="absolute right-2 top-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-3 py-1 text-xs font-semibold"
              >
                Go
              </button>
            </form>

            <div className="flex items-center justify-between w-full sm:w-auto gap-4">
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                >
                  <option value="rating-desc">Sort by Rating</option>
                  <option value="fee-asc">Price: Low to High</option>
                  <option value="fee-desc">Price: High to Low</option>
                  <option value="exp-desc">Experience: High to Low</option>
                </select>
              </div>

              {/* Grid / List view toggle */}
              <div className="flex items-center gap-1.5 border-l border-slate-100 dark:border-slate-800 pl-4">
                <button
                  onClick={() => setIsGridView(true)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isGridView 
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-100 dark:shadow-none' 
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="Grid View"
                >
                  <Grid className="h-4.5 w-4.5" />
                </button>
                <button
                  onClick={() => setIsGridView(false)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    !isGridView 
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-100 dark:shadow-none' 
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="List View"
                >
                  <List className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Cards Area */}
          {paginatedDoctors.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-12 text-center shadow-sm">
              <div className="h-16 w-16 bg-slate-50 dark:bg-slate-800/40 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-1">
                No Doctors Found
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                We couldn't find any medical experts matching your current search criteria. Try modifying your filter conditions.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-5 px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-md"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className={isGridView ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {paginatedDoctors.map((doc) => {
                // Get slot days
                const days = Object.keys(doc.slots);
                return (
                  <div
                    key={doc.id}
                    className={`bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 flex ${
                      isGridView ? 'flex-col group' : 'flex-col md:flex-row items-center p-4 gap-6'
                    }`}
                  >
                    
                    {/* Doctor Photo */}
                    <div className={`relative overflow-hidden bg-slate-100 ${
                      isGridView ? 'aspect-square w-full' : 'aspect-square h-32 w-32 md:h-36 md:w-36 rounded-2xl flex-shrink-0'
                    }`}>
                      <img
                        src={doc.photo}
                        alt={doc.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-250"
                        loading="lazy"
                      />
                      {isGridView && (
                        <span className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded-xl text-xs font-semibold shadow text-slate-800 dark:text-white">
                          ${doc.fee} / consult
                        </span>
                      )}
                    </div>

                    {/* Content Details */}
                    <div className={`flex-grow flex flex-col justify-between text-left ${isGridView ? 'p-5 space-y-4' : 'space-y-4'}`}>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-sky-500">
                            {doc.specialty}
                          </span>
                          {!isGridView && (
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                              ${doc.fee} / consult
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 dark:text-white line-clamp-1">
                          {doc.name}
                        </h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          {doc.qualification} &bull; {doc.experience} Yrs Exp
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          📍 {doc.hospital}
                        </p>
                        <Rating rating={doc.rating} count={doc.reviewsCount} size={14} />

                        {/* Availability preview */}
                        <div className="flex items-center gap-1 text-[10px] text-teal-600 dark:text-teal-400 font-semibold bg-teal-50 dark:bg-teal-950/20 px-2 py-1 rounded-lg w-max mt-2">
                          <CalendarCheck className="h-3 w-3" />
                          <span>Slots available: {days.join(', ')}</span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/60 flex gap-2 w-full">
                        <Link
                          to={`/doctors/${doc.id}`}
                          className="flex-1 text-center py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-xs font-bold text-slate-700 dark:text-slate-300 rounded-xl transition-colors"
                        >
                          View Profile
                        </Link>
                        <Link
                          to={`/booking/${doc.id}`}
                          className="flex-1 text-center py-2 bg-sky-500 hover:bg-sky-600 text-xs font-bold text-white rounded-xl transition-colors shadow-lg shadow-sky-100 dark:shadow-none"
                        >
                          Book Slot
                        </Link>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination UI */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50 transition-colors"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-9 w-9 rounded-xl text-xs font-bold transition-all ${
                    currentPage === i + 1
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-100 dark:shadow-none'
                      : 'border border-slate-200 dark:border-slate-800 text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.max(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50 transition-colors"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
