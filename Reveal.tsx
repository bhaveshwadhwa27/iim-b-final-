import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'slide-right' | 'slide-up' | 'jump-left' | 'jump-right';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  as?: 'div' | 'h2' | 'p' | 'article';
}

export function Reveal({
  children,
  variant = 'slide-up',
  delayMs = 0,
  className = '',
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === 'slide-right'
      ? 'reveal-slide-right'
      : variant === 'jump-left'
        ? 'reveal-jump-left'
        : variant === 'jump-right'
          ? 'reveal-jump-right'
          : 'reveal-slide-up';

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-base ${variantClass} ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
