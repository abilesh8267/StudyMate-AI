import React, { useState } from 'react';
import { X, BookOpen, Check, AlertCircle, ArrowRight } from 'lucide-react';
import { StudentUser } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register' | 'forgot';
  onLoginSuccess: (user: StudentUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('Anna University / Affiliated College');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [semester, setSemester] = useState('Semester 5');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!email || !email.includes('@')) {
      setError('Please provide a valid college or personal email address.');
      return;
    }

    if (mode === 'forgot') {
      setSuccessMessage(`Password reset link sent to ${email}. Please check your inbox.`);
      return;
    }

    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full student name.');
        return;
      }

      const newUser: StudentUser = {
        id: 'student_' + Date.now(),
        name: name.trim(),
        email: email.trim(),
        college: college.trim() || 'College of Engineering',
        department: department.trim() || 'Engineering',
        year: '3rd Year',
        semester: semester.trim() || 'Semester 5',
        targetGpa: '8.5 / 10',
        savedMaterialsCount: 6,
        studiedTopicsCount: 14,
        revisionCompletedCount: 9,
        quizTotalScore: 42,
        quizzesTaken: 8,
        bookmarkedQuestionIds: []
      };

      onLoginSuccess(newUser);
      onClose();
    } else {
      // Login mode
      const user: StudentUser = {
        id: 'student_101',
        name: name || (email.split('@')[0].replace(/[^a-zA-Z]/g, ' ') || 'Student'),
        email: email.trim(),
        college: college || 'College of Engineering',
        department: department || 'Engineering',
        year: '3rd Year',
        semester: semester || 'Semester 5',
        targetGpa: '8.8 / 10',
        savedMaterialsCount: 6,
        studiedTopicsCount: 14,
        revisionCompletedCount: 9,
        quizTotalScore: 42,
        quizzesTaken: 8,
        bookmarkedQuestionIds: []
      };
      onLoginSuccess(user);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white dark:bg-[#1F1D24] rounded-3xl shadow-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Lockup */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-[#7651A8] text-white flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold text-[#25232A] dark:text-white">
            StudyMate <span className="text-[#7651A8]">AI</span>
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold text-[#25232A] dark:text-white mb-1">
          {mode === 'login' && 'Student Login'}
          {mode === 'register' && 'Create Student Account'}
          {mode === 'forgot' && 'Reset Password'}
        </h2>
        <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mb-6">
          {mode === 'login' && 'Log in to access your saved 2-mark & 16-mark answer sheets.'}
          {mode === 'register' && 'Join college students preparing smart for semester exams.'}
          {mode === 'forgot' && 'Enter your email to receive password recovery instructions.'}
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-600 dark:text-red-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-[#5C9E75] flex items-start gap-2">
            <Check className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Abilesh Kumar"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. student@college.edu"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              required
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5]">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-[#7651A8] dark:text-[#D4C3EF] hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                required
              />
            </div>
          )}

          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  College / University
                </label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. Anna University"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                >
                  <option value="Semester 1">Semester 1</option>
                  <option value="Semester 2">Semester 2</option>
                  <option value="Semester 3">Semester 3</option>
                  <option value="Semester 4">Semester 4</option>
                  <option value="Semester 5">Semester 5</option>
                  <option value="Semester 6">Semester 6</option>
                  <option value="Semester 7">Semester 7</option>
                  <option value="Semester 8">Semester 8</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-98 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 mt-2"
          >
            <span>
              {mode === 'login' && 'Log In to StudyMate'}
              {mode === 'register' && 'Complete Registration'}
              {mode === 'forgot' && 'Send Reset Link'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

        </form>

        {/* Footer switch */}
        <div className="mt-6 pt-4 border-t border-[#EAE7ED] dark:border-[#2E2B35] text-center text-xs text-[#64616A] dark:text-[#A6A2AE]">
          {mode === 'login' && (
            <span>
              Don't have an account?{' '}
              <button
                onClick={() => { setMode('register'); setError(null); }}
                className="font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline"
              >
                Sign Up Free
              </button>
            </span>
          )}

          {mode === 'register' && (
            <span>
              Already registered?{' '}
              <button
                onClick={() => { setMode('login'); setError(null); }}
                className="font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline"
              >
                Log In
              </button>
            </span>
          )}

          {mode === 'forgot' && (
            <span>
              Remembered your password?{' '}
              <button
                onClick={() => { setMode('login'); setError(null); }}
                className="font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline"
              >
                Back to Login
              </button>
            </span>
          )}
        </div>

      </div>
    </div>
  );
};
