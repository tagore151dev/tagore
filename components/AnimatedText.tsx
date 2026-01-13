'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import SplitType from 'split-type';

interface AnimatedTextProps {
  children: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export default function AnimatedText({ 
  children, 
  className = '', 
  delay = 0,
  as: Component = 'p' 
}: AnimatedTextProps) {
  const textRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitType(textRef.current, { 
      types: 'words,chars',
      tagName: 'span'
    });

    gsap.fromTo(
      split.chars,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.02,
        delay,
        ease: 'power2.out',
      }
    );

    return () => {
      split.revert();
    };
  }, [delay]);

  return (
    <Component ref={textRef as any} className={className}>
      {children}
    </Component>
  );
}
