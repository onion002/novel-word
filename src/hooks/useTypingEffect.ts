import { useState, useEffect, useRef } from 'react';

export function useTypingEffect(text: string, speed: number = 50) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTyping = () => {
    if (currentIndex < text.length) {
      setIsTyping(true);
    }
  };

  const stopTyping = () => {
    setIsTyping(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTyping = () => {
    stopTyping();
    setDisplayedText('');
    setCurrentIndex(0);
  };

  const addCharacter = () => {
    if (currentIndex < text.length) {
      setDisplayedText(prev => prev + text[currentIndex]);
      setCurrentIndex(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (isTyping && currentIndex < text.length) {
      intervalRef.current = setInterval(() => {
        addCharacter();
      }, speed);
    } else {
      setIsTyping(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTyping, currentIndex, text, speed]);

  useEffect(() => {
    resetTyping();
  }, [text]);

  return {
    displayedText,
    isTyping,
    startTyping,
    stopTyping,
    resetTyping,
    progress: text.length > 0 ? (currentIndex / text.length) * 100 : 0
  };
}