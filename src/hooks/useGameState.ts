import { useState, useCallback } from "react";
import type { ProgrammingLanguage } from "@/components/LanguageSelector";

export interface GameState {
  xp: number;
  streak: number;
  level: number;
  completedQuestions: string[];
  topicProgress: Record<string, number>;
  dailyQuestsDone: number;
  lastPlayedDate: string;
  language: ProgrammingLanguage;
}

const INITIAL_STATE: GameState = {
  xp: 0,
  streak: 1,
  level: 1,
  completedQuestions: [],
  topicProgress: {},
  dailyQuestsDone: 0,
  lastPlayedDate: new Date().toISOString().split("T")[0],
  language: "python",
};

const STORAGE_KEY = "codequest-game-state";

function loadState(): GameState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const state = JSON.parse(saved) as GameState;
      const today = new Date().toISOString().split("T")[0];
      if (state.lastPlayedDate !== today) {
        state.dailyQuestsDone = 0;
        state.lastPlayedDate = today;
      }
      if (!state.language) state.language = "python";
      return state;
    }
  } catch {}
  return INITIAL_STATE;
}

function saveState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useGameState() {
  const [state, setState] = useState<GameState>(loadState);

  const addXP = useCallback((amount: number) => {
    setState((prev) => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 100) + 1;
      const next = { ...prev, xp: newXP, level: newLevel };
      saveState(next);
      return next;
    });
  }, []);

  const completeQuestion = useCallback((questionId: string, topicId: string, correct: boolean) => {
    setState((prev) => {
      if (prev.completedQuestions.includes(questionId)) return prev;
      const xpGain = correct ? 20 : 5;
      const newXP = prev.xp + xpGain;
      const newLevel = Math.floor(newXP / 100) + 1;
      const topicProgress = { ...prev.topicProgress };
      topicProgress[topicId] = (topicProgress[topicId] || 0) + 1;
      const next: GameState = {
        ...prev,
        xp: newXP,
        level: newLevel,
        completedQuestions: [...prev.completedQuestions, questionId],
        topicProgress,
        dailyQuestsDone: prev.dailyQuestsDone + 1,
      };
      saveState(next);
      return next;
    });
  }, []);

  const setLanguage = useCallback((language: ProgrammingLanguage) => {
    setState((prev) => {
      const next = { ...prev, language };
      saveState(next);
      return next;
    });
  }, []);

  const incrementStreak = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, streak: prev.streak + 1 };
      saveState(next);
      return next;
    });
  }, []);

  return { state, addXP, completeQuestion, incrementStreak, setLanguage };
}
