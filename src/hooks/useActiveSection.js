import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const handleTopReset = () => {
      if (window.scrollY < 240) {
        setActiveId('');
      }
    };

    window.addEventListener('scroll', handleTopReset, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveId('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', handleTopReset);
      observer.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
