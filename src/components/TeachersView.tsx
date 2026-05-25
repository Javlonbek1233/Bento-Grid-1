import { useState, FormEvent } from 'react';
import { Star, MessageSquare, Users, BookOpen, Calendar, HelpCircle, Check, X, Clock, Video } from 'lucide-react';
import { Teacher, UserStats } from '../types';
import { TEACHERS } from '../data';

interface TeachersViewProps {
  stats: UserStats;
  bookedSessions: Record<string, { date: string; time: string; topic: string }[]>;
  bookTeacherSession: (teacherId: string, appointment: { date: string; time: string; topic: string }) => void;
}

export default function TeachersView({ stats, bookedSessions, bookTeacherSession }: TeachersViewProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  
  // Date and Time selectors for booking consulting sessions
  const [date, setDate] = useState('2026-05-26');
  const [time, setTime] = useState('14:00');
  const [topic, setTopic] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleOpenBookingModal = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setBookingSuccess(false);
    setTopic('');
  };

  const handleCloseBookingModal = () => {
    setSelectedTeacher(null);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher || !topic.trim()) return;

    bookTeacherSession(selectedTeacher.id, {
      date,
      time,
      topic
    });

    setBookingSuccess(true);
    setTimeout(() => {
      handleCloseBookingModal();
    }, 1800);
  };

  // Check if there are any active booking sessions
  const totalBookings = Object.values(bookedSessions).flat();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 animate-fade-in" id="teachers-view-container">
      
      {/* Header and description */}
      <div className="border-b border-zinc-800 pb-5">
        <h1 className="font-sans text-2xl font-black tracking-tight text-white md:text-3xl">
          Industrial Faculty Members
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Interact one-on-one with directors, lead investigators, and elite architects who teach with realistic code compiled environments.
        </p>
      </div>

      {/* Bookings Dashboard timeline summary (Only shown if at least one booking is booked) */}
      {totalBookings.length > 0 && (
        <section className="bg-violet-950/20 border border-violet-900/50 rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-xs font-bold text-violet-300 tracking-wider uppercase">Your Scheduled Consultation Streams</h3>
          </div>
          
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(bookedSessions).flatMap(([teacherId, sessions]) => {
              const teacher = TEACHERS.find(t => t.id === teacherId);
              if (!teacher) return [];
              return sessions.map((s, sIdx) => (
                <div key={`${teacherId}-${sIdx}`} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 shadow-sm space-y-2.5 relative overflow-hidden bento-card">
                  <div className="absolute right-0 top-0 bg-violet-950/80 border-l border-b border-violet-850/60 text-[9px] font-bold text-violet-300 font-mono px-2 py-0.5 rounded-bl-lg uppercase flex items-center space-x-1">
                    <Video className="h-2.5 w-2.5 mr-0.5" />
                    <span>Video Room</span>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <img 
                      src={teacher.avatar} 
                      alt={teacher.name}
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-lg object-cover border border-zinc-800"
                    />
                    <div>
                      <h4 className="font-sans text-xs font-bold text-white mb-0.5">{teacher.name}</h4>
                      <p className="text-[10px] text-zinc-400 leading-none mt-0.5">{teacher.role}</p>
                    </div>
                  </div>

                  <div className="border-t border-zinc-850 pt-2 flex flex-col gap-1 text-[11px] text-zinc-350">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="h-3.5 w-3.5 text-violet-400" />
                      <span className="font-semibold font-mono">{s.date} at {s.time}</span>
                    </div>
                    <p className="text-xs italic text-zinc-550 truncate mt-1">Topic: "{s.topic}"</p>
                  </div>
                </div>
              ));
            })}
          </div>
        </section>
      )}

      {/* Expert Faculty Directory */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" id="teachers-directory-grid">
        {TEACHERS.map((teacher) => {
          const sessions = bookedSessions[teacher.id] || [];
          return (
            <div 
              key={teacher.id}
              className="group flex flex-col bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5 shadow-sm transition-all hover:border-violet-850 bento-card"
            >
              {/* Profile Block */}
              <div className="flex flex-col items-center text-center space-y-3 pb-4 border-b border-zinc-800/80">
                <div className="relative">
                  <img 
                    src={teacher.avatar} 
                    alt={teacher.name} 
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 rounded-2xl object-cover shadow-sm ring-2 ring-zinc-800"
                  />
                  <div className="absolute -bottom-1 right-1 bg-amber-500 text-zinc-950 font-sans text-[10px] font-black px-1.5 py-0.5 rounded-md shadow-sm">
                    ★ {teacher.rating.toFixed(1)}
                  </div>
                </div>

                <div>
                  <h3 className="font-sans text-base font-bold text-white group-hover:text-violet-400 transition-colors">
                    {teacher.name}
                  </h3>
                  <div className="text-xs text-violet-305 font-medium px-2 py-0.5 bg-violet-950/65 border border-violet-900/50 rounded-full inline-block mt-1 text-violet-300">
                    {teacher.role}
                  </div>
                </div>
              </div>

              {/* Bio & Specialties */}
              <div className="flex-1 py-4 space-y-3.5">
                <p className="text-xs text-zinc-400 leading-relaxed text-center italic line-clamp-3">
                  "{teacher.bio}"
                </p>
                
                {/* Specialties chips */}
                <div className="flex flex-wrap justify-center gap-1.5">
                  {teacher.specialties.map((spec, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="rounded-lg bg-zinc-950 border border-zinc-850 px-2 py-0.5 text-[9px] font-semibold text-zinc-405 hover:text-violet-400 hover:bg-violet-950 hover:border-violet-900/35 transition-colors text-zinc-400"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation Scheduling Actions */}
              <button
                onClick={() => handleOpenBookingModal(teacher)}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-zinc-950 text-zinc-300 border border-zinc-800 font-semibold text-xs py-2.5 hover:bg-violet-600 hover:border-violet-600 hover:text-white transition-all shadow-sm cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                <span>Schedule Consulting Hour</span>
              </button>

              {sessions.length > 0 && (
                <div className="mt-2.5 text-center text-[10px] font-bold text-emerald-400">
                  {sessions.length} booking pending verification
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Booking Form Overlay Modal Dialog */}
      {selectedTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-zinc-950 p-6 shadow-2xl border border-zinc-800 animate-fade-in relative text-white">
            
            {/* Close Button */}
            <button
              onClick={handleCloseBookingModal}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950/50 border border-emerald-800 text-emerald-400 shadow-lg shadow-emerald-900/20">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-base font-bold text-white">Virtual Consultation Confirmed!</h3>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  A verification link and video invite have been booked with {selectedTeacher.name}. Check your profile page logs.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-violet-400">
                    ONE-ON-ONE STRATEGY HOUR
                  </span>
                  <h3 className="font-sans text-lg font-bold text-white">
                    Book with {selectedTeacher.name}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Verify architectural pathways, inspect code configurations, or review Figma tension details.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase">Consult Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-900/30"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase">Start Time</label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-2 px-3 text-xs text-white outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-900/30"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase">Agenda Topic / Core Dilemma</label>
                  <textarea
                    placeholder="E.g. Help diagnosing automatic memoization leaks in React Compiler, or auditing Figma layout constraints..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    required
                    className="w-full h-24 p-3 rounded-xl border border-zinc-800 bg-zinc-900 text-xs text-white placeholder-zinc-550 outline-none focus:border-violet-500"
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleCloseBookingModal}
                    className="flex-1 rounded-xl bg-zinc-900 font-semibold text-xs text-zinc-400 py-3 hover:bg-zinc-850 hover:text-white transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-violet-600 font-semibold text-xs text-white py-3 hover:bg-violet-500 transition shadow-sm cursor-pointer"
                  >
                    Book Consultation Hour
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
