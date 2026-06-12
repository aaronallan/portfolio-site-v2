import { useState, useEffect, useRef } from 'react';

interface TypedTextProps {
  /** The string to animate */
  text: string;
  /** Milliseconds between each character */
  delay?: number;
  /** Milliseconds to wait before typing begins */
  startDelay?: number;
  /** Show a blinking cursor */
  cursor?: boolean;
  /** Called once the full text has been typed */
  onComplete?: () => void;
}

export default function TypedText({
  text,
  delay = 30,
  startDelay = 0,
  cursor = false,
  onComplete,
}: TypedTextProps) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  // useRef so interval callbacks always read the current index without stale closure
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayed('');
    setDone(false);

    let interval: ReturnType<typeof setInterval>;

    const startTyping = () => {
      interval = setInterval(() => {
        indexRef.current += 1;
        setDisplayed(text.slice(0, indexRef.current));
        if (indexRef.current >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, delay);
    };

    const startTimer =
      startDelay > 0 ? setTimeout(startTyping, startDelay) : (startTyping(), undefined);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [text, delay, startDelay]);

  useEffect(() => {
    if (done) onComplete?.();
  }, [done, onComplete]);

  return (
    <span>
      <span data-testid="typed-text">{displayed}</span>
      {cursor && (
        <span data-testid="typed-cursor" aria-hidden className="typed-cursor">
          |
        </span>
      )}
    </span>
  );
}
