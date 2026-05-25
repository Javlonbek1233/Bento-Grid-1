import { useState, useEffect } from 'react';
import { UserStats, Course, Lesson } from './types';

const INITIAL_STATS: UserStats = {
  xp: 120,
  streak: 3,
  totalHours: 4.5,
  completedLessons: ['c1-l1'], // pre-complete lesson 1 of course 1 so they see progress immediately!
  bookmarkedCourses: ['c2'],
  skills: [
    { name: 'React UI', level: 45 },
    { name: 'Next.js Routing', level: 30 },
    { name: 'UX Heuristics', level: 60 },
    { name: 'RAG Pipeline Design', level: 10 }
  ]
};

export function useAppState() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  
  // User Stats loaded from LocalStorage
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('aether_user_stats_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_STATS;
      }
    }
    return INITIAL_STATS;
  });

  // Track active course in course player
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Notes written per lesson
  const [userNotes, setUserNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('aether_user_notes_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Booked sessions with teachers
  const [bookedSessions, setBookedSessions] = useState<Record<string, { date: string; time: string; topic: string }[]>>(() => {
    const saved = localStorage.getItem('aether_user_sessions_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return {};
      }
    }
    return {};
  });

  // Subscription state
  const [subscription, setSubscription] = useState<string>(() => {
    return localStorage.getItem('aether_user_sub_v1') || 'Starter';
  });

  // Keep stats synced to LocalStorage
  useEffect(() => {
    localStorage.setItem('aether_user_stats_v1', JSON.stringify(stats));
  }, [stats]);

  // Keep notes synced
  useEffect(() => {
    localStorage.setItem('aether_user_notes_v1', JSON.stringify(userNotes));
  }, [userNotes]);

  // Keep booked sessions synced
  useEffect(() => {
    localStorage.setItem('aether_user_sessions_v1', JSON.stringify(bookedSessions));
  }, [bookedSessions]);

  // Keep subscription synced
  useEffect(() => {
    localStorage.setItem('aether_user_sub_v1', subscription);
  }, [subscription]);

  // Actions
  const toggleBookmark = (courseId: string) => {
    setStats(prev => {
      const alreadyBookmarked = prev.bookmarkedCourses.includes(courseId);
      const updated = alreadyBookmarked
        ? prev.bookmarkedCourses.filter(id => id !== courseId)
        : [...prev.bookmarkedCourses, courseId];
      return {
        ...prev,
        bookmarkedCourses: updated
      };
    });
  };

  const completeLesson = (lessonId: string, gainXp = 50) => {
    setStats(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const updatedCompleted = [...prev.completedLessons, lessonId];
      const nextXp = prev.xp + gainXp;
      
      // Upgrade certain skills just for fun!
      const updatedSkills = prev.skills.map(s => {
        if (lessonId.startsWith('c1') && s.name.includes('React')) {
          return { ...s, level: Math.min(100, s.level + 15) };
        }
        if (lessonId.startsWith('c2') && s.name.includes('UX')) {
          return { ...s, level: Math.min(100, s.level + 20) };
        }
        if (lessonId.startsWith('c3') && s.name.includes('RAG')) {
          return { ...s, level: Math.min(100, s.level + 25) };
        }
        return s;
      });

      return {
        ...prev,
        completedLessons: updatedCompleted,
        xp: nextXp,
        totalHours: +(prev.totalHours + 0.3).toFixed(1),
        skills: updatedSkills
      };
    });
  };

  const saveNote = (lessonId: string, text: string) => {
    setUserNotes(prev => ({
      ...prev,
      [lessonId]: text
    }));
  };

  const bookTeacherSession = (teacherId: string, appointment: { date: string; time: string; topic: string }) => {
    setBookedSessions(prev => {
      const existing = prev[teacherId] || [];
      return {
        ...prev,
        [teacherId]: [...existing, appointment]
      };
    });
  };

  const purchaseSubscription = (planName: string) => {
    setSubscription(planName);
  };

  const resetAllProgress = () => {
    setStats(INITIAL_STATS);
    setUserNotes({});
    setBookedSessions({});
    setSubscription('Starter');
  };

  return {
    activeTab,
    setActiveTab,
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
    bookedSessions,
    bookTeacherSession,
    subscription,
    purchaseSubscription,
    resetAllProgress,
    activeCourseId,
    setActiveCourseId,
    activeLessonId,
    setActiveLessonId
  };
}
