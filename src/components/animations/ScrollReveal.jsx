import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal animates children into view once scrolled into the viewport.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  variant = 'slide',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    variant === 'image'
      ? 'opacity-0 scale-95 translate-y-4'
      : 'opacity-0 translate-y-6';

  const visibleClass = 'opacity-100 scale-100 translate-y-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? visibleClass : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
