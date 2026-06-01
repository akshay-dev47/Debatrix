import React, { createContext, useState, useCallback } from 'react';
import { OnlineDebate, OnlineRoom, OnlineParticipant } from '../../services/debates/onlineDebateService';

interface OnlineDebateContextType {
  currentDebate: OnlineDebate | null;
  currentRoom: OnlineRoom | null;
  isJoined: boolean;
  setCurrentDebate: (debate: OnlineDebate) => void;
  setCurrentRoom: (room: OnlineRoom) => void;
  updateRoom: (room: OnlineRoom) => void;
  addParticipant: (participant: OnlineParticipant) => void;
  removeParticipant: (participantId: string) => void;
  leaveRoom: () => void;
  resetDebate: () => void;
}

export const OnlineDebateContext = createContext<OnlineDebateContextType | null>(null);

export const OnlineDebateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentDebate, setCurrentDebate] = useState<OnlineDebate | null>(null);
  const [currentRoom, setCurrentRoom] = useState<OnlineRoom | null>(null);
  const [isJoined, setIsJoined] = useState(false);

  const updateRoom = useCallback((room: OnlineRoom) => {
    setCurrentRoom(room);
  }, []);

  const addParticipant = useCallback(
    (participant: OnlineParticipant) => {
      if (currentRoom) {
        const exists = currentRoom.activeParticipants.some(
          p => p.userId === participant.userId
        );
        if (!exists) {
          setCurrentRoom({
            ...currentRoom,
            activeParticipants: [...currentRoom.activeParticipants, participant],
          });
        }
      }
    },
    [currentRoom]
  );

  const removeParticipant = useCallback(
    (participantId: string) => {
      if (currentRoom) {
        setCurrentRoom({
          ...currentRoom,
          activeParticipants: currentRoom.activeParticipants.filter(
            p => p.userId !== participantId
          ),
        });
      }
    },
    [currentRoom]
  );

  const leaveRoom = useCallback(() => {
    setCurrentDebate(null);
    setCurrentRoom(null);
    setIsJoined(false);
  }, []);

  const resetDebate = useCallback(() => {
    setCurrentDebate(null);
    setCurrentRoom(null);
    setIsJoined(false);
  }, []);

  // Update isJoined when currentRoom changes
  React.useEffect(() => {
    setIsJoined(currentRoom !== null);
  }, [currentRoom]);

  return (
    <OnlineDebateContext.Provider
      value={{
        currentDebate,
        currentRoom,
        isJoined,
        setCurrentDebate,
        setCurrentRoom,
        updateRoom,
        addParticipant,
        removeParticipant,
        leaveRoom,
        resetDebate,
      }}
    >
      {children}
    </OnlineDebateContext.Provider>
  );
};
