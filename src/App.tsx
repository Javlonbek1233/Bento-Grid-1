/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAppState } from './useAppState';
import Header from './components/Header';
import HomeView from './components/HomeView';
import CoursesView from './components/CoursesView';
import TeachersView from './components/TeachersView';
import PricingView from './components/PricingView';
import ProfileView from './components/ProfileView';

export default function App() {
  const {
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
  } = useAppState();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            setActiveTab={setActiveTab}
            setSelectedCategory={setSelectedCategory}
            stats={stats}
            setActiveCourseId={setActiveCourseId}
            setActiveLessonId={setActiveLessonId}
          />
        );
      case 'courses':
        return (
          <CoursesView
            activeCourseId={activeCourseId}
            setActiveCourseId={setActiveCourseId}
            activeLessonId={activeLessonId}
            setActiveLessonId={setActiveLessonId}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedLevel={selectedLevel}
            setSelectedLevel={setSelectedLevel}
            stats={stats}
            toggleBookmark={toggleBookmark}
            completeLesson={completeLesson}
            userNotes={userNotes}
            saveNote={saveNote}
          />
        );
      case 'teachers':
        return (
          <TeachersView
            stats={stats}
            bookedSessions={bookedSessions}
            bookTeacherSession={bookTeacherSession}
          />
        );
      case 'pricing':
        return (
          <PricingView
            subscription={subscription}
            purchaseSubscription={purchaseSubscription}
          />
        );
      case 'profile':
        return (
          <ProfileView
            stats={stats}
            toggleBookmark={toggleBookmark}
            resetAllProgress={resetAllProgress}
            setActiveCourseId={setActiveCourseId}
            setActiveLessonId={setActiveLessonId}
            setActiveTab={setActiveTab}
          />
        );
      default:
        return (
          <HomeView
            setActiveTab={setActiveTab}
            setSelectedCategory={setSelectedCategory}
            stats={stats}
            setActiveCourseId={setActiveCourseId}
            setActiveLessonId={setActiveLessonId}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col text-zinc-100 antialiased selection:bg-violet-900 selection:text-violet-100">
      
      {/* Top sticky transparent header component */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stats={stats}
        subscription={subscription}
      />

      {/* Main interactive window */}
      <main className="flex-1 w-full flex flex-col bg-gradient-to-b from-zinc-950 via-black to-zinc-950">
        {renderActiveView()}
      </main>

      {/* Premium minimal footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-zinc-300">Aether Academy</span>
            <span>•</span>
            <span>Vetted Cognitive Interactive Space © 2026</span>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => setActiveTab('pricing')} className="underline decoration-zinc-805 hover:text-white transition cursor-pointer">Membership Terms</button>
            <span>•</span>
            <button onClick={() => setActiveTab('teachers')} className="underline decoration-zinc-805 hover:text-white transition cursor-pointer">Expert Consultation Code</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
