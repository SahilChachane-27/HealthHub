import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Search, Calendar, User, Clock, ChevronRight } from 'lucide-react';

export const Blog = () => {
  const { blogs } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Heart Health', 'Skin Care', 'Pediatrics', 'General Medicine'];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    const matchesSearch = 
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      blog.author.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-left space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          Health & Wellness Blog
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl">
          Clinical insights, health advisories, and wellness guidelines from board-certified experts.
        </p>
      </div>

      {/* Filters + Search bar */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-4 shadow-sm">
        
        {/* Category Pill Buttons */}
        <div className="flex flex-wrap gap-2 flex-grow justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-100 dark:shadow-none'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-slate-750'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input field */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-slate-50 dark:bg-slate-850 text-slate-800 dark:text-white rounded-2xl pl-10 pr-4 py-2 text-xs border border-slate-250 dark:border-slate-750 focus:outline-none focus:border-sky-500"
          />
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
        </div>

      </div>

      {/* Blogs Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
          <p className="text-sm text-slate-400">No matching articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col group text-left"
            >
              {/* Cover Image */}
              <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-sky-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-lg shadow uppercase tracking-wider">
                  {blog.category}
                </span>
              </div>

              {/* Content Panel */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-base text-slate-850 dark:text-white line-clamp-2 hover:text-sky-500 dark:hover:text-sky-400 transition-colors">
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Meta details footer */}
                <div className="pt-3 border-t border-slate-50 dark:border-slate-800/40 flex justify-between items-center text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    <span>{blog.author}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{blog.readTime}</span>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
