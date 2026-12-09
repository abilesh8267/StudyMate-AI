import React, { useState } from 'react';
import { 
  Download, 
  ArrowLeft, 
  Sparkles, 
  FileText, 
  Check, 
  Key, 
  BookMarked, 
  Calculator, 
  AlignLeft,
  Copy
} from 'lucide-react';
import { ImportantPointsData } from '../types';
import { exportImportantPointsToPDF } from '../utils/pdfGenerator';

interface ImportantPointsViewProps {
  data: ImportantPointsData;
  subject: string;
  onBack: () => void;
  onSave: () => void;
  isSaved?: boolean;
}

export const ImportantPointsView: React.FC<ImportantPointsViewProps> = ({
  data,
  subject,
  onBack,
  onSave,
  isSaved = false,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'concepts' | 'definitions' | 'formulas' | 'keywords'>('all');
  const [copied, setCopied] = useState(false);

  const handleDownloadPDF = () => {
    exportImportantPointsToPDF(data.topic, data);
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(data.shortSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Top Header */}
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
            <span>{subject || 'Engineering Subject'}</span>
            <span aria-hidden="true">·</span>
            <span>Important Revision Points</span>
            <span aria-hidden="true">·</span>
            <span>High-Yield Summary</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            {data.topic}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onSave}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-1.5 ${
              isSaved
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-[#5C9E75] text-[#5C9E75]'
                : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#25232A] dark:text-[#F3F2F5] hover:border-[#7651A8]'
            }`}
          >
            {isSaved ? <Check className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'Saved to Notes' : 'Save'}</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeFilter === 'all'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          All Points
        </button>
        <button
          onClick={() => setActiveFilter('concepts')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeFilter === 'concepts'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          Key Concepts ({data.keyConcepts?.length || 0})
        </button>
        <button
          onClick={() => setActiveFilter('definitions')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeFilter === 'definitions'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          Definitions ({data.definitions?.length || 0})
        </button>
        <button
          onClick={() => setActiveFilter('formulas')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeFilter === 'formulas'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          Formulas ({data.formulas?.length || 0})
        </button>
        <button
          onClick={() => setActiveFilter('keywords')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeFilter === 'keywords'
              ? 'bg-[#7651A8] text-white shadow-xs'
              : 'bg-[#FAF9F6] dark:bg-[#1F1D24] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          Keywords ({data.importantKeywords?.length || 0})
        </button>
      </div>

      {/* Short Summary Card */}
      {data.shortSummary && (activeFilter === 'all' || activeFilter === 'concepts') && (
        <div className="mb-6 p-5 rounded-2xl bg-[#EEE7F7]/50 dark:bg-[#342D45]/30 border border-[#7651A8]/20 dark:border-[#7651A8]/40 relative">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              <AlignLeft className="w-4 h-4" />
              <span>Exam Executive Summary</span>
            </div>
            <button
              onClick={handleCopySummary}
              className="text-xs text-[#7651A8] hover:underline flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#5C9E75]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-sm text-[#25232A] dark:text-[#F3F2F5] leading-relaxed">
            {data.shortSummary}
          </p>
        </div>
      )}

      {/* Grid of Points */}
      <div className="space-y-6">

        {/* Key Concepts */}
        {(activeFilter === 'all' || activeFilter === 'concepts') && data.keyConcepts?.length > 0 && (
          <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#7651A8]" />
              <span>Core Key Concepts</span>
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {data.keyConcepts.map((concept, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs sm:text-sm text-[#3E3A46] dark:text-[#D1CED7] flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div className="leading-relaxed">{concept}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Definitions */}
        {(activeFilter === 'all' || activeFilter === 'definitions') && data.definitions?.length > 0 && (
          <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-4 flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-[#5C9E75]" />
              <span>Formal Exam Definitions</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.definitions.map((def, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-1.5 uppercase tracking-wide">
                      {def.term}
                    </h4>
                    <p className="text-xs text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
                      "{def.definition}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formulas */}
        {(activeFilter === 'all' || activeFilter === 'formulas') && data.formulas?.length > 0 && (
          <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-4 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#F2A65A]" />
              <span>Mathematical Formulas & Equations</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.formulas.map((form, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
                  <div className="text-xs font-semibold text-[#64616A] dark:text-[#A6A2AE] mb-1">
                    {form.name}
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] font-mono text-xs sm:text-sm font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-2">
                    {form.formula}
                  </div>
                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB]">
                    {form.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Important Keywords */}
        {(activeFilter === 'all' || activeFilter === 'keywords') && data.importantKeywords?.length > 0 && (
          <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-4 flex items-center gap-2">
              <Key className="w-4 h-4 text-[#7651A8]" />
              <span>Critical Keywords for Full Marks</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {data.importantKeywords.map((kw, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
                  <span className="text-xs font-bold text-[#25232A] dark:text-white block mb-1">
                    {kw.keyword}
                  </span>
                  <p className="text-[11px] text-[#64616A] dark:text-[#A6A2AE] leading-snug">
                    {kw.significance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
