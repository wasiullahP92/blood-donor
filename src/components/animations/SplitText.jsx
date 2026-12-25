import React from 'react';

/**
 * SplitText reveals text word-by-word with a smooth upward mask transition.
 */
export function SplitText({ text, highlightWord = '', className = '', delayStep = 65 }) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isHighlighted =
          highlightWord && cleanWord.toLowerCase() === highlightWord.toLowerCase();

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
            <span
              className={`animate-split-word ${isHighlighted ? 'text-[#D62839]' : ''}`}
              style={{ animationDelay: `${index * delayStep}ms` }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </span>
  );
}
