import React, { useState, useRef } from 'react';
import { 
  X, 
  UploadCloud, 
  Search, 
  BookOpen, 
  FileCheck, 
  FileText, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Loader2, 
  Languages, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { extractTextFromPdf } from '../utils/pdfExtractor';

interface InputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (params: {
    mode: '2-mark' | '16-mark' | 'important-points' | 'smart-revision' | 'quiz' | 'question-bank-analysis' | 'syllabus-organizer';
    content: string;
    topic: string;
    subject: string;
    unit: string;
    language: 'english' | 'tanglish';
  }) => Promise<void>;
  initialMode?: '2-mark' | '16-mark' | 'important-points' | 'smart-revision' | 'quiz';
  initialSubject?: string;
  initialTopic?: string;
  isAiAvailable: boolean;
}

type TabType = 'pdf' | 'topic' | 'syllabus' | 'question-bank' | 'manual';

export const InputModal: React.FC<InputModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialMode = '2-mark',
  initialSubject = '',
  initialTopic = '',
  isAiAvailable
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('pdf');
  const [subject, setSubject] = useState(initialSubject || 'Operating Systems');
  const [unit, setUnit] = useState('Unit 3: Deadlocks & Process Synchronization');
  const [topic, setTopic] = useState(initialTopic || 'Banker\'s Algorithm & Deadlock Prevention');
  const [manualText, setManualText] = useState('');
  const [extractedPdfText, setExtractedPdfText] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [targetMode, setTargetMode] = useState<any>(initialMode);
  const [language, setLanguage] = useState<'english' | 'tanglish'>('english');
  const [isExtracting, setIsExtracting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf') && !file.name.endsWith('.txt')) {
      setErrorMessage('Please upload a valid PDF or text document (.pdf, .txt)');
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setErrorMessage('File size exceeds 20MB limit. Please upload a smaller excerpt.');
      return;
    }

    setErrorMessage(null);
    setIsExtracting(true);
    setUploadedFileName(file.name);

    try {
      let text = '';
      if (file.name.endsWith('.txt')) {
        text = await file.text();
      } else {
        text = await extractTextFromPdf(file);
      }
      setExtractedPdfText(text);
      if (!topic || topic === 'Banker\'s Algorithm & Deadlock Prevention') {
        const guessedTopic = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        setTopic(guessedTopic);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Failed to extract text from PDF. You can also paste notes manually in tab E.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handlePresetSelect = (presetSubject: string, presetUnit: string, presetTopic: string) => {
    setSubject(presetSubject);
    setUnit(presetUnit);
    setTopic(presetTopic);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    let contentToSubmit = '';

    if (activeTab === 'pdf') {
      if (!extractedPdfText) {
        setErrorMessage('Please upload a PDF file or wait for text extraction to finish.');
        return;
      }
      contentToSubmit = extractedPdfText;
    } else if (activeTab === 'manual') {
      if (!manualText.trim() || manualText.length < 20) {
        setErrorMessage('Please paste at least a couple of sentences of study notes (minimum 20 characters).');
        return;
      }
      contentToSubmit = manualText;
    } else if (activeTab === 'topic') {
      if (!topic.trim()) {
        setErrorMessage('Please enter a topic name to study.');
        return;
      }
      contentToSubmit = `Subject: ${subject}, Unit: ${unit}, Topic: ${topic}. Focus on key university syllabus definitions and exam models.`;
    } else if (activeTab === 'syllabus') {
      if (!manualText.trim() && !extractedPdfText) {
        setErrorMessage('Please paste or upload your syllabus structure with units and topics.');
        return;
      }
      contentToSubmit = manualText || extractedPdfText;
    } else if (activeTab === 'question-bank') {
      if (!manualText.trim() && !extractedPdfText) {
        setErrorMessage('Please paste previous year question paper questions or upload question paper text.');
        return;
      }
      contentToSubmit = manualText || extractedPdfText;
    }

    let finalMode = targetMode;
    if (activeTab === 'syllabus') {
      finalMode = 'syllabus-organizer';
    } else if (activeTab === 'question-bank') {
      finalMode = 'question-bank-analysis';
    }

    try {
      setIsGenerating(true);
      await onSubmit({
        mode: finalMode,
        content: contentToSubmit,
        topic: topic.trim() || subject,
        subject: subject.trim(),
        unit: unit.trim(),
        language
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'Generation failed. Please try again or inspect settings.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#1F1D24] rounded-2xl shadow-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EAE7ED] dark:border-[#2E2B35] flex items-center justify-between bg-[#FAF9F6] dark:bg-[#16151A]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#7651A8] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#25232A] dark:text-white">
                Study Content Hub & AI Generator
              </h3>
              <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
                Select an input method to synthesize exam-oriented answers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64616A] hover:bg-[#EAE7ED] dark:hover:bg-[#2E2B35] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection: 5 Content Input Methods */}
        <div className="px-6 pt-4 border-b border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#1F1D24]">
          <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none text-xs font-medium">
            <button
              onClick={() => { setActiveTab('pdf'); setTargetMode('2-mark'); }}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'pdf'
                  ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                  : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
              }`}
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>A. PDF Upload</span>
            </button>

            <button
              onClick={() => { setActiveTab('topic'); setTargetMode('2-mark'); }}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'topic'
                  ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                  : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>B. Topic Search</span>
            </button>

            <button
              onClick={() => { setActiveTab('syllabus'); setTargetMode('syllabus-organizer'); }}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'syllabus'
                  ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                  : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>C. Syllabus Upload</span>
            </button>

            <button
              onClick={() => { setActiveTab('question-bank'); setTargetMode('question-bank-analysis'); }}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'question-bank'
                  ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                  : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>D. Question Bank</span>
            </button>

            <button
              onClick={() => { setActiveTab('manual'); setTargetMode('2-mark'); }}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                activeTab === 'manual'
                  ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                  : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>E. Paste Notes</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Context Details: Subject & Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Subject Name
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Operating Systems / DBMS / Compiler Design"
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Unit / Module
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="e.g. Unit 3: Deadlocks"
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
            </div>
          </div>

          {/* Tab Content A: PDF Upload */}
          {activeTab === 'pdf' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  Topic Title
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Banker's Algorithm and Safety Algorithm"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                  required
                />
              </div>

              {/* Upload Dropzone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer border-2 border-dashed border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] rounded-2xl p-6 text-center transition-colors bg-[#FAF9F6] dark:bg-[#16151A]"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-2xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center mx-auto mb-3">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div className="text-sm font-semibold text-[#25232A] dark:text-white mb-1">
                  {uploadedFileName ? uploadedFileName : 'Click to upload your notes PDF'}
                </div>
                <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
                  Supports PDF lecture slides, textbook excerpts, and text notes up to 20MB
                </p>

                {isExtracting && (
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-[#7651A8]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting text from document pages...</span>
                  </div>
                )}

                {extractedPdfText && !isExtracting && (
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#5C9E75] bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-lg">
                    <Check className="w-3.5 h-3.5" />
                    <span>Extracted {extractedPdfText.length} characters successfully!</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab Content B: Topic Search */}
          {activeTab === 'topic' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  Topic Name to Search & Generate
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Normalization 1NF to BCNF, Process Scheduling, Pipelining"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#64616A] dark:text-[#A6A2AE] mb-1.5">
                  Quick Pick Common Semester Exam Topics:
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handlePresetSelect('Operating Systems', 'Unit 3: Deadlocks', 'Banker\'s Algorithm & Deadlock Avoidance')}
                    className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF9F6] dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8]"
                  >
                    OS: Deadlock Banker\'s Algorithm
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePresetSelect('Database Management Systems', 'Unit 3: Normalization', 'Relational Normalization (1NF, 2NF, 3NF, BCNF)')}
                    className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF9F6] dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8]"
                  >
                    DBMS: 1NF, 2NF, 3NF, BCNF
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePresetSelect('Computer Networks', 'Unit 1: Architecture', 'OSI 7 Layers Architecture & Functions')}
                    className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF9F6] dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8]"
                  >
                    CN: OSI 7 Layers
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePresetSelect('Computer Architecture', 'Unit 2: Arithmetic', 'Booth\'s Multiplication Algorithm')}
                    className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF9F6] dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8]"
                  >
                    CA: Booth\'s Multiplication
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Content C: Syllabus Upload */}
          {activeTab === 'syllabus' && (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5]">
                Paste College Syllabus Structure (or Course Curriculum)
              </label>
              <textarea
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                rows={5}
                placeholder="Paste the unit list and topics here. Example:
UNIT I: INTRODUCTION TO OPERATING SYSTEMS - Computer system overview, OS functions, System calls.
UNIT II: PROCESS MANAGEMENT - CPU Scheduling algorithms, Process Synchronization, Semaphores.
UNIT III: DEADLOCKS - Coffman conditions, Banker's algorithm..."
                className="w-full p-3 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
              <p className="text-[11px] text-[#64616A] dark:text-[#A6A2AE]">
                StudyMate will organize it into 5 distinct units and highlight probable 2-mark and 16-mark exam questions for each unit.
              </p>
            </div>
          )}

          {/* Tab Content D: Question Bank */}
          {activeTab === 'question-bank' && (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5]">
                Paste Previous-Year Exam Questions / Question Bank
              </label>
              <textarea
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                rows={5}
                placeholder="Paste past exam questions here. Example:
May 2023: Explain 3NF and BCNF with suitable examples (16 marks)
Nov 2022: State ACID properties of a transaction (2 marks)
May 2022: Explain Banker's algorithm for deadlock avoidance (16 marks)..."
                className="w-full p-3 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
              <p className="text-[11px] text-[#64616A] dark:text-[#A6A2AE]">
                The AI analyzes repetition patterns across exam cycles to mark high-yield questions.
              </p>
            </div>
          )}

          {/* Tab Content E: Manual Text Input */}
          {activeTab === 'manual' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  Topic Title
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Critical Section Problem and Semaphores"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                  Study Notes / Textbook Content
                </label>
                <textarea
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  rows={6}
                  placeholder="Paste your classroom lecture notes, textbook summary, or slides transcription here..."
                  className="w-full p-3 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                />
              </div>
            </div>
          )}

          {/* Generation Target & Language Preferences */}
          {activeTab !== 'syllabus' && activeTab !== 'question-bank' && (
            <div className="pt-2 border-t border-[#EAE7ED] dark:border-[#2E2B35] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1.5">
                  Output Format
                </label>
                <select
                  value={targetMode}
                  onChange={(e) => setTargetMode(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
                >
                  <option value="2-mark">2-Mark Concise Answers (Key Terms Highlighted)</option>
                  <option value="16-mark">16-Mark University Standard (8-Part Structure)</option>
                  <option value="important-points">High-Yield Important Points & Formulas</option>
                  <option value="smart-revision">Smart Revision (Flashcards & Mnemonics)</option>
                  <option value="quiz">Interactive Practice Quiz (4-Option MCQs)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1.5">
                  Explanation Style
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLanguage('english')}
                    className={`flex-1 py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                      language === 'english'
                        ? 'bg-[#EEE7F7] dark:bg-[#342D45] border-[#7651A8] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                        : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('tanglish')}
                    className={`flex-1 py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                      language === 'tanglish'
                        ? 'bg-[#EEE7F7] dark:bg-[#342D45] border-[#7651A8] text-[#7651A8] dark:text-[#D4C3EF] font-semibold'
                        : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE]'
                    }`}
                  >
                    Tanglish (Bilingual)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* AI Status Advisory */}
          {!isAiAvailable && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#F2A65A]" />
              <div>
                <strong>Notice: </strong>
                GEMINI_API_KEY is not configured in environment variables. StudyMate AI will generate high-yield verified academic answers from its pre-trained college syllabus engine for your test!
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isGenerating}
              className="px-4 py-2 text-xs font-semibold text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A] dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isGenerating || isExtracting}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Exam Answers...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Exam Material</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
