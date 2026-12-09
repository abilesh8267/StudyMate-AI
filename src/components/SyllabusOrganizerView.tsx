import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Layers, 
  BookOpen, 
  CheckCircle, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Folder
} from 'lucide-react';
import { SyllabusData, SyllabusUnit } from '../types';

interface SyllabusOrganizerViewProps {
  syllabus: SyllabusData;
  onBack: () => void;
  onSelectTopic: (topic: string, unit: string) => void;
}

export const SyllabusOrganizerView: React.FC<SyllabusOrganizerViewProps> = ({
  syllabus,
  onBack,
  onSelectTopic,
}) => {
  const [expandedUnits, setExpandedUnits] = useState<Record<number, boolean>>({ 1: true, 2: true });

  const toggleUnit = (unitNumber: number) => {
    setExpandedUnits(prev => ({ ...prev, [unitNumber]: !prev[unitNumber] }));
  };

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
            <span>{syllabus.courseCode || 'University Curriculum'}</span>
            <span aria-hidden="true">·</span>
            <span>5-Unit Syllabus Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Exam Readiness Tracker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white mt-1">
            {syllabus.courseName}
          </h1>
        </div>
      </div>

      {/* Units List */}
      <div className="space-y-6">
        {syllabus.units?.map((u) => {
          const isOpen = Boolean(expandedUnits[u.unitNumber]);

          return (
            <div
              key={u.unitNumber}
              className="bg-white dark:bg-[#1F1D24] rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden shadow-xs"
            >
              {/* Unit Header Bar */}
              <div
                onClick={() => toggleUnit(u.unitNumber)}
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-[#FAF9F6] dark:hover:bg-[#16151A] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#EEE7F7] dark:bg-[#342D45] text-[#7651A8] dark:text-[#D4C3EF] font-bold text-xs flex items-center justify-center shrink-0">
                    U{u.unitNumber}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF] uppercase tracking-wider block">
                      Unit {u.unitNumber}
                    </span>
                    <h3 className="text-base font-bold text-[#25232A] dark:text-white">
                      {u.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
                    {u.topics?.length || 0} Topics
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#64616A]" /> : <ChevronDown className="w-4 h-4 text-[#64616A]" />}
                </div>
              </div>

              {/* Unit Body */}
              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#EAE7ED] dark:border-[#2E2B35] space-y-4">
                  
                  {/* Topics List */}
                  <div>
                    <h4 className="text-xs font-bold text-[#64616A] dark:text-[#A6A2AE] uppercase tracking-wider mb-2">
                      Syllabus Topics
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {u.topics?.map((topic, tIdx) => (
                        <div
                          key={tIdx}
                          onClick={() => onSelectTopic(topic, `Unit ${u.unitNumber}: ${u.title}`)}
                          className="p-2.5 rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] hover:border-[#7651A8] hover:text-[#7651A8] cursor-pointer text-xs font-medium text-[#3E3A46] dark:text-[#D1CED7] flex items-center justify-between group transition-all"
                        >
                          <span className="truncate pr-2">{topic}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-[#7651A8]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* High Yield Exam Tags */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Probable 2-Mark */}
                    <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
                      <div className="text-xs font-bold text-[#5C9E75] mb-1.5 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>High Probability 2-Mark Questions:</span>
                      </div>
                      <ul className="space-y-1 text-xs text-[#55525D] dark:text-[#B2AEBB] list-disc pl-4">
                        {u.key2MarkTopics?.map((k, i) => (
                          <li key={i}>{k}</li>
                        )) || <li>Core definitions & principles</li>}
                      </ul>
                    </div>

                    {/* Probable 16-Mark */}
                    <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#16151A] border border-[#EAE7ED] dark:border-[#2E2B35]">
                      <div className="text-xs font-bold text-[#7651A8] dark:text-[#D4C3EF] mb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>High Probability 16-Mark Questions:</span>
                      </div>
                      <ul className="space-y-1 text-xs text-[#55525D] dark:text-[#B2AEBB] list-disc pl-4">
                        {u.key16MarkTopics?.map((k, i) => (
                          <li key={i}>{k}</li>
                        )) || <li>Architecture & algorithm diagrams</li>}
                      </ul>
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
