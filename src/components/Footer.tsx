import React from 'react';
import { BookOpen, Heart, Mail, ExternalLink, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#FAF9F6] dark:bg-[#121115] border-t border-[#EAE7ED] dark:border-[#2E2B35] transition-colors py-12 text-[#25232A] dark:text-[#F3F2F5] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-[#EAE7ED] dark:border-[#2E2B35]">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#7651A8] text-white flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                StudyMate <span className="text-[#7651A8]">AI</span>
              </span>
            </div>
            <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] max-w-sm leading-relaxed">
              Study Smart. Remember Better. Score Higher. The premier smart study platform helping college students conquer 2-mark definitions and structured 16-mark answers for university semester examinations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Study Solutions
            </h4>
            <ul className="space-y-1.5 text-xs text-[#64616A] dark:text-[#A6A2AE]">
              <li>2-Mark High Yield Generator</li>
              <li>16-Mark 8-Part Model Answers</li>
              <li>Smart Flashcards & Mnemonics</li>
              <li>Question Bank Frequency Analyzer</li>
              <li>Offline Exam PDF Exporter</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7651A8] dark:text-[#D4C3EF]">
              Support & College Inquiries
            </h4>
            <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] leading-relaxed">
              Have feedback, sample syllabus formats, or department question paper contributions?
            </p>
            <div className="text-xs font-semibold text-[#7651A8] dark:text-[#D4C3EF] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>abilesh8267@gmail.com</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64616A] dark:text-[#A6A2AE]">
          <div>
            © {new Date().getFullYear()} StudyMate AI. Built for college & university engineering students.
          </div>
          <div className="flex items-center gap-4">
            <span>Anna University</span>
            <span>·</span>
            <span>VTU</span>
            <span>·</span>
            <span>JNTU</span>
            <span>·</span>
            <span>Autonomous Colleges</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
