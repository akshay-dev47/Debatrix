// Online Debate Service
// Handles online debate logic (room creation, participants, etc.)

export interface OnlineParticipant {
  userId: string;
  userName: string;
  email: string;
  isMuted: boolean;
  isVideoOn: boolean;
  isActive: boolean;
}

export interface OnlineDebate {
  debateId: string;
  roomCode: string;
  topic: string;
  format: string;
  createdBy: string;
  participants: OnlineParticipant[];
  createdAt: Date;
  status: 'setup' | 'active' | 'paused' | 'completed';
}

export interface OnlineRoom {
  roomCode: string;
  debateId: string;
  activeParticipants: OnlineParticipant[];
  currentSpeaker: string | null;
  timerRunning: boolean;
  timerSeconds: number;
}

// Generate unique room code
export const generateRoomCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// Create online debate (to be stored in Firestore)
export const createOnlineDebate = (
  topic: string,
  format: string,
  createdBy: string,
  participants: OnlineParticipant[]
): OnlineDebate => {
  return {
    debateId: `online-${Date.now()}`,
    roomCode: generateRoomCode(),
    topic,
    format,
    createdBy,
    participants,
    createdAt: new Date(),
    status: 'setup',
  };
};

// Add participant to room
export const addParticipantToRoom = (
  room: OnlineRoom,
  participant: OnlineParticipant
): OnlineRoom => {
  const exists = room.activeParticipants.some(p => p.userId === participant.userId);
  
  if (!exists) {
    return {
      ...room,
      activeParticipants: [...room.activeParticipants, participant],
    };
  }
  return room;
};

// Remove participant from room
export const removeParticipantFromRoom = (
  room: OnlineRoom,
  participantId: string
): OnlineRoom => {
  return {
    ...room,
    activeParticipants: room.activeParticipants.filter(p => p.userId !== participantId),
  };
};

// Toggle microphone
export const toggleMicrophone = (
  room: OnlineRoom,
  participantId: string,
  mute: boolean
): OnlineRoom => {
  return {
    ...room,
    activeParticipants: room.activeParticipants.map(p =>
      p.userId === participantId ? { ...p, isMuted: mute } : p
    ),
  };
};

// Toggle video
export const toggleVideo = (
  room: OnlineRoom,
  participantId: string,
  videoOn: boolean
): OnlineRoom => {
  return {
    ...room,
    activeParticipants: room.activeParticipants.map(p =>
      p.userId === participantId ? { ...p, isVideoOn: videoOn } : p
    ),
  };
};

// Start/Stop room timer
export const updateRoomTimer = (
  room: OnlineRoom,
  isRunning: boolean,
  seconds: number
): OnlineRoom => {
  return {
    ...room,
    timerRunning: isRunning,
    timerSeconds: seconds,
  };
};

// Set current speaker
export const setCurrentSpeaker = (
  room: OnlineRoom,
  participantId: string | null
): OnlineRoom => {
  return {
    ...room,
    currentSpeaker: participantId,
  };
};

// Get participant by ID
export const getParticipant = (room: OnlineRoom, participantId: string): OnlineParticipant | undefined => {
  return room.activeParticipants.find(p => p.userId === participantId);
};

// Get active participants count
export const getActiveParticipantsCount = (room: OnlineRoom): number => {
  return room.activeParticipants.filter(p => p.isActive).length;
};
