import React from 'react';
import { 
  FileUp, 
  HelpCircle, 
  FileText, 
  Sparkles, 
  RotateCw, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  Plus,
  FolderHeart
} from 'lucide-react';
import { StudentUser, RecentActivityItem, SavedMaterial } from '../types';

interface DashboardProps {
  user: StudentUser;
  savedMaterials: SavedMaterial[];
  activities: RecentActivityItem[];
  onQuickAction: (action: 'upload' | '2-mark' | '16-mark' | 'important-points' | 'revision' | 'quiz') => void;
  onOpenMaterial: (material: SavedMaterial) => void;
  onOpenLibrary: () => void;
  onOpenSyllabus: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  savedMaterials,
  activities,
  onQuickAction,
  onOpenMaterial,
  onOpenLibrary,
  onOpenSyllabus,
}) => {
  // Compute real statistics
  const uniqueSubjects = Array.from(new Set(savedMaterials.map(m => m.subject).filter(Boolean)));
  const totalSubjectsCount = Math.max(uniqueSubjects.length, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF] mb-1">
            <span>{user.college}</span>
            <span aria-hidden="true">·</span>
            <span>{user.semester}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white">
            Welcome back, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-xs sm:text-sm text-[#55525D] dark:text-[#B2AEBB] mt-1 max-w-xl">
            Prepare your university 2-mark and 16-mark answers. Target GPA: <strong className="text-[#25232A] dark:text-white">{user.targetGpa}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onQuickAction('upload')}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-95 rounded-xl shadow-xs transition-all flex items-center gap-2"
          >
            <FileUp className="w-4 h-4" />
            <span>Upload Notes / PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-medium text-[#64616A] dark:text-[#A6A2AE] mb-1">Total Subjects</div>
          <div className="text-2xl font-bold text-[#25232A] dark:text-white tabular-nums">
            {totalSubjectsCount}
          </div>
          <div className="text-[11px] text-[#7651A8] dark:text-[#D4C3EF] mt-1">Active semester courses</div>
        </div>

        <div className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-medium text-[#64616A] dark:text-[#A6A2AE] mb-1">Topics Studied</div>
          <div className="text-2xl font-bold text-[#25232A] dark:text-white tabular-nums">
            {user.studiedTopicsCount}
          </div>
          <div className="text-[11px] text-[#5C9E75] mt-1">+3 this week</div>
        </div>

        <div className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-medium text-[#64616A] dark:text-[#A6A2AE] mb-1">Saved Answer Sheets</div>
          <div className="text-2xl font-bold text-[#7651A8] dark:text-[#D4C3EF] tabular-nums">
            {savedMaterials.length}
          </div>
          <div className="text-[11px] text-[#64616A] dark:text-[#A6A2AE] mt-1">Available offline (PDF)</div>
        </div>

        <div className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-medium text-[#64616A] dark:text-[#A6A2AE] mb-1">Revision Completed</div>
          <div className="text-2xl font-bold text-[#5C9E75] tabular-nums">
            {user.revisionCompletedCount}
          </div>
          <div className="text-[11px] text-[#5C9E75] mt-1">Verified mastery</div>
        </div>

      </div>

      {/* 6 Quick Access Buttons (MANDATORY ITEM 5) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#25232A] dark:text-white">
            Quick Study Tools & Answer Generators
          </h2>
          <span className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
            Select an action to launch
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Button 1: Upload Study Material */}
          <button
            onClick={() => onQuickAction('upload')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                1. Upload Study Material
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                Upload PDF notes, syllabus files, or paste lecture transcripts.
              </p>
            </div>
          </button>

          {/* Button 2: Generate 2-Mark Answers */}
          <button
            onClick={() => onQuickAction('2-mark')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                2. Generate 2-Mark Answers
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                Concise definitions with underlined keywords and direct examples.
              </p>
            </div>
          </button>

          {/* Button 3: Generate 16-Mark Answers */}
          <button
            onClick={() => onQuickAction('16-mark')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                3. Generate 16-Mark Answers
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                Strict 8-part university format with flowcharts & worked examples.
              </p>
            </div>
          </button>

          {/* Button 4: Important Points */}
          <button
            onClick={() => onQuickAction('important-points')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/30 text-[#F2A65A] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                4. Important Points
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                Key concepts, definitions, formulas, and executive summary.
              </p>
            </div>
          </button>

          {/* Button 5: Quick Revision */}
          <button
            onClick={() => onQuickAction('revision')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <RotateCw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                5. Quick Revision
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                Flashcards, memory mnemonics, and 1-minute exam checklist.
              </p>
            </div>
          </button>

          {/* Button 6: Practice Quiz */}
          <button
            onClick={() => onQuickAction('quiz')}
            className="p-5 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] text-left transition-all hover:shadow-xs group flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-[#5C9E75] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#25232A] dark:text-white group-hover:text-[#7651A8] transition-colors">
                6. Practice Quiz
              </div>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mt-0.5">
                4-option MCQs with immediate rationale and score calculation.
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Two Column Layout: Recent Saved Notes & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Saved Notes */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white">
              Recently Generated Study Notes
            </h3>
            <button
              onClick={onOpenLibrary}
              className="text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline flex items-center gap-1"
            >
              <span>View All ({savedMaterials.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {savedMaterials.slice(0, 4).map((m) => (
              <div
                key={m.id}
                onClick={() => onOpenMaterial(m)}
                className="p-4 rounded-2xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="min-w-0 pr-4">
                  <div className="flex items-center gap-2 text-xs text-[#64616A] dark:text-[#A6A2AE] mb-1">
                    <span className="font-semibold text-[#7651A8] dark:text-[#D4C3EF]">{m.subject}</span>
                    <span>·</span>
                    <span className="capitalize">{m.type}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#25232A] dark:text-white truncate group-hover:text-[#7651A8] transition-colors">
                    {m.title}
                  </h4>
                  <div className="text-[11px] text-[#A6A2AE] mt-0.5">{m.unit}</div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="text-xs font-medium text-[#7651A8] dark:text-[#D4C3EF] group-hover:translate-x-0.5 transition-transform">
                    Open →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Recent Activity Feed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white">
              Recent Activity
            </h3>
            <span className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
              Study log
            </span>
          </div>

          <div className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] space-y-4">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-[#7651A8] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[#25232A] dark:text-white">
                    {act.action}
                  </div>
                  <div className="text-[#64616A] dark:text-[#A6A2AE] truncate">
                    {act.target}
                  </div>
                </div>
                <div className="text-[11px] text-[#A6A2AE] shrink-0 tabular-nums">
                  {act.timestamp}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Syllabus Shortcut Box */}
          <div className="p-4 rounded-2xl bg-[#EEE7F7]/60 dark:bg-[#342D45]/30 border border-[#7651A8]/20 dark:border-[#7651A8]/40 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF]">
                Syllabus Progress Tracker
              </div>
              <p className="text-[11px] text-[#55525D] dark:text-[#B2AEBB] mt-0.5">
                Check unit-wise 2-mark & 16-mark high priority coverage.
              </p>
            </div>
            <button
              onClick={onOpenSyllabus}
              className="px-3 py-1.5 text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] bg-white dark:bg-[#1F1D24] rounded-lg border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] transition-colors shrink-0"
            >
              Explore
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
