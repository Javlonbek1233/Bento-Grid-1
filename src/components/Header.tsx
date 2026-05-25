import { BookOpen, Award, Users, CreditCard, User, Sparkles, BookMarked, Brain } from 'lucide-react';
import { UserStats } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: UserStats;
  subscription: string;
}

export default function Header({ activeTab, setActiveTab, stats, subscription }: HeaderProps) {
  const xpLevel = Math.floor(stats.xp / 100) + 1;
  const xpInCurrentLevel = stats.xp % 100;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex cursor-pointer items-center space-x-2.5 transition-all hover:opacity-90"
          id="header-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-purple-950/50">
            <Brain className="h-5.5 w-5.5 text-white" />
          </div>
          <div>
            <span className="font-sans text-xl font-bold tracking-tight text-white">
              Aether<span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Academy</span>
            </span>
            <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-zinc-500 leading-none mr-1">
              Cognitive Space
            </div>
          </div>
        </div>

        {/* Global Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
          {[
            { id: 'home', label: 'Home', icon: BookOpen },
            { id: 'courses', label: 'Courses', icon: BookMarked },
            { id: 'teachers', label: 'Teachers', icon: Users },
            { id: 'pricing', label: 'Pricing', icon: CreditCard },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-zinc-900 text-violet-400 border border-zinc-800'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white border border-transparent'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-violet-400' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Engagement Panel & Profile Trigger */}
        <div className="flex items-center space-x-3.5" id="user-engagement-header">
          {/* Subscription Status Badge */}
          <span className={`hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            subscription === 'Starter' 
              ? 'bg-zinc-900 text-zinc-300 border border-zinc-800' 
              : subscription.includes('Enterprise')
              ? 'bg-fuchsia-950/50 text-fuchsia-300 border border-fuchsia-800/55'
              : 'bg-violet-950/50 text-violet-300 border border-violet-800/55'
          }`}>
            <Sparkles className="mr-1 h-3 w-3 animate-pulse text-violet-400" />
            {subscription}
          </span>

          {/* XP Progress Indicator Widget */}
          <div className="hidden lg:flex items-center space-x-2 border-l border-zinc-800 pl-3.5">
            <div className="text-right">
              <div className="flex items-center justify-end space-x-1">
                <Award className="h-4 w-4 text-violet-400" />
                <span className="font-mono text-xs font-bold text-zinc-200">Lvl {xpLevel}</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">{xpInCurrentLevel}/100 XP</span>
            </div>
            {/* Tiny mini-progress bar */}
            <div className="h-4 w-12 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
              <div 
                className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                style={{ width: `${xpInCurrentLevel}%` }}
              />
            </div>
          </div>

          {/* Profile Button */}
          <button
            onClick={() => setActiveTab('profile')}
            id="nav-profile"
            className={`flex items-center space-x-2 rounded-xl border p-1.5 transition-all outline-none ${
              activeTab === 'profile'
                ? 'border-violet-500 bg-violet-950/30 text-violet-300 shadow-sm shadow-violet-900/30'
                : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-850'
            }`}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-[11px] font-bold text-white uppercase tracking-wider">
              AL
            </div>
            <span className="hidden sm:inline text-xs font-semibold pr-1.5 font-sans">Learner</span>
          </button>
        </div>

      </div>
    </header>
  );
}
