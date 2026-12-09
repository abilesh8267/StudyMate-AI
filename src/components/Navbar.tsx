import React from 'react';
import { BookOpen, Moon, Sun, User, Sparkles, FolderHeart } from 'lucide-react';
import { StudentUser } from '../types';

interface NavbarProps {
  user: StudentUser | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenProfile: () => void;
  onOpenInputModal: () => void;
  aiStatus: { aiAvailable: boolean; model: string };
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  setActiveTab,
  isDark,
  onToggleTheme,
  onOpenAuth,
  onOpenProfile,
  onOpenInputModal,
  aiStatus,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#16151A]/95 backdrop-blur-md border-b border-[#EAE7ED] dark:border-[#2E2B35] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2.5 text-left group shrink-0 focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#7651A8] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#25232A] dark:text-[#F3F2F5] whitespace-nowrap">
              StudyMate<span className="text-[#7651A8]"> AI</span>
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#64616A] dark:text-[#A6A2AE]">
          <button
            onClick={() => setActiveTab('home')}
            className={`transition-colors whitespace-nowrap hover:text-[#7651A8] dark:hover:text-white ${
              activeTab === 'home' ? 'text-[#7651A8] font-semibold dark:text-white' : ''
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`transition-colors whitespace-nowrap hover:text-[#7651A8] dark:hover:text-white ${
              activeTab === 'dashboard' ? 'text-[#7651A8] font-semibold dark:text-white' : ''
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`transition-colors whitespace-nowrap hover:text-[#7651A8] dark:hover:text-white ${
              activeTab === 'library' ? 'text-[#7651A8] font-semibold dark:text-white' : ''
            }`}
          >
            Saved Notes
          </button>
          <button
            onClick={() => setActiveTab('syllabus')}
            className={`transition-colors whitespace-nowrap hover:text-[#7651A8] dark:hover:text-white ${
              activeTab === 'syllabus' ? 'text-[#7651A8] font-semibold dark:text-white' : ''
            }`}
          >
            Syllabus Roadmap
          </button>
          <button
            onClick={() => setActiveTab('question-bank')}
            className={`transition-colors whitespace-nowrap hover:text-[#7651A8] dark:hover:text-white ${
              activeTab === 'question-bank' ? 'text-[#7651A8] font-semibold dark:text-white' : ''
            }`}
          >
            Question Bank
          </button>
        </nav>

        {/* Zone 3: 1 primary action area */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Dark / Light Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg text-[#64616A] dark:text-[#A6A2AE] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5 text-[#F2A65A]" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Quick Upload Notes CTA */}
          <button
            onClick={onOpenInputModal}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#7651A8] rounded-lg hover:bg-[#644291] active:scale-95 transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Answers</span>
          </button>

          {/* User Profile or Auth */}
          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] bg-white dark:bg-[#1F1D24] transition-all text-xs font-medium text-[#25232A] dark:text-[#F3F2F5]"
            >
              <div className="w-6 h-6 rounded-full bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center font-bold text-xs">
                {user.name.charAt(0)}
              </div>
              <span className="hidden lg:inline truncate max-w-[100px]">{user.name.split(' ')[0]}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3 py-1.5 text-xs font-medium text-[#25232A] dark:text-[#F3F2F5] hover:text-[#7651A8] transition-colors whitespace-nowrap"
              >
                Log In
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-3.5 py-1.5 text-xs font-semibold text-[#7651A8] bg-[#EEE7F7] dark:bg-[#342D45] dark:text-[#D4C3EF] rounded-lg hover:bg-[#e4d9f3] transition-colors whitespace-nowrap"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around py-2 border-t border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#16151A] text-xs font-medium text-[#64616A] dark:text-[#A6A2AE]">
        <button
          onClick={() => setActiveTab('home')}
          className={`py-1 px-2 ${activeTab === 'home' ? 'text-[#7651A8] font-bold' : ''}`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`py-1 px-2 ${activeTab === 'dashboard' ? 'text-[#7651A8] font-bold' : ''}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`py-1 px-2 ${activeTab === 'library' ? 'text-[#7651A8] font-bold' : ''}`}
        >
          Notes
        </button>
        <button
          onClick={() => setActiveTab('syllabus')}
          className={`py-1 px-2 ${activeTab === 'syllabus' ? 'text-[#7651A8] font-bold' : ''}`}
        >
          Syllabus
        </button>
        <button
          onClick={() => setActiveTab('question-bank')}
          className={`py-1 px-2 ${activeTab === 'question-bank' ? 'text-[#7651A8] font-bold' : ''}`}
        >
          Q-Bank
        </button>
      </div>
    </header>
  );
};
