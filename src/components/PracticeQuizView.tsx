import React, { useState } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  Sparkles, 
  Award,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizData, QuizQuestion } from '../types';

interface PracticeQuizViewProps {
  quiz: QuizData;
  subject: string;
  onBack: () => void;
  onSaveScore: (score: number, total: number) => void;
}

export const PracticeQuizView: React.FC<PracticeQuizViewProps> = ({
  quiz,
  subject,
  onBack,
  onSaveScore,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = quiz.questions || [];
  const currentQ: QuizQuestion | undefined = questions[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    if (selectedAnswers[currentIdx] !== undefined) return; // Prevent changing after answer
    setSelectedAnswers(prev => ({ ...prev, [currentIdx]: optIdx }));
    setShowExplanation(prev => ({ ...prev, [currentIdx]: true }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsCompleted(true);
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correctCount++;
      }
    });

    onSaveScore(correctCount, questions.length);

    if (correctCount >= Math.ceil(questions.length * 0.7)) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setShowExplanation({});
    setCurrentIdx(0);
    setIsCompleted(false);
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  const score = calculateScore();
  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-[#EAE7ED] dark:border-[#2E2B35]">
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
            <span>Interactive Assessment</span>
            <span aria-hidden="true">·</span>
            <span>4-Option MCQs</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#25232A] dark:text-white mt-1">
            {quiz.quizTitle || 'Practice Quiz'}
          </h1>
        </div>

        {isCompleted && (
          <button
            onClick={handleRetake}
            className="px-3.5 py-2 text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] bg-[#EEE7F7] dark:bg-[#342D45] rounded-xl hover:bg-[#e4d9f3] transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Quiz</span>
          </button>
        )}
      </div>

      {/* Finished Score Screen */}
      {isCompleted ? (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          <div className="p-8 rounded-3xl bg-white dark:bg-[#1F1D24] border-2 border-[#EAE7ED] dark:border-[#2E2B35] shadow-md text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl font-bold text-[#25232A] dark:text-white mb-2">
              Quiz Completed!
            </h2>
            <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mb-6">
              Review your question breakdown and rationales below to reinforce weak spots.
            </p>

            <div className="inline-flex items-baseline gap-2 p-4 rounded-2xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
              <span className="text-4xl font-extrabold text-[#7651A8] dark:text-[#D4C3EF] tabular-nums">{score}</span>
              <span className="text-sm font-semibold text-[#64616A] dark:text-[#A6A2AE]">/ {questions.length} questions correct</span>
              <span className="ml-3 text-xs font-bold text-[#5C9E75] tabular-nums">({percentage}%)</span>
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-[#25232A] dark:text-white">
              Answer Review & Explanations
            </h3>

            {questions.map((q, idx) => {
              const studentChoice = selectedAnswers[idx];
              const isCorrect = studentChoice === q.correctIndex;

              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCorrect
                      ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/50'
                      : 'bg-red-50/20 dark:bg-red-950/10 border-red-200 dark:border-red-900/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-white dark:bg-[#25232A] font-bold text-xs flex items-center justify-center shrink-0 border border-[#EAE7ED] dark:border-[#2E2B35]">
                        {idx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-[#25232A] dark:text-white">
                        {q.question}
                      </h4>
                    </div>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-[#5C9E75]">
                        <CheckCircle className="w-4 h-4" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3 pl-8">
                    {q.options.map((opt, optIdx) => {
                      const isStudentSelected = studentChoice === optIdx;
                      const isRightOption = q.correctIndex === optIdx;

                      let style = 'bg-white dark:bg-[#1F1D24] border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE]';
                      if (isRightOption) {
                        style = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-[#5C9E75] font-semibold';
                      } else if (isStudentSelected && !isCorrect) {
                        style = 'bg-red-50 dark:bg-red-950/40 border-red-500 text-red-600 font-semibold';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${style}`}
                        >
                          <span className="w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 font-bold">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation rationale */}
                  <div className="pl-8 pt-2 text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed border-t border-[#EAE7ED]/60 dark:border-[#2E2B35]/60">
                    <strong className="text-[#25232A] dark:text-white">Rationale: </strong>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      ) : (
        /* Active In-Progress Quiz Question */
        <div className="space-y-6">
          
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#64616A] dark:text-[#A6A2AE]">
              <span>Question {currentIdx + 1} of {questions.length}</span>
              <span className="font-semibold text-[#7651A8] dark:text-[#D4C3EF]">
                {Object.keys(selectedAnswers).length} Answered
              </span>
            </div>
            <div className="w-full bg-[#EAE7ED] dark:bg-[#2E2B35] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#7651A8] h-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {currentQ && (
            <div className="bg-white dark:bg-[#1F1D24] rounded-3xl border border-[#EAE7ED] dark:border-[#2E2B35] p-6 sm:p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF] mb-2 block">
                Exam Question {currentIdx + 1}
              </span>
              
              <h2 className="text-lg sm:text-xl font-bold text-[#25232A] dark:text-white leading-snug mb-6">
                {currentQ.question}
              </h2>

              {/* 4 Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = selectedAnswers[currentIdx] === optIdx;
                  const hasAnswered = selectedAnswers[currentIdx] !== undefined;
                  const isCorrect = currentQ.correctIndex === optIdx;

                  let cardStyle = 'border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-[#F3F2F5]';
                  
                  if (hasAnswered) {
                    if (isCorrect) {
                      cardStyle = 'border-[#5C9E75] bg-emerald-50 dark:bg-emerald-950/30 text-[#5C9E75] font-semibold';
                    } else if (isSelected) {
                      cardStyle = 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-600 font-semibold';
                    } else {
                      cardStyle = 'opacity-50 border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A]';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${cardStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-lg border flex items-center justify-center font-bold text-xs shrink-0 ${
                          hasAnswered && isCorrect ? 'bg-[#5C9E75] text-white border-[#5C9E75]' : 'border-[#C8C5CE] dark:border-[#4B4755]'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {hasAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-[#5C9E75] shrink-0" />}
                      {hasAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Feedback */}
              {showExplanation[currentIdx] && (
                <div className="mt-6 p-4 rounded-2xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35] text-xs leading-relaxed animate-in fade-in duration-200">
                  <div className="flex items-center gap-1.5 font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Instant Conceptual Rationale:</span>
                  </div>
                  <p className="text-[#3E3A46] dark:text-[#D1CED7]">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Next Question Control */}
              <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#EAE7ED] dark:border-[#2E2B35]">
                <span className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
                  {selectedAnswers[currentIdx] === undefined ? 'Select an answer to continue' : 'Answer submitted'}
                </span>

                <button
                  onClick={handleNext}
                  disabled={selectedAnswers[currentIdx] === undefined}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl shadow-xs transition-all flex items-center gap-2"
                >
                  <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'View Results'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
