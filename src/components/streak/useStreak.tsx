import { useState, useCallback } from "react";

export interface UseStreakReturn {
  streak: number;
  showCelebration: boolean;
  onCorrectAnswer: () => void;
  onIncorrectAnswer: () => void;
  resetStreak: () => void;
  hideCelebration: () => void;
}

export function useStreak(): UseStreakReturn {
  const [streak, setStreak] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const onCorrectAnswer = useCallback(() => {
    setStreak(prevStreak => {
      const newStreak = prevStreak + 1;
      
      // Check if celebrations are enabled
      const celebrationEnabled = localStorage.getItem('streakCelebrationEnabled') !== 'false';
      
      // Show celebration for streaks of 3, 5, 7, 10, and then every 5 (only if enabled)
      if (celebrationEnabled && (newStreak === 3 || newStreak === 5 || newStreak === 7 || newStreak === 10 || (newStreak > 10 && newStreak % 5 === 0))) {
        setShowCelebration(true);
      }
      
      return newStreak;
    });
  }, []);

  const onIncorrectAnswer = useCallback(() => {
    setStreak(0);
  }, []);

  const resetStreak = useCallback(() => {
    setStreak(0);
    setShowCelebration(false);
  }, []);

  const hideCelebration = useCallback(() => {
    setShowCelebration(false);
  }, []);

  return {
    streak,
    showCelebration,
    onCorrectAnswer,
    onIncorrectAnswer,
    resetStreak,
    hideCelebration
  };
}