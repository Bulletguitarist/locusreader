import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'locus_reader_v2';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function usePersistence() {
  const saved = loadState();

  const [scrollDepth, setScrollDepth] = useState(saved?.scrollDepth || 0);
  const [simplifiedWords, setSimplifiedWords] = useState(new Set(saved?.simplifiedWords || []));
  const [reviewData, setReviewData] = useState(saved?.reviewData || []);
  const [totalAdaptations, setTotalAdaptations] = useState(saved?.totalAdaptations || 0);

  const persistScroll = useCallback((depth) => {
    setScrollDepth(depth);
  }, []);

  const persistSimplified = useCallback((word) => {
    setSimplifiedWords(prev => {
      const next = new Set(prev);
      next.add(word);
      return next;
    });
  }, []);

  const addReviewItem = useCallback((term, context) => {
    setReviewData(prev => {
      if (prev.find(r => r.term === term)) return prev;
      return [...prev, { term, context, timestamp: Date.now() }];
    });
    setTotalAdaptations(prev => prev + 1);
  }, []);

  const clearSession = useCallback(() => {
    setScrollDepth(0);
    setSimplifiedWords(new Set());
    setReviewData([]);
    setTotalAdaptations(0);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Auto-save on change
  useEffect(() => {
    saveToStorage({
      scrollDepth,
      simplifiedWords: [...simplifiedWords],
      reviewData,
      totalAdaptations,
      savedAt: Date.now(),
    });
  }, [scrollDepth, simplifiedWords, reviewData, totalAdaptations]);

  return {
    scrollDepth,
    simplifiedWords,
    reviewData,
    totalAdaptations,
    persistScroll,
    persistSimplified,
    addReviewItem,
    clearSession,
  };
}
