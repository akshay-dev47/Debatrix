import { useContext } from 'react';
import { OnlineDebateContext } from '../contexts/OnlineDebateContext';

export const useOnlineDebate = () => {
  const context = useContext(OnlineDebateContext);

  if (!context) {
    throw new Error('useOnlineDebate must be used within OnlineDebateProvider');
  }

  return context;
};
