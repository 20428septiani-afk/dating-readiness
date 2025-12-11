'use client';

import { useState, useEffect, useCallback } from 'react';

const TEST_DATA_KEY = 'datingReadinessTest';

type Demographics = {
  age: string;
  gender: string;
  relationshipStatus: string;
};

type Answers = Record<string, number>;

type TestData = {
  demographics: Demographics | null;
  answers: Answers | null;
};

const getInitialState = (): TestData => {
  if (typeof window === 'undefined') {
    return { demographics: null, answers: null };
  }
  try {
    const item = window.localStorage.getItem(TEST_DATA_KEY);
    return item ? JSON.parse(item) : { demographics: null, answers: null };
  } catch (error) {
    console.error('Error reading from localStorage', error);
    return { demographics: null, answers: null };
  }
};

export function useTestStore() {
  const [testData, setTestData] = useState<TestData>(getInitialState);

  useEffect(() => {
    // This effect listens to storage changes from other tabs.
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === TEST_DATA_KEY && e.newValue) {
        setTestData(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const setData = useCallback((data: TestData) => {
    try {
      window.localStorage.setItem(TEST_DATA_KEY, JSON.stringify(data));
      setTestData(data);
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, []);

  const saveDemographics = useCallback((demographics: Demographics) => {
    setData({ ...testData, demographics });
  }, [testData, setData]);

  const saveAnswers = useCallback((answers: Answers) => {
    setData({ ...testData, answers });
  }, [testData, setData]);

  const resetTest = useCallback(() => {
    window.localStorage.removeItem(TEST_DATA_KEY);
    setTestData({ demographics: null, answers: null });
  }, []);

  return {
    ...testData,
    saveDemographics,
    saveAnswers,
    resetTest,
  };
}
