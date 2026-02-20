"use client";
import { useEffect, useMemo, useState } from "react";

type Props = {
  words: string[];
  speed?: number;
  pause?: number;
};

export default function Typewriter({
  words,
  speed = 80,
  pause = 1200,
}: Props) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const currentWord = words[wordIndex];

  const longestWordLength = useMemo(
    () => Math.max(...words.map((w) => w.length)),
    [words]
  );

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!deleting && charIndex < currentWord.length) {
      timeout = setTimeout(
        () => setCharIndex((c) => c + 1),
        speed
      );
    }

    if (!deleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    }

    if (deleting && charIndex > 0) {
      timeout = setTimeout(
        () => setCharIndex((c) => c - 1),
        speed / 2
      );
    }

    if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, currentWord, speed, pause, words.length]);

  return (
    <span
      className="inline-block font-mono"
      style={{ minWidth: `${longestWordLength}ch` }}
    >
      {currentWord.slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
}
