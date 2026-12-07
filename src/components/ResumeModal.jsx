import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_PATH } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const mailtoResumeRequest = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    'Resume Request - Indhusree M'
  )}&body=${encodeURIComponent(
    'Hi Indhusree,\n\nI visited your portfolio and would like to request a copy of your latest resume.\n\nBest regards,'
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#010C0C]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-3xl glass-navy border border-[#0A7075] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#274D60]/70 border border-[#0A7075] flex items-center justify-center text-[#0C969C]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-[#ECF7F8]"
                  >
                    Resume File Not Uploaded Yet
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="w-8 h-8 rounded-lg bg-[#032F30] border border-[#0A7075] text-[#9EC3D2] hover:text-[#ECF7F8] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#D8EFF4]/85 leading-relaxed">
              No PDF file was found at{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#031716] text-[#6BA3BE] text-xs">
                public{RESUME_PATH}
              </code>
              . Add your official resume PDF there to enable direct one-click downloads.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={mailtoResumeRequest}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#031716] bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] hover:from-[#6BA3BE] hover:to-[#0C969C]"
              >
                <Mail className="w-4 h-4" />
                <span>Request via Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#9EC3D2] hover:text-[#ECF7F8] bg-[#032F30] border border-[#0A7075] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
