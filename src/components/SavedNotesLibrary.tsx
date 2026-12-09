import React, { useState } from 'react';
import { 
  Search, 
  Bookmark, 
  BookmarkCheck, 
  Trash2, 
  Download, 
  ExternalLink, 
  FileText, 
  Calendar, 
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';
import { SavedMaterial } from '../types';
import { export2MarkAnswersToPDF, export16MarkAnswerToPDF, exportImportantPointsToPDF } from '../utils/pdfGenerator';

interface SavedNotesLibraryProps {
  materials: SavedMaterial[];
  onOpenMaterial: (material: SavedMaterial) => void;
  onDeleteMaterial: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onNewGeneration: () => void;
}

export const SavedNotesLibrary: React.FC<SavedNotesLibraryProps> = ({
  materials,
  onOpenMaterial,
  onDeleteMaterial,
  onToggleBookmark,
  onNewGeneration,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  // Extract unique subjects
  const subjects = Array.from(new Set(materials.map(m => m.subject).filter(Boolean)));

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = 
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.unit.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSubject = selectedSubject === 'all' || m.subject === selectedSubject;
    const matchesType = selectedType === 'all' || m.type === selectedType;
    const matchesBookmark = !bookmarksOnly || m.isBookmarked;

    return matchesSearch && matchesSubject && matchesType && matchesBookmark;
  });

  const handleDownload = (m: SavedMaterial, e: React.MouseEvent) => {
    e.stopPropagation();
    if (m.type === '2-mark') {
      export2MarkAnswersToPDF(m.title, m.subject, m.data);
    } else if (m.type === '16-mark') {
      export16MarkAnswerToPDF(m.title, m.subject, m.data);
    } else if (m.type === 'important-points') {
      exportImportantPointsToPDF(m.title, m.data);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#EAE7ED] dark:border-[#2E2B35]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#25232A] dark:text-white">
            Saved Notes & Materials
          </h1>
          <p className="text-xs sm:text-sm text-[#64616A] dark:text-[#A6A2AE] mt-1">
            Browse, search, and download your synthesized 2-mark and 16-mark semester answer sheets
          </p>
        </div>

        <button
          onClick={onNewGeneration}
          className="px-4 py-2 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-95 rounded-xl shadow-xs transition-all flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>New Study Material</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-8">
        
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#A6A2AE] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved topics, subjects, or units..."
            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#1F1D24] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
          />
        </div>

        {/* Subject Filter */}
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="w-full md:w-48 px-3 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#1F1D24] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
        >
          <option value="all">All Subjects</option>
          {subjects.map((sub, i) => (
            <option key={i} value={sub}>{sub}</option>
          ))}
        </select>

        {/* Type Filter */}
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="w-full md:w-44 px-3 py-2.5 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-white dark:bg-[#1F1D24] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
        >
          <option value="all">All Material Types</option>
          <option value="2-mark">2-Mark Answers</option>
          <option value="16-mark">16-Mark Answers</option>
          <option value="important-points">Important Points</option>
          <option value="revision">Smart Revision</option>
          <option value="analysis">Question Bank Analysis</option>
        </select>

        {/* Bookmarks Toggle */}
        <button
          onClick={() => setBookmarksOnly(!bookmarksOnly)}
          className={`w-full md:w-auto px-4 py-2.5 text-xs font-semibold rounded-xl border transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
            bookmarksOnly
              ? 'bg-[#EEE7F7] dark:bg-[#342D45] border-[#7651A8] text-[#7651A8] dark:text-[#D4C3EF]'
              : 'border-[#EAE7ED] dark:border-[#2E2B35] text-[#64616A] dark:text-[#A6A2AE]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Bookmarked</span>
        </button>

      </div>

      {/* Materials Grid */}
      {filteredMaterials.length === 0 ? (
        <div className="text-center py-16 bg-[#FAF9F6] dark:bg-[#1F1D24] rounded-3xl border border-[#EAE7ED] dark:border-[#2E2B35] p-8">
          <FileText className="w-10 h-10 text-[#A6A2AE] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-1">
            No notes found
          </h3>
          <p className="text-xs text-[#64616A] dark:text-[#A6A2AE] mb-4">
            Try adjusting your search terms or generate a fresh set of exam answers.
          </p>
          <button
            onClick={onNewGeneration}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#7651A8] rounded-xl hover:bg-[#644291]"
          >
            Upload Notes Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenMaterial(item)}
              className="bg-white dark:bg-[#1F1D24] p-5 rounded-2xl border border-[#EAE7ED] dark:border-[#2E2B35] hover:border-[#7651A8] dark:hover:border-[#7651A8] shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Card Top Metadata */}
                <div className="flex items-center justify-between text-xs text-[#64616A] dark:text-[#A6A2AE] mb-2.5">
                  <span className="font-semibold text-[#7651A8] dark:text-[#D4C3EF] truncate max-w-[180px]">
                    {item.subject}
                  </span>
                  <span className="capitalize text-[11px] bg-[#FAF9F6] dark:bg-[#25232A] px-2 py-0.5 rounded-md border border-[#EAE7ED] dark:border-[#2E2B35]">
                    {item.type}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-base font-bold text-[#25232A] dark:text-white mb-2 leading-snug group-hover:text-[#7651A8] transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs text-[#55525D] dark:text-[#B2AEBB] mb-4 line-clamp-1">
                  {item.unit}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-[#EAE7ED] dark:border-[#2E2B35] flex items-center justify-between">
                <div className="text-[11px] text-[#A6A2AE] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>

                <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(item.id);
                    }}
                    title="Bookmark"
                    className="p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A]"
                  >
                    {item.isBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-[#7651A8] fill-current" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>

                  {(item.type === '2-mark' || item.type === '16-mark' || item.type === 'important-points') && (
                    <button
                      onClick={(e) => handleDownload(item, e)}
                      title="Download PDF"
                      className="p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A]"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteMaterial(item.id);
                    }}
                    title="Delete"
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
