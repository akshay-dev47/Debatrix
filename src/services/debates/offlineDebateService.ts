// Offline Debate Service
// Handles all offline debate logic (creating debates, managing timers, etc.)

export interface Participant {
  name: string;
  role: string;
}

export interface OfflineDebate {
  id: string;
  topic: string;
  format: 'parliamentary' | 'oxford' | 'lincoln-douglas';
  timePerTurn: number;
  rounds: number;
  proposition: Participant[];
  opposition: Participant[];
  createdAt: Date;
  status: 'setup' | 'active' | 'completed';
}

export interface OfflineDebateState {
  currentDebate: OfflineDebate | null;
  currentRound: number;
  currentSide: 'proposition' | 'opposition';
  currentSpeakerIdx: number;
  timeLeft: number;
  isRunning: boolean;
  debateEnded: boolean;
  winner: 'proposition' | 'opposition' | null;
}

// Create offline debate
export const createOfflineDebate = (
  topic: string,
  format: string,
  timePerTurn: number,
  rounds: number,
  propositionParticipants: string[],
  oppositionParticipants: string[]
): OfflineDebate => {
  return {
    id: `offline-${Date.now()}`,
    topic,
    format: format as any,
    timePerTurn,
    rounds,
    proposition: propositionParticipants.map(name => ({ name, role: 'Proposer' })),
    opposition: oppositionParticipants.map(name => ({ name, role: 'Opposer' })),
    createdAt: new Date(),
    status: 'setup',
  };
};

// Start debate timer
export const startDebateTimer = (totalSeconds: number) => {
  return {
    totalTime: totalSeconds,
    remainingTime: totalSeconds,
    isRunning: true,
    startedAt: new Date(),
  };
};

// Pause/Resume
export const toggleTimer = (isRunning: boolean) => {
  return !isRunning;
};

// Get next speaker
export const getNextSpeaker = (
  participants: Participant[],
  currentIndex: number
): { speaker: Participant; index: number } => {
  const nextIndex = (currentIndex + 1) % participants.length;
  return {
    speaker: participants[nextIndex],
    index: nextIndex,
  };
};

// Get next round
export const getNextRound = (currentRound: number, totalRounds: number): number => {
  return currentRound < totalRounds ? currentRound + 1 : currentRound;
};

// Switch sides
export const switchSide = (
  currentSide: 'proposition' | 'opposition'
): 'proposition' | 'opposition' => {
  return currentSide === 'proposition' ? 'opposition' : 'proposition';
};

// End debate and determine winner
export const endDebate = (
  proposition: Participant[],
  opposition: Participant[],
  winner: 'proposition' | 'opposition'
): { winner: string; loser: string } => {
  const winnerName = winner === 'proposition' ? 'Proposition' : 'Opposition';
  const loserName = winner === 'proposition' ? 'Opposition' : 'Proposition';
  
  return {
    winner: winnerName,
    loser: loserName,
  };
};
