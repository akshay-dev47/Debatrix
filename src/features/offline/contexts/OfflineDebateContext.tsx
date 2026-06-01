import React, { createContext, useState, useCallback } from 'react';
import { OfflineDebate, OfflineDebateState } from '../../services/debates/offlineDebateService';

interface OfflineDebateContextType {
  state: OfflineDebateState;
  setCurrentDebate: (debate: OfflineDebate) => void;
  setCurrentRound: (round: number) => void;
  setCurrentSide: (side: 'proposition' | 'opposition') => void;
  setCurrentSpeakerIdx: (idx: number) => void;
  setTimeLeft: (time: number) => void;
  setIsRunning: (running: boolean) => void;
  setDebateEnded: (ended: boolean) => void;
  setWinner: (winner: 'proposition' | 'opposition' | null) => void;
  resetDebate: () => void;
}

const initialState: OfflineDebateState = {
  currentDebate: null,
  currentRound: 1,
  currentSide: 'proposition',
  currentSpeakerIdx: 0,
  timeLeft: 0,
  isRunning: false,
  debateEnded: false,
  winner: null,
};

export const OfflineDebateContext = createContext<OfflineDebateContextType | null>(null);

export const OfflineDebateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<OfflineDebateState>(initialState);

  const setCurrentDebate = useCallback((debate: OfflineDebate) => {
    setState(prev => ({ ...prev, currentDebate: debate }));
  }, []);

  const setCurrentRound = useCallback((round: number) => {
    setState(prev => ({ ...prev, currentRound: round }));
  }, []);

  const setCurrentSide = useCallback((side: 'proposition' | 'opposition') => {
    setState(prev => ({ ...prev, currentSide: side }));
  }, []);

  const setCurrentSpeakerIdx = useCallback((idx: number) => {
    setState(prev => ({ ...prev, currentSpeakerIdx: idx }));
  }, []);

  const setTimeLeft = useCallback((time: number) => {
    setState(prev => ({ ...prev, timeLeft: time }));
  }, []);

  const setIsRunning = useCallback((running: boolean) => {
    setState(prev => ({ ...prev, isRunning: running }));
  }, []);

  const setDebateEnded = useCallback((ended: boolean) => {
    setState(prev => ({ ...prev, debateEnded: ended }));
  }, []);

  const setWinner = useCallback((winner: 'proposition' | 'opposition' | null) => {
    setState(prev => ({ ...prev, winner }));
  }, []);

  const resetDebate = useCallback(() => {
    setState(initialState);
  }, []);

  return (
    <OfflineDebateContext.Provider
      value={{
        state,
        setCurrentDebate,
        setCurrentRound,
        setCurrentSide,
        setCurrentSpeakerIdx,
        setTimeLeft,
        setIsRunning,
        setDebateEnded,
        setWinner,
        resetDebate,
      }}
    >
      {children}
    </OfflineDebateContext.Provider>
  );
};
