import { useState } from 'react';
import { Search, SlidersHorizontal, Bookmark, BookOpen, Clock, Play, GraduationCap, X, ChevronRight } from 'lucide-react';
import { Course, UserStats } from '../types';
import { COURSES } from '../data';
import CoursePlayer from './CoursePlayer';

interface CoursesViewProps {
  activeCourseId: string | null;
  setActiveCourseId: (id: string | null) => void;
  activeLessonId: string | null;
  setActiveLessonId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedLevel: string;
  setSelectedLevel: (level: string) => void;
  stats: UserStats;
  toggleBookmark: (courseId: string) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  userNotes: Record<string, string>;
  saveNote: (lessonId: string, text: string) => void;
}

export default function CoursesView({
  activeCourseId,
  setActiveCourseId,
  activeLessonId,
  setActiveLessonId,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
  stats,
  toggleBookmark,
  completeLesson,
  userNotes,
  saveNote,
}: CoursesViewProps) {
  
  const [showFilters, setShowFilters] = useState(false);

  // If a course player is active, render that instead of the listing.
  if (activeCourseId) {
    const course = COURSES.find(c => c.id === activeCourseId);
    if (course) {
      return (
        <CoursePlayer
          course={course}
          activeLessonId={activeLessonId}
          setActiveLessonId={setActiveLessonId}
          onClose={() => {
            setActiveCourseId(null);
            setActiveLessonId(null);
          }}
          stats={stats}
          completeLesson={completeLesson}
          userNotes={userNotes}
          saveNote={saveNote}
        />
      );
    }
  }

  // Filter Logic
  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  // Helper to calculate progress for a course
  const getCourseProgress = (course: Course) => {
    const lessonIds = course.lessons.map(l => l.id);
    const completed = lessonIds.filter(id => stats.completedLessons.includes(id));
    return {
      total: lessonIds.length,
      completed: completed.length,
      percent: lessonIds.length > 0 ? Math.round((completed.length / lessonIds.length) * 100) : 0
    };
  };

  const categories = [
    { id: 'all', label: 'All Fields' },
    { id: 'development', label: 'UI & Systems Dev' },
    { id: 'design', label: 'Interaction Design' },
    { id: 'business', label: 'Corporate Strategy' },
    { id: 'marketing', label: 'Brand & Growth' }
  ];

  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-fade-in" id="courses-view-container">
      
      {/* Header and Title */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <h1 className="font-sans text-2xl font-black tracking-tight text-white md:text-3xl">
            Intellectual Courseware Library
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Explore our fully responsive curriculum built on immediate interactive feedback.</p>
        </div>
        
        {/* Dynamic Search & Filter Activator */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search courseware topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pl-9.5 pr-4 text-sm font-medium text-white placeholder-zinc-500 outline-none transition-all focus:border-violet-500 focus:ring-1 focus:ring-violet-900/30"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center space-x-2 rounded-xl border py-2.5 px-3.5 text-sm font-semibold transition-all cursor-pointer ${
              showFilters || selectedLevel !== 'all'
                ? 'border-violet-500 bg-violet-950/30 text-violet-350'
                : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-850'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      {/* Accordion Filter Bar */}
      {showFilters && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 animate-fade-in">
          <div>
            <label className="text-xs font-bold text-zinc-500 uppercase block mb-2">Technical Difficulty</label>
            <div className="flex flex-wrap gap-2">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-900'
                  }`}
                >
                  {lvl === 'all' ? 'All Difficulties' : lvl}
                </button>
              ))}
            </div>
          </div>
          
          <div className="sm:col-span-1 md:col-span-2 flex items-end justify-between border-t border-zinc-800/60 sm:border-t-0 pt-4 sm:pt-0">
            <div className="text-xs text-zinc-400">
              Showing <span className="font-bold text-zinc-200">{filteredCourses.length}</span> courseware items matching parameters.
            </div>
            {(selectedLevel !== 'all' || searchQuery !== '') && (
              <button 
                onClick={() => { setSelectedLevel('all'); setSearchQuery(''); }}
                className="text-xs font-bold text-violet-400 hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category Filter Chips Carousel */}
      <div className="flex flex-wrap gap-2 pb-2" id="category-chips">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-white text-black shadow-md'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-850'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" id="course-cards-grid">
          {filteredCourses.map((course) => {
            const isBookmarked = stats.bookmarkedCourses.includes(course.id);
            const progress = getCourseProgress(course);
            
            return (
              <div 
                key={course.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 shadow-sm transition-all hover:border-violet-850 hover:shadow-lg bento-card"
              >
                {/* Image & Heart Bookmark */}
                <div className="relative h-48 overflow-hidden bg-zinc-950">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  
                  {/* Bookmark Toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(course.id);
                    }}
                    className={`absolute top-3 right-3 flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-zinc-950/80 border border-zinc-800 backdrop-blur-sm shadow-sm transition-transform active:scale-90 hover:bg-zinc-900 cursor-pointer ${
                      isBookmarked ? 'text-rose-400' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <Bookmark className="h-4.5 w-4.5 fill-current" />
                  </button>

                  {/* Level Badge */}
                  <div className="absolute top-3 left-3 rounded-full bg-zinc-950/90 border border-zinc-800 backdrop-blur-md text-violet-400 px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase">
                    {course.level}
                  </div>
                </div>

                {/* Info and Progress Area */}
                <div className="flex flex-1 flex-col p-5.5 space-y-4">
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      <span className="text-violet-400">{course.category}</span>
                      <span className="font-mono">{course.duration}</span>
                    </div>

                    <h3 className="font-sans text-base font-bold text-white leading-snug line-clamp-1 group-hover:text-violet-400 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed h-8">
                      {course.description}
                    </p>
                  </div>

                  {/* Rating Info & Lesson Counts */}
                  <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-800/60 pt-3">
                    <div className="flex items-center space-x-1 font-semibold text-zinc-300">
                      <span>★</span>
                      <span>{course.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{course.lessons.length} Modules</span>
                    </div>
                  </div>

                  {/* Local Progress Gauge (ONLY if registered/progress exists) */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      <span>Module progress</span>
                      <span className="font-mono text-zinc-300">{progress.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-950 overflow-hidden border border-zinc-900">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                        style={{ width: `${progress.percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Launch button */}
                  <button
                    onClick={() => {
                      // Navigate directly to the first incomplete or first lesson
                      const matchedIncomplete = course.lessons.find(l => !stats.completedLessons.includes(l.id)) || course.lessons[0];
                      setActiveCourseId(course.id);
                      setActiveLessonId(matchedIncomplete.id);
                    }}
                    className="w-full flex items-center justify-center space-x-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-semibold text-xs py-2.5 hover:bg-violet-600 hover:border-violet-600 hover:text-white transition-all shadow-inner hover:shadow-md cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{progress.percent > 0 ? 'Resume Practicing' : 'Enroll & Begin'}</span>
                  </button>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
          <BookOpen className="mx-auto h-12 w-12 text-zinc-600" />
          <h3 className="font-sans text-lg font-bold text-white mt-4">No Courses Meet Your Filter Parameters</h3>
          <p className="text-sm text-zinc-400 mt-1 max-w-sm mx-auto">Try editing your search term, clearing custom sliders, or browsing a different category.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSelectedLevel('all'); setSearchQuery(''); }}
            className="mt-6 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </div>
  );
}
