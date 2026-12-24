import { useEffect, useState } from 'react';

export function useTypewriter(words = [], options = {}) {
  const {
    typeSpeed = 75,
    deleteSpeed = 42,
    pauseDelay = 1900,
  } = options;

  const fallback = words[0] ?? '';
  const [displayText, setDisplayText] = useState(fallback);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length <= 1) {
      setDisplayText(fallback);
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText(fallback);
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    let timer;

    if (!isDeleting && displayText === currentWord) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, displayText.length - 1)
        : currentWord.slice(0, displayText.length + 1);

      timer = window.setTimeout(
        () => setDisplayText(nextText),
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex, words, fallback, typeSpeed, deleteSpeed, pauseDelay]);

  return displayText;
}
