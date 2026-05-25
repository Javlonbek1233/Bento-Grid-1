import { useState, useEffect, useRef } from 'react';
import { Play, Pause, ChevronLeft, Volume2, RotateCcw, CheckCircle, FileText, Code, CheckCircle2, Circle, AlertCircle, Sparkles, BookOpen, Send, Check } from 'lucide-react';
import { Course, Lesson, QuizQuestion, UserStats } from '../types';

interface CoursePlayerProps {
  course: Course;
  activeLessonId: string | null;
  setActiveLessonId: (id: string | null) => void;
  onClose: () => void;
  stats: UserStats;
  completeLesson: (lessonId: string, gainXp: number) => void;
  userNotes: Record<string, string>;
  saveNote: (lessonId: string, text: string) => void;
}

export default function CoursePlayer({
  course,
  activeLessonId,
  setActiveLessonId,
  onClose,
  stats,
  completeLesson,
  userNotes,
  saveNote,
}: CoursePlayerProps) {
  
  // Find current active lesson
  const activeLesson = course.lessons.find(l => l.id === activeLessonId) || course.lessons[0];
  
  // Video player controls
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [captionEnabled, setCaptionEnabled] = useState(true);
  const [volume, setVolume] = useState(80);
  const [videoTime, setVideoTime] = useState(0);
  const [videoCompleted, setVideoCompleted] = useState(false);
  const [videoPlayTriggered, setVideoPlayTriggered] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Coding sandbox state
  const [codeValue, setCodeValue] = useState('');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [compiling, setCompiling] = useState(false);
  const [codeVerified, setCodeVerified] = useState(false);

  // Note taking state
  const [noteText, setNoteText] = useState('');

  // Sync coding sandbox template when lesson shifts
  useEffect(() => {
    if (activeLesson && activeLesson.type === 'coding') {
      setCodeValue(activeLesson.codeTemplate || '');
      setConsoleLogs(['// Sandbox initialized.', '// Click "Run Compilation" to verify syntax.']);
      setCodeVerified(false);
    }
    // Sync note content
    setNoteText(userNotes[activeLesson?.id] || '');
    // Reset video states
    setIsPlaying(false);
    setVideoTime(0);
    setVideoCompleted(false);
    setVideoPlayTriggered(false);
    // Reset Quiz state
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    setQuizScore(null);
  }, [activeLessonId, activeLesson]);

  // Video simulated timeline runner
  useEffect(() => {
    let timer: any;
    if (isPlaying && activeLesson.type === 'video') {
      timer = setInterval(() => {
        setVideoTime(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            setVideoCompleted(true);
            completeLesson(activeLesson.id, 50);
            return 100;
          }
          return prev + 1.2 * playbackSpeed;
        });
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, activeLessonId]);

  // Handle Note Save Change
  const handleNoteChange = (text: string) => {
    setNoteText(text);
    saveNote(activeLesson.id, text);
  };

  // Run Compilation Sandbox Test
  const handleRunCode = () => {
    setCompiling(true);
    setConsoleLogs(prev => [...prev, '> Starting virtual compilation pipeline...']);
    
    setTimeout(() => {
      setCompiling(false);
      // Run static check to simulate code evaluation
      const hasPromise = codeValue.includes('Promise') || codeValue.includes('setTimeout');
      const hasResponse = codeValue.includes('Form processed successfully') || codeValue.includes('Form processed');
      const hasAsync = codeValue.includes('async');

      if (hasPromise && hasResponse && hasAsync) {
        setConsoleLogs([
          '> Complier: tsx version 4.21.0 successfully compiled inline typescript.',
          '> Test Suite: Unit Tests Passed [2/2]',
          '  ✓ Async API response simulation is validated',
          '  ✓ Success string matches output standard',
          '',
          'Result: SUCCESS. You can now claim your practice XP!'
        ]);
        setCodeVerified(true);
      } else {
        setConsoleLogs([
          '> Error: Validation constraints failed.',
          '  ✗ Missing: async parameter declaration or Promise/setTimeout resolution.',
          '  ✗ Missing: expected output success string',
          '',
          '> Advice: Check the solver notes. You must make your handle async, simulate a 1000ms pause, and resolve with the dynamic success message template.'
        ]);
        setCodeVerified(false);
      }
    }, 900);
  };

  const handleClaimCodingXp = () => {
    completeLesson(activeLesson.id, 60);
    setConsoleLogs(prev => [...prev, '✓ Lesson checked. +60 XP directly added to your profile!']);
  };

  const handleQuizSubmit = () => {
    if (!activeLesson.quizQuestions) return;
    let score = 0;
    activeLesson.quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswerIndex) {
        score++;
      }
    });

    setSubmittedQuiz(true);
    setQuizScore(score);

    if (score === activeLesson.quizQuestions.length) {
      completeLesson(activeLesson.id, 50);
    }
  };

  const isCompleted = stats.completedLessons.includes(activeLesson.id);

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] lg:h-[calc(100vh-64px)] overflow-hidden bg-gray-950 text-gray-100" id="player-view-container">
      
      {/* Dynamic Player Sub-Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-3 sm:px-6">
        <button
          onClick={onClose}
          className="flex items-center space-x-1 py-1.5 px-3 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all font-semibold"
          id="btn-close-player"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Library</span>
        </button>

        <div className="text-center">
          <span className="font-sans text-[11px] font-bold text-indigo-400 uppercase tracking-wider block">
            {course.title}
          </span>
          <span className="font-sans text-xs font-semibold text-zinc-400 block max-w-sm sm:max-w-md md:max-w-xl truncate">
            Currently playing: {activeLesson.title}
          </span>
        </div>

        {/* Checked Total Metrics info */}
        <div className="flex items-center space-x-2">
          {isCompleted ? (
            <span className="inline-flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-2.5 py-1 rounded-full font-bold">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>Verified Complete</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1.5 bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs px-2.5 py-1 rounded-full font-semibold">
              <Circle className="h-3 w-3" />
              <span>In Practice</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        
        {/* Navigation Panel (Collapsible/Sequence list) */}
        <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-zinc-800 bg-zinc-900/40 overflow-y-auto flex flex-col max-h-52 md:max-h-full">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/70">
            <h3 className="text-xs font-bold text-zinc-400 tracking-wider uppercase">Course Modules Sequence</h3>
          </div>
          <div className="divide-y divide-zinc-800/60">
            {course.lessons.map((lesson, index) => {
              const active = lesson.id === activeLessonId;
              const lessonComplete = stats.completedLessons.includes(lesson.id);
              
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left p-4 flex items-start space-x-3.5 transition-all focus:outline-none ${
                    active 
                      ? 'bg-indigo-600/15 border-l-4 border-indigo-500' 
                      : 'hover:bg-zinc-800/40 border-l-4 border-transparent'
                  }`}
                >
                  <div className="mt-0.5">
                    {lessonComplete ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <span className="font-mono text-[10px] font-bold text-zinc-500 inline-block w-4 text-center">
                        {index + 1}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className={`text-xs font-semibold block line-clamp-2 ${active ? 'text-white font-bold' : 'text-zinc-300'}`}>
                      {lesson.title}
                    </span>
                    <div className="flex items-center space-x-2 text-[10px] text-zinc-500 mt-1 capitalize font-mono">
                      <span>{lesson.type}</span>
                      <span>•</span>
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Central Workspace area */}
        <div className="flex-1 flex flex-col bg-zinc-950 overflow-y-auto">
          
          <div className="p-6 space-y-6 max-w-4xl mx-auto w-full">
            
            {/* 1. RENDER VIDEO PLAYER LESSON */}
            {activeLesson.type === 'video' && (
              <div className="space-y-6" id="video-workspace">
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 aspect-video shadow-2xl flex flex-col justify-between">
                  {/* Subtle video static placeholder backdrop */}
                  <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center opacity-30">
                    <BookOpen className="h-28 w-28 text-indigo-500/20" />
                  </div>

                  {/* Caption line simulation */}
                  {isPlaying && captionEnabled && (
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-black/80 px-4 py-1.5 rounded-lg border border-white/5 text-xs text-indigo-200 text-center font-semibold leading-relaxed max-w-sm sm:max-w-md z-15">
                      "In this lecture, we explore automatic memoization systems inside React 19's virtual compile stack."
                    </div>
                  )}

                  {/* Large dynamic play/pause indicator */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
                      <button
                        onClick={() => { setIsPlaying(true); setVideoPlayTriggered(true); }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-950/40 hover:bg-indigo-500 hover:scale-105 transition-all"
                      >
                        <Play className="h-7 w-7 fill-current translate-x-0.5" />
                      </button>
                    </div>
                  )}

                  {/* Video Top Details */}
                  <div className="relative p-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
                    <span className="font-mono text-[10px] font-bold text-zinc-300 tracking-wider">
                      STREAMING: INTRO_TO_STABLE_MEMOIZATION.MP4
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                        1080p
                      </span>
                    </div>
                  </div>

                  {/* Video Controls footer bar */}
                  <div className="relative p-4 bg-gradient-to-t from-black/80 to-transparent space-y-3 z-15">
                    {/* Progress Slider */}
                    <div className="h-1.5 w-full rounded-full bg-zinc-700/60 overflow-hidden cursor-pointer">
                      <div 
                        className="h-full bg-indigo-500 transition-all duration-300"
                        style={{ width: `${videoTime}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="hover:text-white"
                        >
                          {isPlaying ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5" />}
                        </button>
                        
                        <button
                          onClick={() => setVideoTime(0)}
                          className="hover:text-white"
                          title="Restart Video"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </button>

                        <div className="flex items-center space-x-2">
                          <Volume2 className="h-4 w-4 text-zinc-400" />
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={volume}
                            onChange={(e) => setVolume(+e.target.value)}
                            className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 font-mono">
                        {/* Caption toggle */}
                        <button
                          onClick={() => setCaptionEnabled(!captionEnabled)}
                          className={`px-1.5 py-0.5 text-[9px] font-bold rounded border ${
                            captionEnabled ? 'border-indigo-400 text-indigo-400' : 'border-zinc-700 text-zinc-500'
                          }`}
                        >
                          CC
                        </button>

                        {/* Speech speed */}
                        <button
                          onClick={() => setPlaybackSpeed(prev => prev === 2 ? 1 : prev + 0.5)}
                          className="text-[11px] font-bold hover:text-white"
                        >
                          {playbackSpeed}x
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Markdown content area */}
                <div className="prose prose-sm prose-invert bg-zinc-900/40 p-5.5 rounded-2xl border border-zinc-900">
                  <h3 className="text-sm font-bold text-zinc-100 mb-2">Technical Summary & Guidelines</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed space-y-3">
                    {activeLesson.content}
                  </p>
                </div>
              </div>
            )}

            {/* 2. RENDER INTERACTIVE QUIZ LESSON */}
            {activeLesson.type === 'quiz' && activeLesson.quizQuestions && (
              <div className="space-y-6" id="quiz-workspace">
                <div className="bg-zinc-900/50 rounded-2xl border border-zinc-900 p-6 space-y-6">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center space-x-2">
                      <Sparkles className="h-4 w-4 text-amber-400" />
                      <span>Multiple-Choice Conceptual Assessment</span>
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">Answer all questions to claim dynamic course progress.</p>
                  </div>

                  <div className="space-y-6 divide-y divide-zinc-800/60">
                    {activeLesson.quizQuestions.map((q, qIndex) => (
                      <div key={q.id} className="space-y-3.5 pt-5 first:pt-0">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-indigo-400 uppercase">
                          Question {qIndex + 1}
                        </span>
                        <h3 className="text-sm font-semibold text-zinc-100">
                          {q.question}
                        </h3>

                        <div className="grid gap-2 text-xs">
                          {q.options.map((opt, optIndex) => {
                            const isSelected = selectedAnswers[q.id] === optIndex;
                            const isCorrect = q.correctAnswerIndex === optIndex;
                            const revealWrong = submittedQuiz && isSelected && !isCorrect;
                            const revealCorrect = submittedQuiz && isCorrect;

                            return (
                              <button
                                key={optIndex}
                                disabled={submittedQuiz}
                                onClick={() => {
                                  setSelectedAnswers(prev => ({
                                    ...prev,
                                    [q.id]: optIndex
                                  }));
                                }}
                                className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                                  revealCorrect
                                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                                    : revealWrong
                                    ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                                    : isSelected
                                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-200'
                                    : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700 text-zinc-300'
                                }`}
                              >
                                <span>{opt}</span>
                                {revealCorrect && <Check className="h-4 w-4 text-emerald-400 shrink-0 ml-2" />}
                                {revealWrong && <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 ml-2" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submission and results banner */}
                  <div className="border-t border-zinc-800 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {submittedQuiz ? (
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${quizScore === activeLesson.quizQuestions.length ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">
                            Answer Score: {quizScore} / {activeLesson.quizQuestions.length} Checked
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5">
                            {quizScore === activeLesson.quizQuestions.length 
                              ? 'Congratulations! Complete accuracy achieved (+50 XP).'
                              : 'Replay the modules list to review key instructions.'}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-500">Pick an option for each question to continue.</span>
                    )}

                    <div className="flex gap-2">
                      {submittedQuiz && (
                        <button
                          onClick={() => {
                            setSelectedAnswers({});
                            setSubmittedQuiz(false);
                            setQuizScore(null);
                          }}
                          className="rounded-xl bg-zinc-800 border border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-700 transition"
                        >
                          Reset Quiz
                        </button>
                      )}
                      
                      <button
                        onClick={handleQuizSubmit}
                        disabled={submittedQuiz || Object.keys(selectedAnswers).length < activeLesson.quizQuestions.length}
                        className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5  py-2 text-xs font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed transition"
                      >
                        Submit Answers
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. RENDER CODING SANDBOX LESSON */}
            {activeLesson.type === 'coding' && (
              <div className="space-y-6" id="coding-workspace">
                <div className="grid gap-6 lg:grid-cols-12">
                  
                  {/* Left Side: Requirements & Instructions */}
                  <div className="lg:col-span-5 bg-zinc-900/30 border border-zinc-900 p-5 rounded-2xl space-y-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Code className="h-4.5 w-4.5 text-indigo-400" />
                      <span className="font-sans font-bold text-zinc-200">Sandbox Goals</span>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Implement a reactive handler method that resolves with simulated JSON parameters. Work inside modern Typescript strict environments.
                    </p>

                    <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80 space-y-2">
                      <span className="text-[10px] font-bold text-indigo-300 block">EXPECTATIONS RULES:</span>
                      <ul className="text-[10px] text-zinc-400 space-y-1.5 list-disc pl-3">
                        <li>Inject <code className="text-indigo-200 font-mono">async</code> parameter on action runner.</li>
                        <li>Include a <code className="text-indigo-200 font-mono">Promise</code> or <code className="text-indigo-200 font-mono">setTimeout</code> with 1000ms pause configuration.</li>
                        <li>Set string outcome: <code className="text-indigo-200 font-mono">"Form processed successfully: " + username.</code></li>
                      </ul>
                    </div>

                    {/* Quick solver advice */}
                    <button
                      onClick={() => setCodeValue(activeLesson.codeSol || '')}
                      className="w-full text-center text-[10px] font-bold text-zinc-500 hover:text-indigo-400 transition"
                    >
                      Fill expected code values (Cheat Solver)
                    </button>
                  </div>

                  {/* Right Side: IDE Editor Textarea & Virtual Console */}
                  <div className="lg:col-span-7 flex flex-col space-y-4">
                    
                    {/* IDE Box */}
                    <div className="rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900 flex flex-col">
                      <div className="bg-zinc-950 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
                        <span className="font-mono text-[10px] text-zinc-500 uppercase">main.ts - Editor</span>
                        <span className="font-mono text-[10px] text-indigo-400">TypeScript</span>
                      </div>
                      
                      <textarea
                        value={codeValue}
                        onChange={(e) => setCodeValue(e.target.value)}
                        className="w-full h-64 p-4 font-mono text-[11px] text-indigo-300 bg-[#0d0d12] border-0 outline-none resize-none leading-relaxed"
                        style={{ tabSize: 2 }}
                      />
                      
                      {/* Interaction footer buttons */}
                      <div className="bg-zinc-950 px-4 py-2 border-t border-zinc-800 flex justify-end gap-2">
                        <button
                          onClick={handleRunCode}
                          disabled={compiling}
                          className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs transition disabled:opacity-50"
                        >
                          {compiling ? 'Compiling...' : 'Run Compilation'}
                        </button>

                        <button
                          onClick={handleClaimCodingXp}
                          disabled={!codeVerified || isCompleted}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition disabled:opacity-40"
                        >
                          {isCompleted ? 'XP Verified' : 'Submit & Claim +60 XP'}
                        </button>
                      </div>
                    </div>

                    {/* Virtual Console logger */}
                    <div className="rounded-2xl border border-zinc-800 bg-neutral-950 p-4 font-mono text-[10.5px]">
                      <span className="text-[9px] font-bold text-zinc-500 block mb-2 uppercase">Compiler Output Terminals</span>
                      <div className="space-y-1 h-28 overflow-y-auto text-zinc-300">
                        {consoleLogs.map((log, idx) => (
                          <div 
                            key={idx} 
                            className={
                              log.startsWith('✓') || log.includes('SUCCESS')
                                ? 'text-emerald-400' 
                                : log.startsWith('✗') || log.startsWith('Error')
                                ? 'text-rose-400'
                                : log.startsWith('>')
                                ? 'text-zinc-400'
                                : 'text-zinc-500'
                            }
                          >
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )}

            {/* Persistence lesson note-taking panel */}
            <div className="bg-zinc-900/20 border border-zinc-900 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-zinc-300 tracking-wider uppercase flex items-center space-x-1.5">
                  <FileText className="h-4 w-4 text-zinc-400" />
                  <span>Student Journal and Snippets Notes</span>
                </h3>
                <span className="text-[10px] font-mono text-zinc-500">Auto-saved to localStorage</span>
              </div>
              
              <textarea
                value={noteText}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Draft code snippets, note takeaways, or list questions for teacher consult calls..."
                className="w-full h-24 p-3 rounded-xl border border-zinc-800/80 bg-zinc-950 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-indigo-500"
              />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
