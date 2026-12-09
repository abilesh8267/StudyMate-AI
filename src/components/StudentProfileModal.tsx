import React, { useState } from 'react';
import { X, User, LogOut, Save, Award, Check, BookOpen } from 'lucide-react';
import { StudentUser } from '../types';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: StudentUser;
  onUpdateUser: (updated: StudentUser) => void;
  onLogout: () => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onLogout,
}) => {
  const [name, setName] = useState(user.name);
  const [college, setCollege] = useState(user.college);
  const [department, setDepartment] = useState(user.department);
  const [year, setYear] = useState(user.year);
  const [semester, setSemester] = useState(user.semester);
  const [targetGpa, setTargetGpa] = useState(user.targetGpa);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: StudentUser = {
      ...user,
      name,
      college,
      department,
      year,
      semester,
      targetGpa,
    };
    onUpdateUser(updated);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#1F1D24] rounded-3xl shadow-2xl border border-[#EAE7ED] dark:border-[#2E2B35] overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-[#64616A] hover:bg-[#FAF9F6] dark:hover:bg-[#25232A] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#7651A8] text-white flex items-center justify-center text-xl font-bold">
            {name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#25232A] dark:text-white">
              Student Profile
            </h2>
            <p className="text-xs text-[#64616A] dark:text-[#A6A2AE]">
              {user.email}
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-[#5C9E75] flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Profile details updated successfully!</span>
          </div>
        )}

        {/* Edit Form */}
        <form onSubmit={handleSave} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
              College / University
            </label>
            <input
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Current Semester
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Academic Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#25232A] dark:text-[#F3F2F5] mb-1">
                Target GPA / Grade
              </label>
              <input
                type="text"
                value={targetGpa}
                onChange={(e) => setTargetGpa(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#EAE7ED] dark:border-[#2E2B35] bg-[#FAF9F6] dark:bg-[#16151A] text-[#25232A] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#7651A8]"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-[#EAE7ED] dark:border-[#2E2B35]">
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#7651A8] hover:bg-[#644291] active:scale-95 rounded-xl shadow-xs transition-all flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
