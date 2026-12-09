import React, { useState } from 'react';
import { 
  Download, 
  Bookmark, 
  BookmarkCheck, 
  Check, 
  Languages, 
  ArrowLeft, 
  FileText, 
  Printer, 
  Share2, 
  Sparkles,
  GitBranch,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Answer16Mark } from '../types';
import { export16MarkAnswerToPDF } from '../utils/pdfGenerator';

interface Answers16MarkViewProps {
  answer: Answer16Mark;
  subject: string;
  onBack: () => void;
  onSave: () => void;
  isSaved?: boolean;
}

export const Answers16MarkView: React.FC<Answers16MarkViewProps> = ({
  answer,
  subject,
  onBack,
  onSave,
  isSaved = false,
}) => {
  const [showTanglish, setShowTanglish] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownloadPDF = () => {
    export16MarkAnswerToPDF(answer.topic, subject, answer);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const fullText = `16-MARK MODEL ANSWER: ${answer.question || answer.topic}
1. INTRODUCTION: ${answer.introduction}
2. DEFINITION: ${answer.definition}
3. DETAILED EXPLANATION: ${answer.detailedExplanation}
4. CONCLUSION: ${answer.conclusion}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#EAE7ED] dark:border-[#2E2B35] no-print">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-2 text-xs text-[#64616A] dark:text-[#A6A2AE]">
            <span>{subject || 'Course'}</span>
            <span aria-hidden="true">·</span>
            <span>University 16-Mark Model Answer</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#5C9E75] font-semibold">Strict 8-Part Structure</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            {answer.topic}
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
            <span>{showTanglish ? 'Hide Tanglish' : 'Show Tanglish Summary'}</span>
          </button>

          <button
            onClick={handlePrint}
            title="Print sheet"
            className="p-2 rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopy}
            title="Copy answer text"
            className="p-2 rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#5C9E75]" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            title="Bookmark answer"
            className="p-2 rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-[#7651A8] fill-current" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>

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
            <span>Download 16-Mark PDF</span>
          </button>
        </div>
      </div>

      {/* Tanglish Explanatory Card */}
      {showTanglish && (
        <div className="mb-8 p-5 rounded-2xl bg-[#EEE7F7]/60 dark:bg-[#342D45]/40 border border-[#7651A8]/30 dark:border-[#7651A8]/50 text-sm">
          <div className="flex items-center gap-2 font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-2">
            <Languages className="w-4 h-4" />
            <span>Tanglish Quick Concept Map (Tamil + English)</span>
          </div>
          <p className="text-xs sm:text-sm text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
            {answer.tanglishSummary || 
              'Indha 16-mark question-ku 8 parts-um kandippa ezhudhanum. Mudhala Introduction & Definition ezhudheetu, aduthu Main Headings & Detailed explanation kudukkanum. Examiner visual schematics paapanga, adhanaala Flowchart diagram kandippa draw pannunga! Appuram practical examples, advantages/disadvantages potu conclusion-oda mudinga.'}
          </p>
        </div>
      )}

      {/* Formal Exam Question Box */}
      <div className="mb-8 p-5 bg-[#FAF9F6] dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
        <div className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF] mb-1">
          University Exam Question (Part B / Part C · 16 Marks)
        </div>
        <p className="text-base sm:text-lg font-bold text-[#25232A] dark:text-white leading-snug">
          {answer.question || `Explain ${answer.topic} in detail with architecture, diagrams, advantages, and applications.`}
        </p>
      </div>

      {/* The 8 Mandatory Sections Container */}
      <div className="space-y-8 bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] p-6 sm:p-8 shadow-xs">

        {/* Section 1: Introduction */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              1
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Introduction
            </h2>
          </div>
          <p className="text-sm text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
            {answer.introduction}
          </p>
        </section>

        {/* Section 2: Formal Definition */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              2
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Formal Definition
            </h2>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border-l-2 border-[#7651A8]">
            <p className="text-sm font-medium text-[#25232A] dark:text-white italic leading-relaxed">
              "{answer.definition}"
            </p>
          </div>
        </section>

        {/* Section 3: Main Headings */}
        {answer.mainHeadings && answer.mainHeadings.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
              <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
                3
              </span>
              <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
                Main Headings & Principles
              </h2>
            </div>
            
            <div className="space-y-4">
              {answer.mainHeadings.map((h, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
                  <h3 className="text-sm font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-1.5">
                    3.{i + 1} {h.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55525D] dark:text-[#B2AEBB] leading-relaxed mb-3">
                    {h.explanation}
                  </p>
                  {h.keyPoints && h.keyPoints.length > 0 && (
                    <ul className="space-y-1.5 pl-4 list-disc text-xs text-[#3E3A46] dark:text-[#D1CED7]">
                      {h.keyPoints.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 4: Detailed Explanation */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              4
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Detailed Explanation
            </h2>
          </div>
          <p className="text-sm text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed whitespace-pre-line">
            {answer.detailedExplanation}
          </p>
        </section>

        {/* Section 5: Relevant Diagrams or Flowcharts */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              5
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF] flex items-center gap-2">
              <span>Relevant Diagrams & Flowcharts</span>
              <GitBranch className="w-4 h-4 text-[#F2A65A]" />
            </h2>
          </div>

          <div className="p-3 bg-[#FAF9F6] dark:bg-[#16151A] rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#64616A] dark:text-[#A6A2AE]">
            <strong className="text-[#25232A] dark:text-white">Exam Drawing Instruction: </strong>
            {answer.diagramDescription || 'Draw the architectural process and data transition schematic in your booklet as represented below.'}
          </div>

          {/* ASCII / Schematic Flowchart Canvas */}
          <div className="p-4 sm:p-6 bg-[#FAF9F6] dark:bg-[#16151A] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-x-auto">
            <pre className="font-mono text-xs sm:text-sm text-[#7651A8] dark:text-[#D4C3EF] whitespace-pre leading-snug">
              {answer.diagramFlowchart || `+-----------------+         Process Request         +-----------------+
|   Process (P1)  | ------------------------------> |  Resource (R1)  |
+-----------------+                                 +-----------------+
        ^                                                    |
        | Safe Allocation                                    | Wait Condition
        |                                                    v
+-----------------+                                 +-----------------+
|   State Safety  | <------------------------------ |   Process (P2)  |
+-----------------+          Banker Check           +-----------------+`}
            </pre>
          </div>
        </section>

        {/* Section 6: Examples */}
        {answer.examples && answer.examples.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
              <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
                6
              </span>
              <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
                Practical & Technical Examples
              </h2>
            </div>
            <div className="space-y-2">
              {answer.examples.map((ex, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs sm:text-sm text-[#3E3A46] dark:text-[#D1CED7]">
                  <strong className="text-[#25232A] dark:text-white">Example {i + 1}: </strong>
                  {ex}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 7: Advantages & Disadvantages */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              7
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Advantages & Disadvantages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Advantages */}
            <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5C9E75] uppercase tracking-wider mb-2.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Advantages</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#3E3A46] dark:text-[#D1CED7]">
                {answer.advantages?.map((adv, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#5C9E75] font-bold">•</span>
                    <span>{adv}</span>
                  </li>
                )) || <li>Ensures structural system guarantees.</li>}
              </ul>
            </div>

            {/* Disadvantages */}
            <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F2A65A] uppercase tracking-wider mb-2.5">
                <XCircle className="w-4 h-4" />
                <span>Disadvantages & Limitations</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#3E3A46] dark:text-[#D1CED7]">
                {answer.disadvantages?.map((dis, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#F2A65A] font-bold">•</span>
                    <span>{dis}</span>
                  </li>
                )) || <li>Requires computational overhead.</li>}
              </ul>
            </div>

          </div>
        </section>

        {/* Section 8: Conclusion */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 border-b border-[#EAE7ED] dark:border-[#2E2B35] pb-2">
            <span className="w-6 h-6 rounded-md bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center">
              8
            </span>
            <h2 className="text-base font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Conclusion
            </h2>
          </div>
          <p className="text-sm text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
            {answer.conclusion}
          </p>
        </section>

      </div>

    </div>
  );
};
