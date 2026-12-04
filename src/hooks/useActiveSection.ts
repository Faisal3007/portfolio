import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home') {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      // If near the very bottom of the page, highlight the last section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? defaultId);
        return;
      }

      let current = sectionIds[0] ?? defaultId;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
