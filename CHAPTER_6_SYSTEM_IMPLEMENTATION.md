# CHAPTER 6

# SYSTEM IMPLEMENTATION AND SOURCE CODE EXPLANATION

## 6.1 Introduction

This chapter explains the implementation of Debatrix, an AI assisted digital debate platform developed using a modern React and Firebase based architecture. The purpose of this chapter is to describe how the design specified in the previous chapters has been converted into working source code. It explains the major modules, the flow of data between components, the use of services, and the important code fragments that support the application.

Debatrix is implemented as a single page web application using React, TypeScript, Vite, Tailwind CSS, Firebase Authentication, Cloud Firestore, React Router, Motion animations, Lucide icons, and Jitsi video embedding. React is used to construct the user interface through reusable components. TypeScript improves implementation reliability by defining interfaces for debate rooms, participants, speakers, and debate summaries. Vite is used as the development and build tool. Tailwind CSS is used to create a consistent dark themed interface with gold and red debate-side styling. Firebase is used for authentication, Firestore database storage, and online debate room synchronization.

The implementation follows a feature based architecture. Instead of keeping all pages and logic in one folder, the source code is divided into functional areas such as offline debate, online debate, shared pages, services, authentication, and Firebase integration. This structure makes the application easier to understand because each feature has its own pages, contexts, and hooks. The offline module mainly handles local debate setup, moderation, projector display, timer control, topic selection, and summary generation. The online module handles room creation, joining, live room synchronization, video call embedding, audience display, audience voting, and online summary. The services layer contains reusable business logic such as debate creation, room operations, topic generation, and participant management.

The completed implementation includes authentication guarded routes, offline debate setup, moderator controls, display screen synchronization using session storage, offline summary saving, online room creation using Firestore, real-time online room updates using Firestore snapshots, Jitsi video integration, audience QR sharing, audience voting, and user debate history storage. Some service methods are implemented as helper logic, while a few room service functions still contain TODO comments for future Firestore abstraction. Therefore, the implementation is functional in the core pages, but some service abstractions remain partially implemented.

## 6.2 Project Architecture

The Debatrix project is organized into a feature based source code architecture. This structure separates the application into layers according to responsibility. The features layer contains the user-facing debate pages. The services layer stores reusable debate logic. The authentication layer handles current user state. The Firebase layer initializes backend services. The application layer connects routes, providers, and root components.

The features layer contains the `offline`, `online`, and `shared` feature directories. The offline feature contains pages such as `OfflineSetup.tsx`, `OfflineModeratorView.tsx`, `OfflineDisplayView.tsx`, `OfflineSummary.tsx`, and `TopicRoller.tsx`. These files implement the complete offline debate flow. The online feature contains `onlineLobby.tsx`, `onlineRoom.tsx`, `onlineAudience.tsx`, and `onlineSummary.tsx`, which implement online debate room creation, real-time room control, audience participation, and result declaration. The shared feature contains common pages such as dashboard, landing page, analytics, profile, and authentication page.

The services layer is located inside `src/services/debates`. It contains `offlineDebateService.ts`, `onlineDebateService.ts`, `topicGeneratorService.ts`, and `roomService.ts`. These files separate business logic from visual components. For example, debate creation, topic randomization, participant changes, and room status updates can be handled outside the component tree. This improves maintainability because changes to business logic do not always require changes to the interface.

The authentication layer is implemented using React Context in `AuthContext.tsx`. It listens to Firebase authentication state and exposes the authenticated user to the rest of the application. Protected routes in `routes.tsx` use this context to prevent unauthenticated users from accessing dashboard, offline setup, online lobby, analytics, leaderboard, and profile pages.

The Firebase layer is implemented in `firebase.ts`. It initializes the Firebase application and exports the authentication and Firestore database instances. Other modules import `auth` and `db` from this file instead of initializing Firebase repeatedly. The `userDebates.ts` module builds on this Firebase layer by saving and loading user debate records.

Figure 6.1 Project Source Code Architecture

[SCREENSHOT PLACEHOLDER]

## 6.3 Offline Debate Module Implementation

The offline debate module provides the complete local debate workflow. It allows the user to define the motion, enter speaker names, configure rounds and timing, moderate the debate, display a projector-friendly view, and declare the result. This module is especially important because it provides the core debate experience even without a real-time online opponent.

### 6.3.1 Offline Setup Component

The `OfflineSetup.tsx` component is responsible for collecting the debate configuration. It uses local React state to store the motion, minutes per turn, number of rounds, and speaker lists. The component is divided into three setup steps: motion, speakers, and format. Once the user completes the setup, the configuration is stored in `sessionStorage`, and the user is navigated to the moderator view.

Figure 6.2 Offline Debate Setup Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.1 Offline Debate Configuration Storage

```tsx
const handleBeginDebate = () => {
  const config = {
    topic,
    minutesPerTurn,
    rounds,
    forSpeakers: forSpeakers.filter(s => s.name.trim()),
    againstSpeakers: againstSpeakers.filter(s => s.name.trim()),
    startedAt: Date.now(),
  };
  sessionStorage.setItem("debatrixDebateConfig", JSON.stringify(config));
  navigate("/offline/moderator");
};
```

This code shows how the offline debate configuration is prepared before the debate begins. Empty speaker names are removed using `filter`, and the final object is stored in browser session storage. This approach allows the moderator page and display page to access the same debate configuration without requiring a database connection.

### 6.3.2 Offline Debate Room Component

The `OfflineDebateRoom.tsx` component contains an older offline room implementation with a timer, speaker panels, notes, and winner declaration. It reads debate configuration from session storage, controls the timer using `setInterval`, and provides actions for starting, stopping, resetting, and ending the debate. In the current routing structure, the newer `OfflineModeratorView.tsx` is used for the main offline moderator route, while this component remains as an implemented debate room interface.

Figure 6.3 Offline Debate Room Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.2 Offline Debate Room Timer Logic

```tsx
useEffect(() => {
  if (isRunning && timeLeft > 0) {
    intervalRef.current = setInterval(() => {
      setTimeLeft((p) => {
        if (p <= 1) {
          setIsRunning(false);
          return 0;
        }
        return p - 1;
      });
    }, 1000);
  }
  return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
}, [isRunning]);
```

This code implements the countdown timer. When the timer is running, an interval reduces the remaining time every second. If the remaining time reaches zero, the timer stops automatically. The cleanup function clears the interval to prevent duplicate timers and memory leaks.

### 6.3.3 Offline Moderator View

The `OfflineModeratorView.tsx` component is the main moderator control panel for offline debates. It builds the speaking order, controls preparation time, starts and pauses the speaking timer, signals a Point of Information, and ends the debate by storing summary data. It also continuously writes the current debate state into session storage so that the display screen can read it.

Figure 6.4 Offline Moderator Control Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.3 Speaking Order Generation

```tsx
function buildTurnOrder(config: DebateConfig) {
  const turns: { name: string; side: "for" | "against"; round: number }[] = [];
  for (let r = 1; r <= config.rounds; r++) {
    const forIdx = (r - 1) % config.forSpeakers.length;
    const againstIdx = (r - 1) % config.againstSpeakers.length;
    turns.push({ name: config.forSpeakers[forIdx].name, side: "for", round: r });
    turns.push({ name: config.againstSpeakers[againstIdx].name, side: "against", round: r });
  }
  return turns;
}
```

This function generates the complete order of speakers for all rounds. It alternates between the “for” and “against” sides and uses modulo logic so that speakers can repeat when the number of rounds is greater than the number of speakers. This provides a predictable and fair speaking sequence.

### 6.3.4 Offline Display View

The `OfflineDisplayView.tsx` component provides a large screen version of the debate state. It is designed for a projector or separate display. It polls session storage every 500 milliseconds and updates the displayed speaker, round, timer, phase, and Point of Information status. This creates a synchronized offline display without requiring a network server.

Figure 6.5 Offline Projector Display Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.4 Display State Polling

```tsx
useEffect(() => {
  const poll = setInterval(() => {
    const raw = sessionStorage.getItem("debatrixDebateState");
    if (raw) {
      const newState: DebateState = JSON.parse(raw);
      setState(prev => {
        if (newState.currentSpeaker !== prevTurnRef.current) {
          stopEndSound();
          prevTurnRef.current = newState.currentSpeaker;
        }
        prevTimeRef.current = newState.timeLeft;
        return newState;
      });
    }
  }, 500);
  return () => clearInterval(poll);
}, [playEndSound, stopEndSound]);
```

This code keeps the display screen synchronized with the moderator screen. Since both screens run in the same browser session, session storage works as a lightweight communication mechanism. The code also detects a speaker change so that any warning sound can be stopped when a new turn begins.

### 6.3.5 Offline Summary Component

The `OfflineSummary.tsx` component appears after an offline debate is completed. It allows the moderator to declare the winning side, saves the debate result for the authenticated user, and displays a summary of the debate. It includes error handling so that a failed save operation does not prevent the result from being shown to the user.

Figure 6.6 Offline Debate Summary Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.5 Saving Offline Debate Result

```tsx
const declareWinner = async (nextWinner: "for" | "against") => {
  if (!data || !user || savingWinner) return;
  setSavingWinner(nextWinner);
  try {
    await saveUserDebate(user, {
      id: `offline-${Date.now()}`,
      topic: data.topic,
      mode: "offline",
      winner: nextWinner,
      userSide: inferUserSide(user, data.forSpeakers, data.againstSpeakers),
      rounds: data.rounds,
      durationSeconds: data.duration,
      forSpeakers: data.forSpeakers,
      againstSpeakers: data.againstSpeakers,
    });
```

This code saves the completed offline debate into the user’s debate history. It records the topic, mode, winner, side, rounds, duration, and speaker lists. The use of `inferUserSide` connects the authenticated user to the side they participated in when their display name or email name matches a speaker name.

### 6.3.6 Topic Roller Component

The `TopicRoller.tsx` component provides a topic randomization interface. It contains a predefined list of debate topics and three animated slot-style variations. The selected topic can be displayed and used to start a debate. This improves usability by helping users generate motions quickly.

Figure 6.7 Topic Roller Screen

[SCREENSHOT PLACEHOLDER]

## 6.4 Service Layer Implementation

The service layer separates business logic from user interface code. In Debatrix, the service files define debate data structures and reusable functions for offline debates, online debates, topic generation, and room management. This separation makes the system easier to extend because the components can focus on rendering and interaction while the service functions handle reusable operations.

Code Listing 6.6 Offline Debate Creation Service

```ts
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
```

This service function creates a structured offline debate object from user input. It assigns a generated identifier, records the topic and format, stores timing information, and converts participant names into objects with roles. This function represents the business logic of creating an offline debate.

Code Listing 6.7 Online Debate Room Code Generation

```ts
export const generateRoomCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};
```

This code creates a short alphanumeric room code for online debates. The generated code can be shared with other users to join the same debate room. Although the online lobby currently uses its own six-digit room code function, this service function shows the planned reusable room-code utility.

Code Listing 6.8 Topic Randomization Service

```ts
export const getRandomTopicWeighted = (): string => {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * DEBATE_TOPICS.length);
  } while (randomIndex === lastTopicIndex && DEBATE_TOPICS.length > 1);

  lastTopicIndex = randomIndex;
  return DEBATE_TOPICS[randomIndex];
};
```

This function selects a random topic while avoiding immediate repetition. The previous topic index is stored in `lastTopicIndex`, and the loop continues until a different index is selected. This improves the topic generation experience by preventing the same motion from appearing repeatedly.

Code Listing 6.9 Room Service Join Operation

```ts
export const joinRoom = async (roomCode: string, userId: string): Promise<RoomJoinResult> => {
  try {
    // In real implementation, would fetch room from Firestore
    console.log(`User ${userId} joined room ${roomCode}`);
    return {
      success: true,
      roomCode,
      message: `Successfully joined room ${roomCode}`,
    };
  } catch (error) {
    return {
      success: false,
      roomCode,
      message: 'Failed to join room',
```

This function shows the intended abstraction for room joining. It currently returns a successful result and contains a comment indicating that a full implementation would fetch the room from Firestore. Therefore, this service should be described as partially implemented, while the actual online lobby and room pages already perform Firestore operations directly.

## 6.5 Authentication Layer Implementation

Authentication is implemented using Firebase Authentication and React Context. The `AuthContext.tsx` file listens for authentication state changes and exposes the current user and loading state to the rest of the application. This allows any component to check whether a user is logged in without repeatedly calling Firebase authentication methods.

Code Listing 6.10 Firebase Authentication Context

```tsx
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <LoadingScreen />;
```

This code listens for Firebase login and logout changes using `onAuthStateChanged`. While Firebase checks the current session, the application displays a loading screen. Once the check is complete, the authenticated user is stored in context and made available to child components.

Figure 6.8 Authentication Workflow

[SCREENSHOT PLACEHOLDER]

## 6.6 Firebase Integration

Firebase integration is centralized in `firebase.ts`. The file initializes the Firebase app and exports the authentication and Firestore database instances. Firestore is used in the current implementation for user debate records, online room creation, real-time room updates, votes, and online summaries.

Code Listing 6.11 Firebase Initialization

  ```ts
  import { initializeApp } from "firebase/app";
  import { getAuth } from "firebase/auth";
  import { getFirestore } from "firebase/firestore";

  const firebaseConfig = {
    apiKey: "AIzaSyBy_02rPkf-DI-NbLxOY5ze5htpHW2Pkdk",
    authDomain: "debatrix-d09e6.firebaseapp.com",
    projectId: "debatrix-d09e6",
    storageBucket: "debatrix-d09e6.firebasestorage.app",
    messagingSenderId: "396699580697",
    appId: "1:396699580697:web:a0f74de2f35bf9d695ad88",
  };
```

This code stores the Firebase project configuration and imports Firebase services. The initialized app is used to create `auth` and `db` exports. The current implementation includes Firestore usage in `userDebates.ts` and online debate pages; however, some service-level room functions still contain TODO comments and are not fully abstracted.

## 6.7 Online Debate Module Implementation

The online debate module implements a real-time debate experience using Firebase Firestore and Jitsi. The online lobby allows a user to create or join a room. The online room page listens to Firestore updates and provides host-controlled timer operations. The audience page provides a display and voting interface. The summary page allows the moderator to declare the winning side and save the debate result.

### 6.7.1 Online Lobby

The `onlineLobby.tsx` file allows the user to create a new debate room or join an existing one. Room creation writes a document to the `rooms` collection in Firestore. The room document contains topic, host information, speakers, rounds, timer values, current speaker, phase, and turn order.

Figure 6.9 Online Lobby Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.12 Firestore Online Room Creation

```tsx
await withTimeout(setDoc(doc(db, "rooms", roomCode), {
  topic: topic.trim(),
  hostId: user.uid,
  hostName: user.displayName || "Host",
  status: "waiting",
  createdAt: serverTimestamp(),
  forSpeakers: forFiltered,
  againstSpeakers: againstFiltered,
  rounds,
  minutesPerTurn,
  turns,
  currentSpeaker: turns[0].name,
  currentSide: turns[0].side,
```

This listing shows the creation of an online debate room in Firestore. The room state is written as a single document so that other screens can subscribe to it. The implementation also uses a timeout wrapper to report a useful error if Firestore room creation takes too long.

### 6.7.2 Online Room, Audience, and Summary

The `onlineRoom.tsx` page is the main online debate control room. It subscribes to the Firestore room document using `onSnapshot`, embeds a Jitsi meeting using an iframe, and lets the host control the timer, turn order, preparation phase, and debate ending. Guests can view the room and signal a Point of Information. The audience page also listens to the same room document and allows public voting after the debate ends. The online summary page reads votes and allows the moderator to declare the winner.

Figure 6.10 Online Debate Room Screen

[SCREENSHOT PLACEHOLDER]

Code Listing 6.13 Online Room Real-Time Listener

```tsx
useEffect(() => {
  if (!roomCode) return;
  const unsub = onSnapshot(doc(db, "rooms", roomCode), (snap) => {
    if (snap.exists()) {
      const data = snap.data() as RoomState;
      setRoom({ ...data, totalRounds: data.rounds });
    }
  });
  return () => unsub();
}, [roomCode]);
```

This code makes the online room real-time. Whenever the Firestore room document changes, the component receives the new state and updates the interface. This is the central mechanism that keeps host, guest, and audience views synchronized.

## 6.8 State Management Implementation

Debatrix uses React Context API and custom hooks for shared state management. The offline and online providers store debate-related state and expose update functions to child components. The application root wraps the router with both providers, making the contexts available throughout the application.

Code Listing 6.14 Offline Debate Context State

```tsx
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
```

This code defines the initial offline debate state. It stores the current debate, round, side, speaker index, timer, running state, debate completion status, and winner. The context makes these values available to components without manually passing props through multiple levels.

Code Listing 6.15 Custom Hook Context Guard

```ts
export const useOfflineDebate = () => {
  const context = useContext(OfflineDebateContext);

  if (!context) {
    throw new Error(
      'useOfflineDebate must be used within OfflineDebateProvider'
    );
  }

  return context;
};
```

This custom hook provides controlled access to the offline debate context. If the hook is used outside the required provider, it throws a clear error message. This helps developers identify incorrect component usage during development.

## 6.9 User Interface Implementation

The user interface is implemented using React components, Tailwind CSS utility classes, Motion animations, and Lucide icons. The design uses a dark background with gold accents for the “for” side and red accents for the “against” side. This visual distinction helps users understand debate roles quickly. The interface uses cards, buttons, badges, progress bars, timers, and modal-like overlays to support debate workflows.

Responsive design is implemented through Tailwind classes such as grid layouts, maximum width containers, flexible spacing, and mobile-friendly column changes. For example, the offline setup form changes between single-column and two-column layouts depending on screen size. The online room uses a two-column layout on large screens and stacked layout on smaller screens. Reusable UI components are available in `src/app/components/ui` and `src/features/shared/components/ui`, including buttons, cards, inputs, dialogs, tabs, tooltips, and navigation components.

Figure 6.11 Debatrix User Interface Screens

[SCREENSHOT PLACEHOLDER]

## 6.10 Error Handling and Validation

The implementation includes validation and error handling in multiple areas. Setup pages prevent progress until required fields are filled. Authentication routes prevent unauthenticated access. Firestore operations use `try/catch` blocks and error messages. Custom hooks throw errors when used outside their providers. Online room creation includes a timeout wrapper to detect slow or blocked Firestore writes.

Code Listing 6.16 Protected Route Validation

```tsx
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}
```

This code protects private routes. If authentication is still loading, the route renders nothing temporarily. If no user is logged in, the user is redirected to the authentication page. If a user exists, the requested page is displayed. This prevents unauthorized access to dashboard, debate setup, online room, analytics, leaderboard, and profile pages.

## 6.11 Current Implementation Status

| Category | Status | Explanation |
|---|---|---|
| Firebase Authentication | Implemented | `AuthContext.tsx` listens to Firebase auth state and protected routes use it. |
| Offline debate setup | Implemented | Users can enter topic, speakers, timing, and rounds. |
| Offline moderator view | Implemented | Preparation timer, speaking timer, POI signal, turn order, and summary navigation are implemented. |
| Offline display view | Implemented | Uses session storage polling to synchronize with moderator state. |
| Offline summary | Implemented | Winner declaration and user debate saving are implemented. |
| Topic roller | Implemented | Local topic list and animated randomizers are available. |
| User debate history | Implemented | `userDebates.ts` saves and loads Firestore debate records. |
| Online lobby | Implemented | Users can create and join Firestore rooms. |
| Online room | Implemented | Firestore snapshot synchronization, host timer controls, Jitsi iframe, and QR audience link are implemented. |
| Online audience view | Implemented | Audience can view live room state and vote after debate end. |
| Online summary | Implemented | Vote loading, winner declaration, and online debate saving are implemented. |
| Room service abstraction | Partially Implemented | `roomService.ts` contains placeholder/TODO Firestore logic while pages currently perform Firestore operations directly. |
| Firestore service abstraction | Partially Implemented | Firestore is used, but not all database logic is centralized in services. |
| Advanced scoring | Future Work | Current scoring is basic and based on win/loss/participation points. |
| Full server-side validation | Future Work | Validation is mainly client-side. |
| Production room-code collision handling | Future Work | Room code generation should check for uniqueness before room creation. |

## 6.12 Chapter Summary

This chapter presented the implementation of Debatrix and explained how the system is organized into feature, service, authentication, Firebase, and application layers. The implementation uses React and TypeScript for structured front-end development, Tailwind CSS for responsive styling, Firebase Authentication for user sessions, and Firestore for online room and user debate data.

The offline debate module is strongly implemented, with setup, moderator control, display synchronization, topic randomization, and summary saving. The online debate module is also implemented through Firestore-backed room creation, real-time room synchronization, Jitsi video embedding, audience view, audience voting, and online summary. The authentication system protects private routes and ensures that dashboard and debate features are available only to logged-in users.

The service layer improves maintainability by separating reusable logic, although some room service methods still represent future abstraction work. Firebase integration is active in authentication, online debates, audience votes, and user debate records. Overall, the implementation demonstrates a modular and scalable foundation for a digital debate platform, with future scope for stronger service abstraction, production-level validation, unique room-code guarantees, and more advanced analytics.
