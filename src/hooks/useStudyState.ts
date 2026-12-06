import { useCallback, useEffect, useState } from 'react';
import type { RouteView, StudyState } from '../types';

const STORAGE_KEY = 'oas5073-study-lab-state-v1';
const DEFAULT_MOCK_SECONDS = 4 * 60 * 60; // 4 hours (matching UTP OAS5073 exam)

const DEFAULT_STATE: StudyState = {
  masteredQuestions: [],
  completedTopics: [],
  workingDrafts: {},
  topicNotes: {},
  checkAnswers: {},
  mockWorking: {},
  mockMarks: {},
  mockSubmitted: false,
  mockRemainingSeconds: DEFAULT_MOCK_SECONDS,
  mockDurationSeconds: DEFAULT_MOCK_SECONDS,
  lastVisited: null,
};

function loadInitialState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      masteredQuestions: Array.isArray(parsed.masteredQuestions) ? parsed.masteredQuestions : [],
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      workingDrafts: parsed.workingDrafts && typeof parsed.workingDrafts === 'object' ? parsed.workingDrafts : {},
      topicNotes: parsed.topicNotes && typeof parsed.topicNotes === 'object' ? parsed.topicNotes : {},
      checkAnswers: parsed.checkAnswers && typeof parsed.checkAnswers === 'object' ? parsed.checkAnswers : {},
      mockWorking: parsed.mockWorking && typeof parsed.mockWorking === 'object' ? parsed.mockWorking : {},
      mockMarks: parsed.mockMarks && typeof parsed.mockMarks === 'object' ? parsed.mockMarks : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyState() {
  const [state, setState] = useState<StudyState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [state]);

  const toggleMasteredQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.masteredQuestions.includes(questionId);
      return {
        ...prev,
        masteredQuestions: exists
          ? prev.masteredQuestions.filter((id) => id !== questionId)
          : [...prev.masteredQuestions, questionId],
      };
    });
  }, []);

  const toggleCompletedTopic = useCallback((topicId: string) => {
    setState((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      return {
        ...prev,
        completedTopics: exists
          ? prev.completedTopics.filter((id) => id !== topicId)
          : [...prev.completedTopics, topicId],
      };
    });
  }, []);

  const setWorkingDraft = useCallback((partId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      workingDrafts: { ...prev.workingDrafts, [partId]: text },
    }));
  }, []);

  const setTopicNote = useCallback((topicId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      topicNotes: { ...prev.topicNotes, [topicId]: text },
    }));
  }, []);

  const setCheckAnswer = useCallback((checkId: string, optionIndex: number) => {
    setState((prev) => ({
      ...prev,
      checkAnswers: { ...prev.checkAnswers, [checkId]: optionIndex },
    }));
  }, []);

  const setMockWorking = useCallback((qId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      mockWorking: { ...prev.mockWorking, [qId]: text },
    }));
  }, []);

  const setMockMark = useCallback((qId: string, marks: number) => {
    setState((prev) => ({
      ...prev,
      mockMarks: { ...prev.mockMarks, [qId]: marks },
    }));
  }, []);

  const setMockSubmitted = useCallback((submitted: boolean) => {
    setState((prev) => ({ ...prev, mockSubmitted: submitted }));
  }, []);

  const setMockRemainingSeconds = useCallback((seconds: number) => {
    setState((prev) => ({ ...prev, mockRemainingSeconds: Math.max(0, seconds) }));
  }, []);

  const resetMockExam = useCallback((durationSeconds = DEFAULT_MOCK_SECONDS) => {
    setState((prev) => ({
      ...prev,
      mockWorking: {},
      mockMarks: {},
      mockSubmitted: false,
      mockRemainingSeconds: durationSeconds,
      mockDurationSeconds: durationSeconds,
    }));
  }, []);

  const recordLastVisited = useCallback((route: RouteView, label: string, hash: string) => {
    setState((prev) => {
      if (prev.lastVisited?.hash === hash) return prev;
      return { ...prev, lastVisited: { route, label, hash } };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    state,
    toggleMasteredQuestion,
    toggleCompletedTopic,
    setWorkingDraft,
    setTopicNote,
    setCheckAnswer,
    setMockWorking,
    setMockMark,
    setMockSubmitted,
    setMockRemainingSeconds,
    resetMockExam,
    recordLastVisited,
    resetAllProgress,
  };
}
