import React, { useState } from 'react';
import { 
  Download, 
  Bookmark, 
  BookmarkCheck, 
  Check, 
  HelpCircle, 
  Sparkles, 
  Languages, 
  ArrowLeft, 
  Share2,
  FileText
} from 'lucide-react';
import { Question2Mark } from '../types';
import { export2MarkAnswersToPDF } from '../utils/pdfGenerator';

interface Answers2MarkViewProps {
  topic: string;
  subject: string;
  questions: Question2Mark[];
  onBack: () => void;
  onSave: () => void;
  isSaved?: boolean;
}

export const Answers2MarkView: React.FC<Answers2MarkViewProps> = ({
  topic,
  subject,
  questions,
  onBack,
  onSave,
  isSaved = false,
}) => {
  const [showTanglish, setShowTanglish] = useState(false);
  const [bookmarkedMap, setBookmarkedMap] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleBookmark = (id: string) => {
    setBookmarkedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadPDF = () => {
    export2MarkAnswersToPDF(topic, subject, questions);
  };

  // Helper to render answer text with highlighted brackets or keywords
  const renderHighlightedAnswer = (answerText: string, keywords: string[]) => {
    if (!keywords || keywords.length === 0) {
      return answerText;
    }

    // Replace [keyword] markup or highlight matching keyword terms
    let cleanText = answerText.replace(/\[(.*?)\]/g, '$1');
    return cleanText;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Top Action Bar */}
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
            <span>2-Mark High Yield Questions</span>
            <span aria-hidden="true">·</span>
            <span>{questions.length} Questions</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            {topic}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Tanglish Toggle */}
          <button
            onClick={() => setShowTanglish(!showTanglish)}
            className={`px-3 py-2 text-xs font-medium rounded-xl border transition-all flex items-center gap-1.5 ${
              showTanglish 
                ? 'bg-[#EEE7F7] dark:bg-[#342D45] border-[#7651A8] text-[#7651A8] dark:text-[#D4C3EF] font-semibold' 
                : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{showTanglish ? 'Hide Tanglish' : 'Show Tanglish Notes'}</span>
          </button>

          {/* Save to Notes */}
          <button
            onClick={onSave}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-1.5 ${
              isSaved
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-[#5C9E75] text-[#5C9E75]'
                : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#25232A] dark:text-[#F3F2F5] hover:border-[#7651A8]'
            }`}
          >
            {isSaved ? <Check className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            <span>{isSaved ? 'Saved to Library' : 'Save Notes'}</span>
          </button>

          {/* Download PDF */}
          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Advice Box for 2-Mark University Exams */}
      <div className="mb-6 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#55525D] dark:text-[#B2AEBB] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#7651A8] shrink-0" />
          <span>
            <strong>Exam Tip: </strong> For university 2-mark questions, examiners award full marks when you state the core definition, underline technical keywords, and provide a 1-line formula or example.
          </span>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const qId = q.id || `q_${idx}`;
          const isBookmarked = Boolean(bookmarkedMap[qId]);

          return (
            <div
              key={qId}
              className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] p-5 shadow-xs hover:border-[#7651A8]/40 dark:hover:border-[#7651A8]/40 transition-all"
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-4 mb-2.5">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-[#25232A] dark:text-white leading-snug">
                    {q.question}
                  </h3>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => copyToClipboard(`Q: ${q.question}\nAns: ${q.answer}`, qId)}
                    title="Copy question & answer"
                    className="p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
                  >
                    {copiedId === qId ? <Check className="w-4 h-4 text-[#5C9E75]" /> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => toggleBookmark(qId)}
                    title="Bookmark question"
                    className="p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-[#7651A8] fill-current" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Answer Content */}
              <div className="pl-8 space-y-3">
                <p className="text-sm text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
                  <strong className="text-[#25232A] dark:text-white">Ans: </strong>
                  {renderHighlightedAnswer(q.answer, q.keywords)}
                </p>

                {/* Example if present */}
                {q.example && (
                  <div className="p-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#55525D] dark:text-[#B2AEBB]">
                    <span className="font-semibold text-[#7651A8] dark:text-[#D4C3EF]">Example: </span>
                    <span>{q.example}</span>
                  </div>
                )}

                {/* Key Terms Strip */}
                {q.keywords && q.keywords.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#55525D] dark:text-[#A6A2AE]">
                    <span className="font-semibold text-[#5C9E75]">Key terms to write:</span>
                    {q.keywords.map((kw, kIdx) => (
                      <span key={kIdx} className="bg-[#FAF9F6] dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] px-2 py-0.5 rounded-md font-medium text-[#25232A] dark:text-[#F3F2F5]">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tanglish Explanation Note */}
                {showTanglish && (
                  <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 text-xs text-purple-900 dark:text-purple-200">
                    <div className="font-semibold mb-1 flex items-center gap-1 text-[#7651A8] dark:text-[#D4C3EF]">
                      <Languages className="w-3.5 h-3.5" />
                      <span>Tamil / Tanglish Summary:</span>
                    </div>
                    <p>
                      {q.tanglishExplanation || 'Indha question-ku core definition solli example ezhudhina full marks kedaikkum.'}
                    </p>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
