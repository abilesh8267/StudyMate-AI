import React from 'react';
import { 
  FileText, 
  CheckCircle, 
  Zap, 
  Award, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  Download, 
  HelpCircle, 
  BrainCircuit, 
  TrendingUp,
  BookmarkCheck,
  Languages
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onUploadNotes: () => void;
  onExploreTopic: (topic: string, subject: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onGetStarted,
  onUploadNotes,
  onExploreTopic,
}) => {
  return (
    <div className="min-h-screen bg-white dark:bg-[#16151A] text-[#25232A] dark:text-[#F3F2F5] transition-colors">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28 border-b border-[#EAE7ED] dark:border-[#2E2B35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Quiet, unboxed editorial kicker */}
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#7651A8] dark:text-[#D4C3EF]">
                <span>College Semester Exam Engine</span>
                <span aria-hidden="true">·</span>
                <span>Anna University & University Syllabi</span>
              </div>

              {/* Hero Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#25232A] dark:text-[#FFFFFF] leading-[1.12]">
                Your Smart Companion for <span className="text-[#7651A8] dark:text-[#B393DB]">Exam Preparation.</span>
              </h1>

              {/* Tagline & Description */}
              <p className="text-xl font-medium text-[#7651A8] dark:text-[#D4C3EF]">
                Study Smart. Remember Better. Score Higher.
              </p>

              <p className="text-base sm:text-lg text-[#55525D] dark:text-[#B2AEBB] leading-relaxed max-w-2xl">
                Transform voluminous lecture notes, textbooks, and previous-year question banks into high-scoring 
                <strong className="text-[#25232A] dark:text-[#F3F2F5]"> 2-mark concise definitions</strong> and 
                <strong className="text-[#25232A] dark:text-[#F3F2F5]"> structured 16-mark answers</strong> with diagrams, mnemonics, and instant practice quizzes.
              </p>

              {/* Primary Call to Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onGetStarted}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#7651A8] hover:bg-[#644291] rounded-xl shadow-sm hover:shadow-md active:scale-98 transition-all flex items-center gap-2.5"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onUploadNotes}
                  className="px-6 py-3.5 text-sm font-semibold text-[#25232A] dark:text-[#F3F2F5] bg-[#FAF9F6] dark:bg-[#1F1D24] border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] rounded-xl transition-all flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-[#7651A8]" />
                  <span>Upload Notes or PDF</span>
                </button>
              </div>

              {/* Quantitative Evidence & Trust Strip */}
              <div className="pt-6 border-t border-[#EAE7ED] dark:border-[#2E2B35] grid grid-cols-3 gap-6 text-left">
                <div>
                  <div className="text-2xl font-bold text-[#25232A] dark:text-white tabular-nums">70%</div>
                  <div className="text-xs text-[#64616A] dark:text-[#A6A2AE]">Faster Revision Time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#7651A8] dark:text-[#D4C3EF] tabular-nums">8-Part</div>
                  <div className="text-xs text-[#64616A] dark:text-[#A6A2AE]">16-Mark Exam Structure</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#5C9E75] tabular-nums">100%</div>
                  <div className="text-xs text-[#64616A] dark:text-[#A6A2AE]">Exam Syllabus Aligned</div>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual Asset */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#EAE7ED] dark:border-[#2E2B35] shadow-lg bg-[#FAF9F6] dark:bg-[#1F1D24] group">
                <img
                  src="/src/assets/images/hero_student_study_1793897581232.jpg"
                  alt="Student preparing for college exams with StudyMate AI"
                  className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback container
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.classList.add('p-8', 'flex', 'flex-col', 'justify-center');
                    }
                  }}
                />
                
                {/* Floating Highlight Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#16151A]/95 backdrop-blur-md rounded-xl p-4 border border-[#EAE7ED] dark:border-[#2E2B35] shadow-md">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] mb-1">
                    <span>Operating Systems · Unit 3</span>
                    <span className="text-[#5C9E75] font-bold">16-Mark Model Answer</span>
                  </div>
                  <p className="text-xs text-[#25232A] dark:text-[#F3F2F5] font-medium line-clamp-1">
                    Banker\'s Algorithm & Deadlock Prevention: Safe Sequences & RAG Graphs
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-[#64616A] dark:text-[#A6A2AE]">
                    <span>Intro</span>
                    <span>·</span>
                    <span>Definitions</span>
                    <span>·</span>
                    <span>ASCII Flowchart</span>
                    <span>·</span>
                    <span>Worked Examples</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Try Popular Subjects Strip */}
      <section className="py-8 bg-[#FAF9F6] dark:bg-[#1B1921] border-b border-[#EAE7ED] dark:border-[#2E2B35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64616A] dark:text-[#A6A2AE]">
              Jump directly into tested exam topics:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onExploreTopic('Deadlocks & Banker\'s Algorithm', 'Operating Systems')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8] hover:text-[#7651A8] transition-colors"
              >
                OS: Deadlocks & Banker's Algorithm
              </button>
              <button
                onClick={() => onExploreTopic('Relational Normalization (1NF to BCNF)', 'Database Management Systems')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8] hover:text-[#7651A8] transition-colors"
              >
                DBMS: Normalization 1NF to BCNF
              </button>
              <button
                onClick={() => onExploreTopic('OSI Model 7 Layers Architecture', 'Computer Networks')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8] hover:text-[#7651A8] transition-colors"
              >
                Networks: OSI 7 Layers
              </button>
              <button
                onClick={() => onExploreTopic('Binary Search Trees & AVL Rotations', 'Data Structures')}
                className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#25232A] border border-[#EAE7ED] dark:border-[#2E2B35] rounded-lg hover:border-[#7651A8] hover:text-[#7651A8] transition-colors"
              >
                DSA: AVL Tree Rotations
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section */}
      <section id="features" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#7651A8] dark:text-[#D4C3EF] mb-2">
            Engineered for Semester Exam Success
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#25232A] dark:text-[#FFFFFF]">
            Everything You Need to Master Your College Syllabus
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#55525D] dark:text-[#B2AEBB]">
            Built specifically to solve the exact difficulties students face in engineering, science, and university exams.
          </p>
        </div>

        {/* 3 Main Highlight Feature Cards with Generated Photography */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: 2-Mark & 16-Mark Answers */}
          <div className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="h-52 bg-[#FAF9F6] dark:bg-[#16151A] relative overflow-hidden">
              <img
                src="/src/assets/images/feature_exam_answers_1793897581743.jpg"
                alt="Structured 2-mark and 16-mark exam answer generator"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] mb-1">
                University Exam Standard
              </div>
              <h3 className="text-xl font-bold text-[#25232A] dark:text-white mb-2">
                2-Mark & 16-Mark Answers
              </h3>
              <p className="text-sm text-[#55525D] dark:text-[#B2AEBB] leading-relaxed mb-4 flex-1">
                Generates exact 8-part 16-mark answers (Intro, Definition, Main Headings, Detailed Explanation, Flowcharts, Examples, Pros/Cons, Conclusion) ready for your answer booklet.
              </p>
              <div className="pt-3 border-t border-[#EAE7ED] dark:border-[#2E2B35] text-xs font-medium text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-between">
                <span>Direct PDF download</span>
                <span>Keyword highlighting</span>
              </div>
            </div>
          </div>

          {/* Card 2: Smart Revision & Mnemonics */}
          <div className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="h-52 bg-[#FAF9F6] dark:bg-[#16151A] relative overflow-hidden">
              <img
                src="/src/assets/images/feature_smart_flashcards_1793897582525.jpg"
                alt="Smart flashcards and memory tricks"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-xs font-semibold text-[#F2A65A] mb-1">
                High Retention Mastery
              </div>
              <h3 className="text-xl font-bold text-[#25232A] dark:text-white mb-2">
                Flashcards & Mnemonics
              </h3>
              <p className="text-sm text-[#55525D] dark:text-[#B2AEBB] leading-relaxed mb-4 flex-1">
                Tackle tricky formulas and complex lists with proven memory tricks, acronym mnemonics, and 1-minute high-density revision checklists.
              </p>
              <div className="pt-3 border-t border-[#EAE7ED] dark:border-[#2E2B35] text-xs font-medium text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-between">
                <span>3D Flip cards</span>
                <span>Active recall testing</span>
              </div>
            </div>
          </div>

          {/* Card 3: Practice Quiz */}
          <div className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="h-52 bg-[#FAF9F6] dark:bg-[#16151A] relative overflow-hidden">
              <img
                src="/src/assets/images/feature_practice_quiz_1793897581975.jpg"
                alt="Interactive MCQ practice quiz"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-xs font-semibold text-[#5C9E75] mb-1">
                Self Assessment
              </div>
              <h3 className="text-xl font-bold text-[#25232A] dark:text-white mb-2">
                Interactive Practice Quiz
              </h3>
              <p className="text-sm text-[#55525D] dark:text-[#B2AEBB] leading-relaxed mb-4 flex-1">
                Test your conceptual clarity with instant 4-option MCQs. Immediate rationales explain both why the correct answer wins and why distractors fail.
              </p>
              <div className="pt-3 border-t border-[#EAE7ED] dark:border-[#2E2B35] text-xs font-medium text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-between">
                <span>Instant rationale</span>
                <span>Score calculation</span>
              </div>
            </div>
          </div>

        </div>

        {/* Secondary Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#1F1D24]">
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-1.5">
              5 Input Methods
            </h4>
            <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
              Upload PDF lecture slides, search syllabus topics, paste raw notes, or upload past question papers for instant analysis.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#1F1D24]">
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center mb-4">
              <Languages className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-1.5">
              Tanglish & English Explanations
            </h4>
            <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
              Struggling with dense English jargon? Toggle bilingual Tanglish summaries to grasp hard concepts quickly in conversational terms.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#1F1D24]">
            <div className="w-10 h-10 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] flex items-center justify-center mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-1.5">
              Question Bank Frequency Trends
            </h4>
            <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
              Identifies which questions repeated in Nov/Dec or Apr/May exam cycles so you prioritize high-probability questions first.
            </p>
          </div>

        </div>

      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-[#FAF9F6] dark:bg-[#1B1921] border-y border-[#EAE7ED] dark:border-[#2E2B35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-semibold tracking-wider uppercase text-[#7651A8] dark:text-[#D4C3EF] mb-2">
              Workflow
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#25232A] dark:text-[#FFFFFF]">
              How StudyMate AI Works in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] relative">
              <div className="text-2xl font-bold text-[#7651A8] mb-3">01</div>
              <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-2">Input Your Content</h4>
              <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
                Upload a lecture PDF, paste professor notes, or type your subject and unit topic name.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] relative">
              <div className="text-2xl font-bold text-[#7651A8] mb-3">02</div>
              <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-2">AI Analyzes & Synthesizes</h4>
              <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
                Gemini 3.8 Flash extracts core definitions, technical keywords, formulas, and recurring exam patterns.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] relative">
              <div className="text-2xl font-bold text-[#7651A8] mb-3">03</div>
              <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-2">Get Structured Answers</h4>
              <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
                Review 2-mark definitions and 8-part 16-mark answers complete with flowchart schematics and exam examples.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1F1D24] p-6 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] relative">
              <div className="text-2xl font-bold text-[#5C9E75] mb-3">04</div>
              <h4 className="text-base font-bold text-[#25232A] dark:text-white mb-2">Revise & Download</h4>
              <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] leading-relaxed">
                Test yourself with interactive flashcards, practice quizzes, and download printable PDFs for offline study.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* College Student Benefits */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold tracking-wider uppercase text-[#7651A8] dark:text-[#D4C3EF] mb-2">
              Tailored For College Life
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#25232A] dark:text-white mb-6">
              Why College Students Score Higher with StudyMate AI
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <CheckCircle className="w-5 h-5 text-[#5C9E75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#25232A] dark:text-white">Strict University Rubric Alignment</h4>
                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] mt-0.5">
                    Evaluators look for specific headings, definitions, and neat block diagrams. Our 8-part 16-mark layout mirrors the official university evaluation key.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle className="w-5 h-5 text-[#5C9E75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#25232A] dark:text-white">No Hallucinated Exam Claims</h4>
                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] mt-0.5">
                    Strict grounding ensures questions and answers reflect genuine academic facts and actual question paper evidence.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle className="w-5 h-5 text-[#5C9E75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#25232A] dark:text-white">Offline Study PDF Downloads</h4>
                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] mt-0.5">
                    One-click generate professional PDF study notes to read while commuting on the college bus or in the library without screen fatigue.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle className="w-5 h-5 text-[#5C9E75] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#25232A] dark:text-white">Tanglish Mode for Quick Clarification</h4>
                  <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] mt-0.5">
                    Quickly understand tricky engineering definitions with Tamil explanations while retaining English technical keywords for exam papers.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={onGetStarted}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#7651A8] hover:bg-[#644291] rounded-xl shadow-sm transition-all"
              >
                Launch Study Workspace
              </button>
            </div>
          </div>

          <div className="bg-[#FAF9F6] dark:bg-[#1F1D24] p-8 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35]">
            <h3 className="text-lg font-bold text-[#25232A] dark:text-white mb-4">
              What Students Say
            </h3>
            <div className="space-y-6">
              <div className="p-4 bg-white dark:bg-[#16151A] rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35]">
                <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] italic">
                  "Before StudyMate, I used to read 80-page PPTs the night before exams and forget everything. Generating the 8-part 16-mark answers for Database Management Systems helped me score an S grade (9.2 GPA)!"
                </p>
                <div className="mt-3 text-xs font-semibold text-[#25232A] dark:text-white flex items-center justify-between">
                  <span>Karthik S. · 3rd Year CSE</span>
                  <span className="text-[#7651A8]">Anna University</span>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-[#16151A] rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35]">
                <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] italic">
                  "The Tanglish explanation mode made Deadlock Banker\'s Algorithm and Semaphore synchronization make sense in 5 minutes. The flashcards are a lifesaver for 2-mark definitions."
                </p>
                <div className="mt-3 text-xs font-semibold text-[#25232A] dark:text-white flex items-center justify-between">
                  <span>Priya V. · 2nd Year IT</span>
                  <span className="text-[#7651A8]">PSG Tech</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 bg-[#7651A8] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Ace Your Upcoming Semester Exams?
          </h2>
          <p className="text-base sm:text-lg text-[#EEE7F7] max-w-2xl mx-auto">
            Upload your college notes or pick any topic to generate exam-ready 2-mark and 16-mark answers right now.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-3.5 text-sm font-bold text-[#7651A8] bg-white rounded-xl hover:bg-[#FAF9F6] shadow-md transition-all active:scale-98"
            >
              Start Studying Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
