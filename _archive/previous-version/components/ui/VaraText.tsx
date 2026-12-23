'use client';

import { useEffect, useRef, useState } from 'react';

export default function VaraText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [Vara, setVara] = useState<any>(null);

  useEffect(() => {
    // Dynamically import Vara only on client side
    import('vara').then((module) => {
      setVara(() => module.default);
    });
  }, []);

  useEffect(() => {
    if (!Vara || !containerRef.current) return;

    // Clear previous content
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    try {
      const vara = new Vara(
        '#vara-container',
        'https://cdn.jsdelivr.net/npm/vara@1.4.0/fonts/Satisfy/SatisfySL.json',
        [
          {
            text: 'Full Stack Developer',
            fontSize: 32,
            strokeWidth: 1.5,
            color: '#667eea',
            duration: 2000,
            textAlign: 'center',
          },
        ]
      );

      return () => {
        if (containerRef.current) {
          containerRef.current.innerHTML = '';
        }
      };
    } catch (error) {
      console.error('Vara initialization error:', error);
    }
  }, [Vara]);

  return (
    <div
      id="vara-container"
      ref={containerRef}
      className="w-full max-w-lg mx-auto"
      style={{ minHeight: '60px' }}
    />
  );
}
