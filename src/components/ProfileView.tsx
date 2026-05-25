import { useState } from 'react';
import { Award, Clock, BookOpen, Flame, Sparkles, LogOut, ChevronRight, CheckCircle2, Trash2, HelpCircle, Check, X } from 'lucide-react';
import { UserStats } from '../types';
import { COURSES } from '../data';

interface ProfileViewProps {
  stats: UserStats;
  toggleBookmark: (courseId: string) => void;
  resetAllProgress: () => void;
  setActiveCourseId: (courseId: string | null) => void;
  setActiveLessonId: (lessonId: string | null) => void;
  setActiveTab: (tab: string) => void;
}

export default function ProfileView({
  stats,
  toggleBookmark,
  resetAllProgress,
  setActiveCourseId,
  setActiveLessonId,
  setActiveTab,
}: ProfileViewProps) {
  
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [resetDoneAlert, setResetDoneAlert] = useState(false);

  const xpLevel = Math.floor(stats.xp / 100) + 1;
  const xpInCurrentLevel = stats.xp % 100;

  // Resolve completed lesson details helper
  const resolvedCompletedLessons = stats.completedLessons.map((lId) => {
    for (const course of COURSES) {
      const lesson = course.lessons.find((l) => l.id === lId);
      if (lesson) {
        return { course, lesson };
      }
    }
    return null;
  }).filter(Boolean);

  // Resolve bookmarked courses
  const bookmarkedCoursesList = COURSES.filter((c) => stats.bookmarkedCourses.includes(c.id));

  const handleLaunchCourse = (courseId: string, lessonId: string) => {
    setActiveCourseId(courseId);
    setActiveLessonId(lessonId);
    setActiveTab('courses'); // Redirect in-place to course player
  };

  const executeReset = () => {
    resetAllProgress();
    setShowConfirmReset(false);
    setResetDoneAlert(true);
    setTimeout(() => {
      setResetDoneAlert(false);
    }, 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in" id="profile-view-container">
      
      {/* Title Header */}
      <div className="border-b border-zinc-800 pb-5">
        <h1 className="font-sans text-2xl font-black tracking-tight text-white md:text-3xl">
          Student Progress Dashboard
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Monitor your cumulative learning milestones, diagnostic skills evaluation, and complete practice notebooks.
        </p>
      </div>

      {/* Core Stats Overview block */}
      <div className="grid gap-6 md:grid-cols-12">
        
        {/* User Card */}
        <div className="md:col-span-5 bg-zinc-90 w-full bg-zinc-900 border border-zinc-c rounded-3xl p-6.5 text-white shadow-lg space-y-6 relative overflow-hidden bento-card">
          <div className="absolute top-0 right-0 h-48 w-48 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 blur-2xl pointer-events-none" />
          
          <div className="flex items-center space-x-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-605 bg-violet-600 font-sans text-2xl font-black text-white shadow-md">
              AL
            </div>
            <div>
              <span className="text-[10px] font-bold text-violet-400 tracking-wider block">ACTIVE STUDENT</span>
              <h2 className="font-sans text-lg font-bold text-white">Aether Learner</h2>
              <p className="text-xs text-zinc-400 mt-0.5">Vetted Sandbox Practitioner</p>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-5 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-zinc-400">Total Experience Points</span>
              <span className="font-mono text-sm font-bold text-white">{stats.xp} XP</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span>Rank Lvl {xpLevel}</span>
                <span className="font-mono text-violet-400">{xpInCurrentLevel}/100 XP</span>
              </div>
              <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                <div 
                  className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${xpInCurrentLevel}%` }}
                />
              </div>
            </div>
          </div>

          {/* Core high-fidelity metric loops */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 text-center">
              <Flame className="mx-auto h-5 w-5 text-amber-500" />
              <div className="font-sans text-xl font-bold mt-2 text-white">{stats.streak} Days</div>
              <p className="text-[10px] text-zinc-500 mt-0.5 uppercase tracking-wider font-semibold">Continuous Streak</p>
            </div>

            <div className="bg-zinc-950 rounded-xl border border-zinc-850 p-4 text-center">
              <Clock className="mx-auto h-5 w-5 text-violet-450 text-violet-405 text-violet-400" />
              <div className="font-sans text-xl font-bold mt-2 text-white">{stats.totalHours} hrs</div>
              <p className="text-[10px] text-zinc-500 mt-0.5 uppercase tracking-wider font-semibold">Practice Time</p>
            </div>
          </div>

        </div>

        {/* Dynamic continuous Skills parameters */}
        <div className="md:col-span-7 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6.5 shadow-sm space-y-5.5 text-white bento-card">
          <div>
            <h3 className="font-sans text-base font-bold text-white">
              Interactive Skill Mapping Index
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Your abilities automatically scale upward in response to run compilation sandbox checkpoints.
            </p>
          </div>

          <div className="space-y-4">
            {stats.skills.map((skill, idx) => {
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-300">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                      {skill.name}
                    </span>
                    <span className="font-mono text-zinc-400">{skill.level}% Professional</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-500 to-violet-600 transition-all duration-300"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Bookmarked/Registered Courses section */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4 text-white bento-card">
          <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
            <h3 className="font-sans text-sm font-bold text-white">Bookmarked Modules Library</h3>
            <span className="font-mono text-xs text-zinc-500 font-bold">({bookmarkedCoursesList.length})</span>
          </div>

          {bookmarkedCoursesList.length > 0 ? (
            <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
              {bookmarkedCoursesList.map((course) => (
                <div 
                  key={course.id}
                  className="group flex gap-3 p-3 rounded-xl border border-zinc-850 bg-zinc-950/30 hover:border-zinc-700 hover:bg-zinc-900/40 transition relative mr-1"
                >
                  <img 
                    src={course.image} 
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-lg object-cover bg-zinc-950 shrink-0 border border-zinc-800"
                  />
                  
                  <div className="flex-1 min-w-0 pr-6">
                    <h4 className="font-sans text-xs font-bold text-white truncate group-hover:text-violet-400">
                      {course.title}
                    </h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5 italic truncate capitalize">Category: {course.category}</p>
                    
                    <button
                      onClick={() => handleLaunchCourse(course.id, course.lessons[0].id)}
                      className="mt-2 text-[10px] font-bold text-violet-400 hover:text-white flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Resume Course Play</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Remove bookmark trash can button */}
                  <button
                    onClick={() => toggleBookmark(course.id)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-rose-450 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <BookOpen className="mx-auto h-8 w-8 text-zinc-650 text-zinc-600" />
              <h4 className="text-xs font-semibold text-zinc-300 mt-2">No Bookmarks Recorded</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">Heart files inside the courses tab to compile lists.</p>
            </div>
          )}
        </div>

        {/* Complete exercise list tracker logs */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4 text-white bento-card">
          <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
            <h3 className="font-sans text-sm font-bold text-white">Your Activity Journal</h3>
            <span className="font-mono text-xs text-zinc-500 font-bold">({resolvedCompletedLessons.length} done)</span>
          </div>

          {resolvedCompletedLessons.length > 0 ? (
            <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
              {resolvedCompletedLessons.map((item, idx) => {
                if (!item) return null;
                const { course, lesson } = item;
                return (
                  <div key={idx} className="flex gap-3 items-center justify-between p-3 rounded-xl border border-zinc-850 bg-zinc-950/20 mr-1">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <h4 className="font-sans text-xs font-bold text-zinc-200 truncate">
                          {lesson.title}
                        </h4>
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-0.5 truncate max-w-xs">{course.title}</p>
                    </div>

                    <span className="font-mono text-[9px] font-bold bg-emerald-950/50 text-emerald-400 border border-emerald-900 px-2 py-0.5 rounded-full shrink-0">
                      +60 XP
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10">
              <CheckCircle2 className="mx-auto h-8 w-8 text-zinc-600" />
              <h4 className="text-xs font-semibold text-zinc-300 mt-2">No Lessons Handled</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5">Execute compile milestones or quizzes to earn XP logs.</p>
            </div>
          )}
        </div>

      </div>

      {/* Account Settings / Reset Trouble panel */}
      <section className="bg-rose-950/20 border border-rose-900/50 rounded-3xl p-6.5 relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-sans text-sm font-bold text-white flex items-center space-x-1.5">
              <span>Troubleshooting & Workspace Diagnostics</span>
            </h4>
            <p className="text-xs text-zinc-400">
              Reset cached sandbox environments, clear local notes, or mock fresh enrolments for checking.
            </p>
          </div>
          <button
            onClick={() => setShowConfirmReset(true)}
            className="self-start sm:self-auto rounded-xl bg-rose-900 border border-rose-800 text-white font-semibold text-xs px-5 py-2.5 hover:bg-rose-600 transition shadow-sm cursor-pointer"
          >
            Purge Cached Progress
          </button>
        </div>

        {/* Beautiful In-App Custom Confirm Popover box */}
        {showConfirmReset && (
          <div className="absolute inset-0 bg-zinc-950/95 rounded-3xl flex items-center justify-center p-6 text-center animate-fade-in z-20 border border-zinc-800">
            <div className="space-y-3.5 max-w-sm">
              <h4 className="text-sm font-bold text-white">Revert Sandbox Parameters?</h4>
              <p className="text-xs text-zinc-400">
                This will delete your XP, scheduled faculty consults, and resets lessons to defaults. Doing this avoids iframe browser alerts.
              </p>
              <div className="flex justify-center gap-3 pt-1">
                <button
                  onClick={() => setShowConfirmReset(false)}
                  className="rounded-lg bg-zinc-800 text-xs px-4 py-2 font-bold text-zinc-300 hover:bg-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={executeReset}
                  className="rounded-lg bg-rose-600 text-xs px-4 py-2 font-bold text-white hover:bg-rose-500 cursor-pointer"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success alert message loop */}
        {resetDoneAlert && (
          <div className="absolute bottom-4 right-4 bg-emerald-950 border border-emerald-800 text-emerald-400 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xl flex items-center gap-2 animate-fade-in z-30">
            <Check className="h-4 w-4" />
            <span>Sandbox cleared. Progress successfully reverted.</span>
          </div>
        )}
      </section>

    </div>
  );
}
