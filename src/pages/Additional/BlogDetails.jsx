import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { User, Calendar, Clock, ArrowLeft, Heart, MessageCircle, Share2 } from 'lucide-react';

export const BlogDetails = () => {
  const { id } = useParams();
  const { blogs, triggerToast } = useApp();

  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Article Not Found</h2>
        <p className="text-slate-500">The article you are trying to read does not exist or has been removed.</p>
        <Link to="/blog" className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl text-xs">
          Back to Blogs
        </Link>
      </div>
    );
  }

  // Get other recommended articles
  const recommendations = blogs
    .filter((b) => b.id !== blog.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Back to listings */}
      <div>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-sky-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Main post layout */}
      <article className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm space-y-6">
        
        {/* Cover Image */}
        <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          <span className="absolute bottom-4 left-4 bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-xl shadow uppercase tracking-wider">
            {blog.category}
          </span>
        </div>

        {/* Post Title & Meta */}
        <div className="px-6 sm:px-10 space-y-4">
          
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-850 dark:text-white font-display tracking-tight leading-tight">
            {blog.title}
          </h1>

          {/* Author Details metadata row */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-4">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4 text-sky-500" />
              <span>By <strong>{blog.author}</strong></span>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Published: {blog.date}</span>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Read Time: {blog.readTime}</span>
            </span>
          </div>

        </div>

        {/* Post content body */}
        <div className="px-6 sm:px-10 pb-6 text-sm sm:text-base text-slate-650 dark:text-slate-350 leading-relaxed space-y-5">
          {blog.content.split('\n').filter(p => p.trim()).map((paragraph, idx) => {
            if (paragraph.trim().startsWith('###')) {
              return (
                <h3 key={idx} className="font-display font-extrabold text-lg sm:text-xl text-slate-800 dark:text-white pt-4">
                  {paragraph.replace('###', '').trim()}
                </h3>
              );
            }
            return (
              <p key={idx}>
                {paragraph.trim()}
              </p>
            );
          })}
        </div>

        {/* Share buttons social */}
        <div className="px-6 sm:px-10 py-4 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={() => triggerToast('Liked', 'Article added to your bookmarked logs.', 'success')}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-rose-500 cursor-pointer"
            >
              <Heart className="h-4 w-4" />
              <span>Helpful</span>
            </button>
            <button
              onClick={() => triggerToast('Comment', 'Comments section disabled in demo.', 'info')}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-sky-500 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Comment</span>
            </button>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              triggerToast('Link Copied', 'Article URL copied to clipboard.', 'success');
            }}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-sky-500 cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Copy Link</span>
          </button>
        </div>

      </article>

      {/* Recommended Grid */}
      <div className="space-y-4">
        <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Recommended Reading</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <Link
              key={rec.id}
              to={`/blog/${rec.id}`}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col justify-between"
            >
              <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 space-y-1">
                <span className="text-[9px] uppercase font-bold text-sky-500 block">{rec.category}</span>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white line-clamp-1 leading-snug">{rec.title}</h4>
                <p className="text-[10px] text-slate-400 line-clamp-1">{rec.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};
