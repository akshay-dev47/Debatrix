# APPENDICES

## APPENDIX 1: PROJECT MODULE REFERENCE

This appendix summarizes the major functional modules implemented in the Debatrix project. Each module contributes to a specific part of the debate management workflow, such as authentication, offline debate handling, online room management, topic generation, audience participation, and result storage.

### Table A1.1 Debatrix Module Reference

| Sl. No. | Module | Purpose | Major Files |
|---|---|---|---|
| 1 | Authentication Module | Handles user session state, login status, and protected route access. | `src/context/AuthContext.tsx`, `src/features/shared/pages/AuthPage.tsx`, `src/app/routes.tsx` |
| 2 | Offline Debate Module | Provides offline debate setup, moderator controls, timer management, display synchronization, and summary generation. | `OfflineSetup.tsx`, `OfflineModeratorView.tsx`, `OfflineDisplayView.tsx`, `OfflineSummary.tsx`, `OfflineDebateRoom.tsx` |
| 3 | Online Debate Module | Supports online debate room creation, room joining, live debate control, video participation, and online summary. | `onlineLobby.tsx`, `onlineRoom.tsx`, `onlineSummary.tsx`, `OnlineDebateContext.tsx` |
| 4 | Audience Module | Provides audience view, live debate state display, and post-debate voting. | `onlineAudience.tsx`, `onlineRoom.tsx` |
| 5 | Topic Roller Module | Generates and displays debate topics through randomization and interactive topic selection. | `TopicRoller.tsx`, `TopicRollerOverlay.tsx`, `TopicChatOverlay.tsx`, `topicGeneratorService.ts` |
| 6 | Debate Summary Module | Displays completed debate information and supports winner declaration and result saving. | `OfflineSummary.tsx`, `onlineSummary.tsx`, `userDebates.ts` |
| 7 | Firebase Integration Module | Initializes Firebase services and provides authentication and database objects to the application. | `src/lib/firebase.ts`, `src/lib/userDebates.ts` |
| 8 | Debate History Module | Saves, loads, and calculates statistics from user debate records. | `src/lib/userDebates.ts`, `Dashboard.tsx`, `Analytics.tsx`, `Profile.tsx` |
| 9 | Routing and Application Module | Connects pages, providers, route guards, and the main application shell. | `src/app/App.tsx`, `src/app/routes.tsx`, `src/main.tsx`, `Root.tsx` |
| 10 | Shared User Interface Module | Provides reusable visual components, layout components, and common interface elements. | `src/app/components`, `src/features/shared/components`, `src/features/shared/pages` |

### Appendix 1.1 Module Notes

    The Debatrix project follows a feature-based architecture. Instead of placing all files in a single general-purpose directory, the project separates major functionality into feature folders such as `offline`, `online`, and `shared`. This organization makes it easier to understand the responsibility of each file and simplifies future maintenance.

    The offline module manages local debate workflows using React state and browser session storage. The online module uses Firestore for shared room state and Jitsi for video communication. The authentication module provides user state to the entire application through React Context. The Firebase module provides centralized backend configuration, while the debate history module uses Firestore to store completed debate records.

    The modules interact through routing, context providers, services, and shared utility files. For example, authenticated users access debate pages through protected routes. Offline and online summary pages use the debate history module to save completed debate records. Online room pages use Firebase and Firestore to synchronize timer, speaker, and audience data.

## APPENDIX 2: SOURCE CODE FILE REFERENCE

This appendix lists the important source code files in the Debatrix project. Only major files are included, as the purpose of this appendix is to provide a reference for the project structure rather than reproduce the complete source code.

### Table A2.1 Important Source Code Files

| Area | File Name | Purpose |
|---|---|---|
| Application Entry | `src/main.tsx` | Starts the React application and renders the root component. |
| Application Root | `src/app/App.tsx` | Wraps the router with authentication, offline debate, and online debate providers. |
| Routing | `src/app/routes.tsx` | Defines application routes and protected route behavior. |
| Authentication | `src/context/AuthContext.tsx` | Maintains authenticated user state using Firebase Authentication. |
| Firebase | `src/lib/firebase.ts` | Initializes Firebase app, authentication, and Firestore database. |
| Debate History | `src/lib/userDebates.ts` | Saves, loads, and calculates statistics for user debate records. |
| Offline Setup | `src/features/offline/pages/OfflineSetup.tsx` | Collects topic, speakers, rounds, and timing for offline debates. |
| Offline Moderator | `src/features/offline/pages/OfflineModeratorView.tsx` | Provides moderator controls, timer, turn order, and POI signaling. |
| Offline Display | `src/features/offline/pages/OfflineDisplayView.tsx` | Displays projector-friendly debate state synchronized through session storage. |
| Offline Summary | `src/features/offline/pages/OfflineSummary.tsx` | Displays debate result, declares winner, and saves offline debate history. |
| Offline Debate Room | `src/features/offline/pages/OfflineDebateRoom.tsx` | Contains an alternate offline debate room interface with timer and winner declaration. |
| Topic Roller | `src/features/offline/pages/TopicRoller.tsx` | Provides animated topic randomization and topic selection. |
| Offline Context | `src/features/offline/contexts/OfflineDebateContext.tsx` | Stores shared offline debate state and updater functions. |
| Offline Hook | `src/features/offline/hooks/useOfflineDebate.ts` | Provides controlled access to offline debate context. |
| Online Lobby | `src/features/online/pages/onlineLobby.tsx` | Supports online room creation and room joining. |
| Online Room | `src/features/online/pages/onlineRoom.tsx` | Provides online debate room, Firestore synchronization, Jitsi video, and host controls. |
| Online Audience | `src/features/online/pages/onlineAudience.tsx` | Provides audience display and voting for online debates. |
| Online Summary | `src/features/online/pages/onlineSummary.tsx` | Displays online debate results, votes, and winner declaration. |
| Online Context | `src/features/online/contexts/OnlineDebateContext.tsx` | Stores shared online debate and room state. |
| Online Hook | `src/features/online/hooks/useOnlineDebate.ts` | Provides controlled access to online debate context. |
| Offline Debate Service | `src/services/debates/offlineDebateService.ts` | Defines offline debate structures and helper functions. |
| Online Debate Service | `src/services/debates/onlineDebateService.ts` | Defines online debate, room, participant structures, and helper functions. |
| Topic Generator Service | `src/services/debates/topicGeneratorService.ts` | Provides topic list, random topic selection, and topic search functions. |
| Room Service | `src/services/debates/roomService.ts` | Contains room operation helpers and future Firestore abstraction placeholders. |
| Dashboard Page | `src/features/shared/pages/Dashboard.tsx` | Displays user-facing dashboard information and debate-related data. |
| Analytics Page | `src/features/shared/pages/Analytics.tsx` | Displays analytics-related user debate information. |
| Profile Page | `src/features/shared/pages/Profile.tsx` | Displays and updates user profile-related information. |
| Shared UI | `src/app/components/ui` and `src/features/shared/components/ui` | Contains reusable UI components such as buttons, cards, inputs, dialogs, tabs, and tooltips. |

### Appendix 2.1 Source Code Organization Notes

The source code organization improves maintainability by separating files according to their responsibility. Pages are kept inside feature folders, services are placed inside the `services` directory, Firebase configuration is placed inside `lib`, and global application routing is handled in the `app` directory.

This structure improves scalability because new modules can be added without disturbing existing modules. For example, a future AI judge module could be added as a new feature or service without rewriting the offline and online debate pages. Similarly, additional analytics, ranking systems, or tournament features can be added by extending the existing feature-based pattern.

The project also uses reusable UI components. This reduces repeated code and helps maintain visual consistency across the application. Context files and custom hooks provide shared state in a controlled way, while service files provide a place for business logic that should not remain inside user interface components.

## APPENDIX 3: TECHNOLOGY STACK AND DEVELOPMENT ENVIRONMENT

This appendix summarizes the technologies and development environment used for the Debatrix project. The selected technologies support modern web development, responsive design, user authentication, cloud data storage, real-time synchronization, and video-based online debate participation.

### Table A3.1 Technology Stack

| Technology | Purpose | Usage in Debatrix |
|---|---|---|
| React | Frontend user interface library | Used to build pages, components, state-driven views, and interactive debate workflows. |
| TypeScript | Typed JavaScript language | Used to define interfaces for users, debates, speakers, rooms, and service functions. |
| Vite | Development and build tool | Used to run the development server and build the application efficiently. |
| Tailwind CSS | Utility-first CSS framework | Used for responsive design, layout, colors, spacing, and component styling. |
| Firebase Authentication | User authentication service | Used for login, registration, session persistence, and route protection support. |
| Firestore | Cloud NoSQL database | Used for online debate rooms, audience votes, and user debate history. |
| Jitsi Meet | Video conferencing service | Used inside online rooms to support live video debate participation. |
| React Router | Client-side routing library | Used to define page navigation and protected routes. |
| Motion | Animation library | Used for transitions, animated debate screens, and interface feedback. |
| Lucide React | Icon library | Used for interface icons such as timer, users, trophy, microphone, and navigation icons. |
| QRCode React | QR code generation library | Used to generate audience view QR codes for online debate rooms. |
| Visual Studio Code | Code editor | Used as the primary development environment for editing and managing project files. |
| GitHub | Version control and repository hosting | Used for source code management and project backup/sharing. |

### Table A3.2 Development Environment

| Component | Configuration |
|---|---|
| Operating System | Windows development environment |
| IDE | Visual Studio Code |
| Browser | Google Chrome / Microsoft Edge for testing |
| Frontend Framework | React with TypeScript |
| Build Tool | Vite |
| Styling Framework | Tailwind CSS |
| Database | Firebase Firestore |
| Authentication Provider | Firebase Authentication |
| Video Service | Jitsi Meet iframe integration |
| Version Control | Git / GitHub |
| Package Manager Scripts | `npm run dev`, `npm run build`, `firebase:rules` |

### Appendix 3.1 Development Notes

React was selected because it supports component-based development and is suitable for building interactive single page applications. TypeScript was used to improve reliability by defining structured data types for debate rooms, speakers, participants, and user records. Vite was selected because it provides a fast development environment and efficient build process.

Tailwind CSS was used because it allows rapid development of responsive and consistent interfaces. Firebase Authentication and Firestore were selected because they reduce the need to build a custom backend server while still providing user authentication, data storage, and real-time database updates. Jitsi Meet was integrated because it provides video conferencing support without requiring the project to implement a custom video calling system.

The selected tools are appropriate for a Final Year BCA project because they demonstrate modern web development practices while remaining practical for implementation by a student developer. They also provide a strong base for future enhancements such as AI judge integration, mobile application support, advanced analytics, and debate ranking systems.

## APPENDIX 4: DEBATE WORKFLOW AND SYSTEM PROCESS SUMMARY

This appendix summarizes the major workflows supported by Debatrix. The workflow tables explain how users move through the system and how the application handles debate creation, moderation, audience participation, voting, result generation, and history storage.

### Table A4.1 System Workflow Summary

| Process | Description |
|---|---|
| User Registration/Login | The user creates an account or logs in through Firebase Authentication. |
| Authentication State Check | The application checks the current Firebase user session before displaying protected pages. |
| Dashboard Access | Authenticated users can access dashboard, profile, analytics, mode selection, and debate pages. |
| Topic Selection | The user can manually enter a topic or use topic generation and topic roller features. |
| Debate Creation | The user configures motion, speakers, rounds, and timing for offline or online debates. |
| Speaker Management | The user adds and manages “for” and “against” side speakers before the debate begins. |
| Moderator Control | The moderator controls preparation time, speaking time, next turn, reset timer, and debate ending. |
| Display Synchronization | Offline display state is synchronized through session storage for projector view. |
| Online Synchronization | Online room state is synchronized through Firestore snapshot listeners. |
| Audience Participation | Audience members can view the debate state through the online audience route. |
| Voting Process | Audience members can vote for the “for” or “against” side after an online debate ends. |
| Result Generation | The summary page displays topic, speakers, rounds, votes, winner, and other debate details. |
| Debate History Storage | Completed debate records are saved under the authenticated user’s Firestore debate history. |

### Table A4.2 Online Debate Workflow

| Step | Activity |
|---|---|
| 1 | Host opens the online lobby and selects the room creation option. |
| 2 | Host enters the motion, speaker names, timing, and number of rounds. |
| 3 | System generates a room code and creates a Firestore room document. |
| 4 | Host shares the room code with other participants. |
| 5 | Participant enters the room code and joins the online debate room. |
| 6 | Firestore snapshot listener loads and synchronizes the current room state. |
| 7 | Jitsi iframe provides video communication between online participants. |
| 8 | Host controls preparation time, speaking timer, POI signal, and turn changes. |
| 9 | Audience members open the audience route or scan the QR code to view the debate. |
| 10 | When the debate ends, the audience can vote for the preferred side. |
| 11 | Online summary page loads votes and displays the result information. |
| 12 | Moderator declares the winner and the result is saved to user debate history. |

### Appendix 4.1 Workflow Notes

The Debatrix workflow begins with authentication. Once the user is authenticated, protected routes become available. The user can then select offline or online debate mode. In offline mode, debate configuration is stored locally using browser session storage, which allows the moderator view and display view to communicate without relying on a backend server.

In online mode, the workflow depends on Firestore. The host creates a room document, and all connected participants receive room updates through Firestore snapshot listeners. This allows timer changes, speaker changes, Point of Information signals, and debate status changes to appear across connected users. Jitsi provides the video communication layer, while Debatrix manages the debate structure around the call.

Audience participation is handled through a separate route. The audience can observe the current debate state and vote after the debate ends. The voting data is stored in Firestore and then used by the summary page. Completed debates can be saved to the user’s debate history, allowing the platform to support dashboard statistics, profile records, and future analytics.

The workflow design shows that Debatrix combines local storage, cloud storage, authentication, routing, and real-time synchronization to support both physical and remote debate environments.
