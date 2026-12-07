import { useCallback, useState } from 'react';
import { RESUME_PATH } from '../data/portfolioData';

export function useResumeDownload() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    setIsChecking(true);
    try {
      const response = await fetch(RESUME_PATH, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = RESUME_PATH;
        link.download = 'Indhusree_M_Resume.pdf';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
      setIsResumeModalOpen(true);
    } catch {
      setIsResumeModalOpen(true);
    } finally {
      setIsChecking(false);
    }
  }, []);

  return {
    isResumeModalOpen,
    setIsResumeModalOpen,
    isChecking,
    handleDownloadResume,
  };
}
