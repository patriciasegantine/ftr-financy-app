import { useEffect, useRef, useState } from "react";

// CSS cannot tell when a sticky element is stuck, so a marker sits just above
// it: once the marker has scrolled past the top, the element is stuck.
export function useIsStuck() {
  const markerRef = useRef<HTMLDivElement>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return { markerRef, isStuck };
}
