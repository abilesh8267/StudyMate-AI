import React, { useState } from 'react';
import { 
  ArrowLeft, 
  TrendingUp, 
  Flame, 
  HelpCircle, 
  Calendar, 
  CheckCircle, 
  Download, 
  FileText, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { QuestionBankAnalysisData } from '../types';

interface QuestionBankAnalysisViewProps {
  data: QuestionBankAnalysisData;
  onBack: () => void;
  onSelectQuestion: (questionText: string, type: string) => void;
}

export const QuestionBankAnalysisView: React.FC<QuestionBankAnalysisViewProps> = ({
  data,
  onBack,
  onSelectQuestion,
}) => {
  const [filterType, setFilterType] = useState<'all' | '16-mark' | '2-mark'>('all');

  const filteredQuestions = (data.frequentlyRepeated || []).filter(q => {
    if (filterType === 'all') return true;
    return q.type === filterType;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#EAE7ED] dark:border-[#2E2B35]">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-2 text-xs text-[#64616A] dark:text-[#A6A2AE]">
            <span>{data.subject}</span>
            <span aria-hidden="true">·</span>
            <span>Question Bank Analyzer</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{data.analyzedQuestionsCount} Questions Analyzed</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            Frequently Repeated Exam Questions
          </h1>
        </div>
      </div>

      {/* Analysis Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        <div className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF] mb-1">
            Exam Pattern
          </div>
          <div className="text-2xl font-bold text-[#25232A] dark:text-white tabular-nums mb-1">
            {data.frequentlyRepeated?.length || 0} Core Questions
          </div>
          <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
            Account for over 65% of total exam paper marks in recent semester cycles.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#F2A65A] mb-1">
            High Priority Topic
          </div>
          <div className="text-lg font-bold text-[#25232A] dark:text-white mb-1 truncate">
            {data.unitWiseTrends?.[0]?.unit || 'Unit 3: Core Theory'}
          </div>
          <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
            Highest weightage in question papers ({data.unitWiseTrends?.[0]?.weightage || '25% marks'}).
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#5C9E75] mb-1">
            Preparation Strategy
          </div>
          <div className="text-sm font-semibold text-[#25232A] dark:text-white mb-1">
            Reverse Prep Order
          </div>
          <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
            Master 16-mark answers first to automatically cover 2-mark sub-points.
          </p>
        </div>

      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            filterType === 'all'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE]'
          }`}
        >
          All Repeated ({data.frequentlyRepeated?.length || 0})
        </button>
        <button
          onClick={() => setFilterType('16-mark')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            filterType === '16-mark'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE]'
          }`}
        >
          16-Mark Questions Only
        </button>
        <button
          onClick={() => setFilterType('2-mark')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            filterType === '2-mark'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE]'
          }`}
        >
          2-Mark Questions Only
        </button>
      </div>

      {/* Repeated Questions List */}
      <div className="space-y-4 mb-10">
        {filteredQuestions.map((q, idx) => (
          <div
            key={idx}
            className="p-6 bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8]/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md ${
                    q.type === '16-mark' 
                      ? 'bg-[#EEE7F7] text-[#7651A8] dark:bg-[#342D45] dark:text-[#D4C3EF]' 
                      : 'bg-[#FAF9F6] text-[#25232A] dark:bg-[#25232A] dark:text-white border border-[#EAE7ED] dark:border-[#2E2B35]'
                  }`}>
                    {q.type.toUpperCase()}
                  </span>
                  <span className="text-xs font-bold text-[#F2A65A] flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5" />
                    <span className="tabular-nums">Appeared {q.frequency} times</span>
                  </span>
                </div>

                <div className="text-[11px] text-[#64616A] dark:text-[#A6A2AE] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{q.yearsAppeared.join(', ')}</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-2 leading-snug">
                {q.question}
              </h3>

              <div className="p-3 bg-[#FAF9F6] dark:bg-[#16151A] rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#55525D] dark:text-[#B2AEBB] mb-4">
                <strong className="text-[#7651A8] dark:text-[#D4C3EF]">Examiner Tip: </strong>
                {q.tips}
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                onClick={() => onSelectQuestion(q.question, q.type)}
                className="px-4 py-2 text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] bg-[#EEE7F7] dark:bg-[#342D45] hover:bg-[#e4d9f3] rounded-xl transition-all flex items-center gap-1.5"
              >
                <span>Generate Model Answer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Unit-Wise Trend Breakdown Table */}
      {data.unitWiseTrends && data.unitWiseTrends.length > 0 && (
        <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] mb-8">
          <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-4">
            Unit-Wise Exam Weightage & Topics
          </h3>
          <div className="divide-y divide-[#EAE7ED] dark:divide-[#2E2B35]">
            {data.unitWiseTrends.map((trend, i) => (
              <div key={i} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#25232A] dark:text-white">{trend.unit}</div>
                  <div className="text-[11px] text-[#64616A] dark:text-[#A6A2AE]">{trend.keyTopics.join(', ')}</div>
                </div>
                <div className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF] tabular-nums shrink-0">
                  {trend.weightage}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
