import { BookOpen, GraduationCap, Users, Zap, Compass, ChevronRight, Award, Flame, Play, Clock } from 'lucide-react';
import { Course, UserStats } from '../types';
import { COURSES } from '../data';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
  stats: UserStats;
  setActiveCourseId: (courseId: string | null) => void;
  setActiveLessonId: (lessonId: string | null) => void;
}

export default function HomeView({
  setActiveTab,
  setSelectedCategory,
  stats,
  setActiveCourseId,
  setActiveLessonId,
}: HomeViewProps) {
  
  // Find recommended action: first incomplete lesson of course 1 or 2
  const getNextLessonToResume = () => {
    for (const course of COURSES) {
      for (const lesson of course.lessons) {
        if (!stats.completedLessons.includes(lesson.id)) {
          return { course, lesson };
        }
      }
    }
    return null;
  };

  const recommendation = getNextLessonToResume();

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setActiveTab('courses');
  };

  const handleStartCourse = (courseId: string, lessonId: string) => {
    setActiveCourseId(courseId);
    setActiveLessonId(lessonId);
    setActiveTab('courses'); // Since player opens inside CoursesView
  };

  // Static stats
  const aggregateStats = [
    { label: 'Active Learners', value: '48k+', icon: Users, color: 'text-blue-500 bg-blue-50' },
    { label: 'Specialized Courses', value: '45+', icon: BookOpen, color: 'text-indigo-500 bg-indigo-50' },
    { label: 'Expert Instructors', value: '18', icon: GraduationCap, color: 'text-purple-500 bg-purple-50' },
    { label: 'Total XP Awarded', value: '2.4M', icon: Award, color: 'text-amber-500 bg-amber-50' },
  ];

  return (
    <div className="space-y-12 py-8 animate-fade-in" id="home-view-container">
      
      {/* Dynamic Welcoming Dashboard (Top Target) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950/45 p-6 text-white shadow-2xl sm:px-12 md:py-12 bento-card">
          {/* Subtle ambient blur bubbles */}
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
          
          <div className="relative grid gap-8 md:grid-cols-12 md:items-center">
            {/* Greetings & Call to action */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 rounded-full bg-violet-950/50 border border-violet-800/45 px-3 py-1 text-xs font-semibold text-violet-300">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>{stats.streak} DAY LEARNING STREAK ACTIVE</span>
              </div>
              <h1 className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight text-white">
                Master Premium Skills with <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">Actionable Sandboxes</span>
              </h1>
              <p className="max-w-xl text-sm sm:text-base text-zinc-400">
                Skip passive tutorial loops. Work alongside industrial engineers with real compilation tests, interactive timelines, and private project consulting lessons.
              </p>
              
              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => { setSelectedCategory('all'); setActiveTab('courses'); }}
                  className="rounded-xl bg-violet-600 px-5.5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/20 transition-all hover:bg-violet-500 hover:-translate-y-0.5 active:translate-y-px cursor-pointer"
                >
                  Explore All Modules
                </button>
                <button
                  onClick={() => setActiveTab('pricing')}
                  className="rounded-xl bg-zinc-900 border border-zinc-800 px-5.5 py-3 text-sm font-semibold text-zinc-200 transition-all hover:bg-zinc-850 hover:text-white cursor-pointer"
                >
                  View Membership Plans
                </button>
              </div>
            </div>

            {/* Quick Continue/Recommendation Block */}
            <div className="md:col-span-5 bg-zinc-900/40 rounded-2xl border border-zinc-800/80 p-5.5 shadow-inner backdrop-blur-sm">
              <span className="font-mono text-[10px] font-bold tracking-wider text-violet-400 uppercase block mb-2.5">
                RECOMMENDED RESUME TARGET
              </span>
              {recommendation ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-sans text-base font-bold text-white line-clamp-1">
                      {recommendation.lesson.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                      Course: {recommendation.course.title}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
                    <div className="flex items-center space-x-1.5">
                      <Clock className="h-3.5 w-3.5 text-violet-400" />
                      <span>Est: {recommendation.lesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 capitalize">
                      <Zap className="h-3.5 w-3.5 text-amber-500" />
                      <span>{recommendation.lesson.type} Assessment</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleStartCourse(recommendation.course.id, recommendation.lesson.id)}
                    className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-xs font-semibold text-white shadow-md hover:from-violet-500 hover:to-indigo-500 transition-all cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current text-white" />
                    <span>Resume Practice (+50 XP)</span>
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <Award className="mx-auto h-10 w-10 text-amber-400 animate-bounce" />
                  <h4 className="font-sans text-sm font-bold text-white mt-3">You Completed All Available Core Practice!</h4>
                  <p className="text-xs text-zinc-500 mt-1">Review your skills or consult with teachers.</p>
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="mt-4 inline-flex items-center space-x-1.5 rounded-lg bg-zinc-800 border border-zinc-750 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white cursor-pointer"
                  >
                    Visit Profile Tracker
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Aggregate Statistics Row */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" id="home-stats-grid">
          {aggregateStats.map((stat, idx) => {
            const Icon = stat.icon;
            // Map original colors to custom bento dark theme
            let themeColor = "text-violet-400 bg-violet-950/30 border border-violet-900/40";
            if (stat.label.includes("Learners")) {
              themeColor = "text-blue-400 bg-blue-950/30 border border-blue-900/40";
            } else if (stat.label.includes("Instructors")) {
              themeColor = "text-fuchsia-400 bg-fuchsia-950/30 border border-fuchsia-900/40";
            } else if (stat.label.includes("XP")) {
              themeColor = "text-amber-400 bg-amber-950/30 border border-amber-900/40";
            }
            return (
              <div 
                key={idx} 
                className="flex items-center space-x-4 rounded-2xl border border-zinc-850 bg-zinc-900/45 p-5 shadow-lg bento-card"
              >
                <div className={`p-3 rounded-xl ${themeColor}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-sans text-2xl font-bold text-white leading-tight">{stat.value}</div>
                  <div className="text-xs text-zinc-400">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Browse Academic Fields Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex items-end justify-between border-b border-zinc-800 pb-3">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
              Browse Specialization Fields
            </h2>
            <p className="text-sm text-zinc-400 mt-0.5">Vetted curricula designed with production sandboxes</p>
          </div>
          <button 
            onClick={() => handleCategoryClick('all')}
            className="group flex items-center space-x-1 text-xs font-bold text-violet-400 transition-colors hover:text-violet-350 cursor-pointer"
          >
            <span>See entire library</span>
            <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              id: 'development',
              title: 'UI & Systems Dev',
              desc: 'React 19, Server Actions, Next.js, and multi-threaded Web Workers architectures.',
              count: '15 modules',
              color: 'from-blue-500 to-indigo-600',
              icon: Zap,
            },
            {
              id: 'design',
              title: 'Interaction Design',
              desc: 'Figma layouts, micro-interactions, responsive sizing rules, and cognitive load.',
              count: '8 modules',
              color: 'from-pink-500 to-rose-600',
              icon: Compass,
            },
            {
              id: 'business',
              title: 'Growth & Business',
              desc: 'Corporate strategy, demographic segmentation, conversion mechanics, and SEO pipelines.',
              count: '12 modules',
              color: 'from-amber-500 to-orange-600',
              icon: Award,
            },
            {
              id: 'marketing',
              title: 'Comprehensive Brand',
              desc: 'Copywriting strategies, content execution cycles, automated user activation pathways.',
              count: '10 modules',
              color: 'from-emerald-500 to-teal-600',
              icon: Users,
            },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5.5 shadow-sm transition-all hover:border-violet-800 hover:-translate-y-1 bento-card"
              >
                {/* Colored Accent pill */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r transition-all group-hover:h-1.5" style={{ backgroundImage: `linear-gradient(to right, var(--color-${cat.id}-500, #4f46e5), var(--color-${cat.id}-600, #7c3aed))` }} />
                
                <div className="flex items-center justify-between mb-3.5">
                  <div className="rounded-xl bg-zinc-950 p-2.5 text-zinc-300 group-hover:bg-violet-950/50 group-hover:text-violet-400 transition-colors border border-zinc-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-zinc-500 group-hover:text-violet-400 transition-colors">
                    {cat.count}
                  </span>
                </div>
                
                <h3 className="font-sans text-base font-bold text-white group-hover:text-violet-400 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 lines-clamp-3 leading-relaxed">
                  {cat.desc}
                </p>
                <div className="mt-4 flex items-center space-x-1 text-xs font-semibold text-zinc-500 group-hover:text-violet-400 transition-colors">
                  <span>Enter Track</span>
                  <ChevronRight className="h-3 w-3" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Courses Selection */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 flex flex-col">
        <div>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-white">
            Featured Modules Today
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5">Highly requested exercises with complete walkthrough interactive files</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.slice(0, 3).map((course) => {
            return (
              <div 
                key={course.id}
                onClick={() => {
                  setSelectedCategory('all');
                  setActiveCourseId(course.id);
                  setActiveLessonId(course.lessons[0].id);
                  setActiveTab('courses');
                }}
                className="group flex flex-col cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 shadow-sm transition-all hover:border-violet-800 bento-card"
              >
                {/* Course Banner */}
                <div className="relative h-44 overflow-hidden bg-zinc-950">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-full bg-zinc-950/90 border border-zinc-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-400 backdrop-blur-sm shadow-sm">
                    {course.level}
                  </div>
                </div>

                {/* Course Details Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <span className="text-violet-400">{course.category}</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>

                  <h3 className="font-sans text-base font-bold text-white mt-2 line-clamp-1 group-hover:text-violet-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed flex-1">
                    {course.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3.5">
                    <div className="flex items-center space-x-2">
                      <div className="text-xs font-bold text-zinc-200">★ {course.rating.toFixed(1)}</div>
                      <div className="font-mono text-[10px] text-zinc-500">({course.studentsCount.toLocaleString()} built)</div>
                    </div>
                    
                    <span className="flex items-center space-x-1 text-xs font-semibold text-violet-400 transition-colors">
                      <span>Begin Lesson</span>
                      <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pro Guided Concept Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-zinc-900/40 border border-zinc-c rounded-2xl border border-zinc-800/80 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-sans text-lg font-bold text-white">
              Need Tailored Technical Architecture Reviews?
            </h3>
            <p className="text-sm text-zinc-400">
              Unlock the Teachers dashboard to review high-level diagrams, debug memory configurations, or set up mock user validation sessions with experts.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('teachers')}
            className="self-start md:self-auto inline-flex items-center space-x-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-violet-500 cursor-pointer"
          >
            <span>Book Vetted Consultations</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

    </div>
  );
}
