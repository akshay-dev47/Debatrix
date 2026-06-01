import { useContext } from 'react';
import { OfflineDebateContext } from '../contexts/OfflineDebateContext';

export const useOfflineDebate = () => {
  const context = useContext(OfflineDebateContext);

  if (!context) {
    throw new Error(
      'useOfflineDebate must be used within OfflineDebateProvider'
    );
  }

  return context;
};
