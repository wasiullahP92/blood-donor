import React from 'react';

/**
 * SplitText reveals text word-by-word without clipping tall scripts (such as Urdu Nastaliq).
 */
export function SplitText({ text, highlightWord = '', className = '', delayStep = 45 }) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?۔]/g, '');
        const isHighlighted =
          highlightWord && cleanWord.toLowerCase() === highlightWord.toLowerCase();

        return (
          <span
            key={`${word}-${index}`}
            className={`animate-split-word me-[0.26em] last:me-0 ${
              isHighlighted ? 'text-[#DC2626]' : ''
            }`}
            style={{ animationDelay: `${index * delayStep}ms` }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
