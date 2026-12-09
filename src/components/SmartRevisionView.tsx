import React, { useState } from 'react';
import { 
  ArrowLeft, 
  RotateCw, 
  CheckCircle, 
  Check, 
  HelpCircle, 
  Sparkles, 
  Brain, 
  Clock, 
  FileText, 
  Calculator, 
  BookMarked,
  ChevronLeft,
  ChevronRight,
  PartyPopper
} from 'lucide-react';
import { SmartRevisionData, Flashcard } from '../types';

interface SmartRevisionViewProps {
  data: SmartRevisionData;
  subject: string;
  onBack: () => void;
  onMarkCompleted: () => void;
  isCompleted?: boolean;
}

export const SmartRevisionView: React.FC<SmartRevisionViewProps> = ({
  data,
  subject,
  onBack,
  onMarkCompleted,
  isCompleted = false,
}) => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'mnemonics' | 'one-minute' | 'formulas' | 'glossary'>('flashcards');
  
  // Flashcards State
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});

  // 1-Minute revision checked items
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Glossary search
  const [glossarySearch, setGlossarySearch] = useState('');

  const flashcards = data.flashcards || [];
  const currentCard: Flashcard | undefined = flashcards[currentCardIndex];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleMarkMastered = (cardId: string, mastered: boolean) => {
    setMasteredCards(prev => ({ ...prev, [cardId]: mastered }));
    handleNextCard();
  };

  const toggleCheckItem = (idx: number) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const filteredGlossary = (data.glossary || []).filter(item => 
    item.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.meaning.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  const masteredCount = Object.values(masteredCards).filter(Boolean).length;
  const masteryPercentage = flashcards.length > 0 ? Math.round((masteredCount / flashcards.length) * 100) : 0;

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
            <span>{subject || 'Course'}</span>
            <span aria-hidden="true">·</span>
            <span>Smart Revision Hub</span>
            <span aria-hidden="true">·</span>
            <span>Active Recall & Retention</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            {data.topic}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onMarkCompleted}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-2 ${
              isCompleted
                ? 'bg-[#5C9E75] text-white border-[#5C9E75] shadow-xs'
                : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#25232A] dark:text-[#F3F2F5] hover:border-[#5C9E75] hover:text-[#5C9E75]'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isCompleted ? 'Marked as Completed!' : 'Mark Topic as Completed'}</span>
          </button>
        </div>
      </div>

      {/* Revision Subsections Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-8 scrollbar-none border-b border-[#EAE7ED] dark:border-[#2E2B35]">
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'flashcards'
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold shadow-xs'
              : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Interactive Flashcards ({flashcards.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('mnemonics')}
          className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'mnemonics'
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold shadow-xs'
              : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          <Brain className="w-3.5 h-3.5" />
          <span>Memory Tricks ({data.mnemonics?.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('one-minute')}
          className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'one-minute'
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold shadow-xs'
              : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>1-Minute Rapid Review</span>
        </button>

        <button
          onClick={() => setActiveTab('formulas')}
          className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'formulas'
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold shadow-xs'
              : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Formula Sheets</span>
        </button>

        <button
          onClick={() => setActiveTab('glossary')}
          className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'glossary'
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold shadow-xs'
              : 'text-[#64616A] dark:text-[#A6A2AE] hover:text-[#25232A]'
          }`}
        >
          <BookMarked className="w-3.5 h-3.5" />
          <span>Glossary</span>
        </button>
      </div>

      {/* Tab 1: Interactive Flashcards */}
      {activeTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Mastery Progress Bar */}
          <div className="flex items-center justify-between text-xs text-[#64616A] dark:text-[#A6A2AE]">
            <span>Card {currentCardIndex + 1} of {flashcards.length}</span>
            <span className="font-semibold text-[#5C9E75] tabular-nums">{masteredCount} Mastered ({masteryPercentage}%)</span>
          </div>

          <div className="w-full bg-[#EAE7ED] dark:bg-[#2E2B35] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#5C9E75] h-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / flashcards.length) * 100}%` }}
            />
          </div>

          {/* Tactile Flip Card */}
          {currentCard ? (
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="cursor-pointer min-h-[280px] sm:min-h-[320px] rounded-3xl bg-white dark:bg-[#1F1D24] border-2 border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] p-8 sm:p-10 shadow-md flex flex-col justify-between transition-all select-none text-center relative group"
            >
              <div className="flex items-center justify-between text-xs text-[#64616A] dark:text-[#A6A2AE]">
                <span className="font-semibold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
                  {isFlipped ? 'Answer & Core Meaning' : 'Exam Concept Question'}
                </span>
                <span className="text-[11px] text-[#A6A2AE] group-hover:text-[#7651A8] transition-colors flex items-center gap-1">
                  <RotateCw className="w-3 h-3" />
                  <span>Click anywhere to flip</span>
                </span>
              </div>

              {/* Main Content */}
              <div className="my-auto py-4">
                {isFlipped ? (
                  <p className="text-base sm:text-lg font-medium text-[#25232A] dark:text-white leading-relaxed whitespace-pre-line animate-in fade-in duration-200">
                    {currentCard.back}
                  </p>
                ) : (
                  <h3 className="text-xl sm:text-2xl font-bold text-[#25232A] dark:text-white leading-snug">
                    {currentCard.front}
                  </h3>
                )}
              </div>

              {/* Flip Indicator Footer */}
              <div className="text-[11px] font-medium text-[#64616A] dark:text-[#A6A2AE]">
                {isFlipped ? 'Tap to view question' : 'Tap to reveal answer'}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-sm text-[#64616A]">No flashcards available.</div>
          )}

          {/* Flashcard Action Buttons */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              onClick={handlePrevCard}
              className="p-3 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] text-[#25232A] dark:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => currentCard && handleMarkMastered(currentCard.id, false)}
                className="px-4 py-2.5 text-xs font-semibold text-[#F2A65A] border border-[#F2A65A]/40 hover:bg-[#F2A65A]/10 rounded-xl transition-colors"
              >
                Needs Review
              </button>
              <button
                onClick={() => currentCard && handleMarkMastered(currentCard.id, true)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#5C9E75] hover:bg-[#4E8863] active:scale-95 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Got It!</span>
              </button>
            </div>

            <button
              onClick={handleNextCard}
              className="p-3 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] text-[#25232A] dark:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      )}

      {/* Tab 2: Memory Tricks & Mnemonics */}
      {activeTab === 'mnemonics' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#64616A] dark:text-[#A6A2AE]">
            Acronyms and memory hooks help you recall dense lists and order during stressful semester exam hours.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.mnemonics?.map((m, idx) => (
              <div key={idx} className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8]/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
                      {m.concept}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-mono font-bold text-xs">
                      {m.acronym}
                    </span>
                  </div>

                  <div className="p-3 bg-[#FAF9F6] dark:bg-[#16151A] rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] mb-3">
                    <div className="text-[11px] font-semibold text-[#64616A] dark:text-[#A6A2AE] mb-0.5">Memory Phrase:</div>
                    <div className="text-sm font-bold text-[#25232A] dark:text-white italic">
                      "{m.phrase}"
                    </div>
                  </div>

                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
                    {m.explanation}
                  </p>
                </div>
              </div>
            )) || <p className="text-sm text-[#64616A]">No mnemonics available for this topic.</p>}
          </div>
        </div>
      )}

      {/* Tab 3: One-Minute Rapid Review Checklist */}
      {activeTab === 'one-minute' && (
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs text-[#64616A] dark:text-[#A6A2AE] flex items-center justify-between">
            <span className="font-medium">Tick off each point as you mentally rehearse it before stepping into the exam hall:</span>
            <span className="font-bold text-[#5C9E75] tabular-nums">
              {Object.values(checkedItems).filter(Boolean).length} / {data.oneMinuteRevision?.length || 0}
            </span>
          </div>

          <div className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] divide-y divide-[#EAE7ED] dark:divide-[#2E2B35] overflow-hidden">
            {data.oneMinuteRevision?.map((bullet, idx) => {
              const isChecked = Boolean(checkedItems[idx]);
              return (
                <div
                  key={idx}
                  onClick={() => toggleCheckItem(idx)}
                  className={`p-4 flex items-start gap-3.5 cursor-pointer transition-colors ${
                    isChecked ? 'bg-emerald-50/40 dark:bg-emerald-950/20 text-[#64616A]' : 'hover:bg-[#FAF9F6] dark:hover:bg-[#16151A]'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isChecked ? 'bg-[#5C9E75] border-[#5C9E75] text-white' : 'border-[#C8C5CE] dark:border-[#4B4755]'
                  }`}>
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <span className={`text-xs sm:text-sm leading-relaxed ${isChecked ? 'line-through text-[#64616A] dark:text-[#A6A2AE]' : 'text-[#25232A] dark:text-white font-medium'}`}>
                    {bullet}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Formula Sheet */}
      {activeTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.formulaSheet?.map((f, idx) => (
            <div key={idx} className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
              <div className="font-mono text-sm font-bold text-[#7651A8] dark:text-[#D4C3EF] p-2.5 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] mb-2.5">
                {f.formula}
              </div>
              <div className="text-xs text-[#55525D] dark:text-[#B2AEBB] mb-1">
                <strong className="text-[#25232A] dark:text-white">Where: </strong> {f.where}
              </div>
              <div className="text-[11px] text-[#7651A8] dark:text-[#D4C3EF]">
                <strong className="text-[#25232A] dark:text-white">Dimension / Unit: </strong> {f.unit}
              </div>
            </div>
          )) || <p className="text-sm text-[#64616A]">No formulas listed for this unit.</p>}
        </div>
      )}

      {/* Tab 5: Definitions Glossary */}
      {activeTab === 'glossary' && (
        <div className="space-y-4">
          <input
            type="text"
            value={glossarySearch}
            onChange={(e) => setGlossarySearch(e.target.value)}
            placeholder="Search glossary terms..."
            className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#1F1D24] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredGlossary.map((g, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35]">
                <h4 className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF] uppercase tracking-wider mb-1">
                  {g.term}
                </h4>
                <p className="text-xs text-[#3E3A46] dark:text-[#D1CED7] leading-relaxed">
                  {g.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
