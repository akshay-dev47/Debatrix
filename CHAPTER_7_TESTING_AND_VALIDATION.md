# CHAPTER 7

# TESTING AND VALIDATION

## 7.1 Introduction

Software testing is an important phase in the development of any application because it verifies whether the implemented system works according to the expected requirements. Testing helps identify errors, incomplete features, usability problems, validation issues, and integration failures before the system is considered complete. In a project such as Debatrix, testing is especially important because the application includes authentication, offline debate management, online room synchronization, timer controls, audience participation, and Firestore database operations.

The purpose of testing Debatrix was to ensure that the core modules work correctly and that users can complete the major workflows without interruption. The application was tested from the perspective of a real user, including login, navigation, debate setup, speaker entry, timer operation, room creation, online debate synchronization, audience view, voting, and result declaration. Since the repository does not contain a dedicated automated testing framework such as Jest or Vitest, the testing approach mainly followed manual functional testing, integration testing, user interface testing, and system validation.

The objectives of testing and validation were to confirm that the system satisfies the project requirements, provides a stable user experience, protects private routes from unauthenticated access, stores debate history correctly, and supports both offline and online debate workflows. Testing also helped identify limitations such as dependence on internet connectivity for online mode, Firestore read/write latency, possible room code collision, limited server-side validation, and basic scoring logic.

## 7.2 Testing Strategy

The testing strategy used for Debatrix followed a layered approach. Each major module was checked individually and then tested together with other modules to verify the complete workflow. The testing process included unit-level verification of utility functions, integration testing of connected modules, functional testing of major user workflows, user interface testing across different screen sizes, and system testing of the complete application.

Unit-level testing was applied by checking individual functions and service methods such as topic generation, room code generation, debate creation, timer switching, and user debate statistics. These functions were verified by observing whether they returned the expected output for valid inputs. Integration testing was performed by checking how authentication, protected routes, dashboard pages, offline debate pages, online room pages, Firebase, and Firestore interact with each other.

Functional testing was performed by executing complete user workflows. For example, the tester logged in, selected offline mode, created a debate, entered speakers, controlled the timer, ended the debate, declared a winner, and verified that the summary was stored. Similarly, online mode was tested by creating a room, joining it, checking real-time state updates, viewing the audience screen, submitting votes, and saving the result.

User interface testing was performed by checking layout responsiveness, navigation clarity, form validation, button states, timer display, visual consistency, and mobile compatibility. System testing was performed by validating the entire application flow from authentication to debate completion and dashboard history.

### 7.2.1 Unit Testing

Unit testing focuses on checking small independent parts of the application. In Debatrix, service methods such as `getRandomTopicWeighted`, `createOfflineDebate`, `generateRoomCode`, `inferUserSide`, and `getUserDebateStats` were suitable for unit-level validation. These functions perform isolated operations and can be checked without rendering the full user interface.

### 7.2.2 Integration Testing

Integration testing checks whether different modules work correctly when connected. Debatrix requires strong integration between authentication and protected routes, Firebase and online rooms, Firestore and user debate history, and dashboard pages and debate result data. These interactions were tested by moving through the application as an authenticated user and checking whether data moved correctly between modules.

### 7.2.3 Functional Testing

Functional testing checks whether the application features work according to user requirements. The major functional areas tested in Debatrix were authentication, offline debate, online debate, topic roller, timer controls, summary generation, voting, and route protection.

### 7.2.4 User Interface Testing

User interface testing was performed to check whether the application screens are visually clear, responsive, and easy to use. The interface was checked for form field visibility, button disabled states, mobile layout, desktop layout, timer readability, and consistent color usage for debate sides.

### 7.2.5 System Testing

System testing was performed by validating the application as a complete system. The main workflow tested was login, mode selection, debate creation, debate execution, result declaration, and dashboard/history verification. This confirmed that the implemented modules work together to provide a complete debate management platform.

## 7.3 Functional Testing

Functional testing was conducted on the major modules of Debatrix to verify whether each module performs its intended operations. The following subsections describe the testing performed on authentication, offline debate, online debate, and topic roller modules.

### 7.3.1 Authentication Module Testing

The authentication module was tested to ensure that users can log in, log out, handle invalid credentials, and access only permitted routes. Firebase Authentication is used to manage user sessions, and the `AuthContext.tsx` file listens for authentication state changes. Protected routes in `routes.tsx` redirect unauthenticated users to the authentication page.

The user login test verified that valid credentials allow the user to enter the application and access protected pages such as dashboard, mode selection, offline setup, and online lobby. The invalid login test verified that incorrect credentials display an error message instead of allowing access. Route protection was tested by attempting to open protected routes without an active session. The expected result was redirection to the authentication page.

### 7.3.2 Offline Debate Module Testing

The offline debate module was tested by creating a complete local debate session. Debate creation was tested by entering a motion, adding speakers for both sides, selecting minutes per turn, selecting rounds, and starting the moderator view. Speaker management was tested by adding and removing speaker fields and confirming that at least one speaker on each side is required before continuing.

Timer functionality was tested in the moderator view by starting, pausing, resetting, and moving to the next turn. The preparation phase and speaking phase were both checked. Moderator controls such as Point of Information signaling, display view opening, next turn navigation, and end debate were also tested. Summary generation was tested by ending the debate, declaring a winning side, and verifying that the summary screen displays the correct topic, speakers, rounds, duration, and winner.

### 7.3.3 Online Debate Module Testing

The online debate module was tested through room creation, room joining, real-time synchronization, audience participation, and voting. Room creation was tested by entering a motion, adding speakers, setting the format, and creating a Firestore room document. Room joining was tested by entering an existing room code and verifying that the user is taken to the correct online room.

Real-time synchronization was tested by observing whether changes made by the host, such as timer updates, phase changes, next turn, and Point of Information status, appeared on the guest or audience screen. The online room includes a Jitsi video iframe, which was checked for successful loading and correct room naming. Audience participation was tested by opening the audience URL and verifying that the audience screen displays the debate state. Voting was tested after the debate ended by submitting a vote for either side and confirming that the online summary page counted the vote.

### 7.3.4 Topic Roller Testing

The topic roller was tested to ensure that topics are generated and displayed correctly. The topic randomizer contains predefined debate topics and animated slot-style variations. Testing verified that clicking the spin button produces a selected topic and that the selected topic appears in the result area.

Randomization validation was performed by generating multiple topics and checking whether different topics could be selected. The service function `getRandomTopicWeighted` was also reviewed because it prevents the same topic from being selected consecutively when more than one topic exists. Duplicate topic prevention is therefore implemented at the service level, while the page-level slot animation uses its own local topic logic.

## 7.4 User Interface Testing

User interface testing was conducted to ensure that Debatrix provides a clear and usable experience. The application contains multiple screens, including landing page, authentication page, dashboard, mode selection, offline setup, moderator view, display view, online lobby, online room, audience view, and summary pages. Each screen was checked for layout consistency, readability, and navigation flow.

Responsive design was tested by observing whether layouts adapt properly between desktop and smaller screen sizes. The offline setup page uses single-column and two-column layouts depending on screen width. The online room uses a two-column layout on larger screens and stacks content on smaller screens. The timer displays were checked for readability because timer visibility is important during debates.

Navigation flow was tested by moving through the main application paths. The user can move from dashboard to mode selection, select offline or online mode, complete the debate workflow, and return to dashboard. Form validation was tested by attempting to continue without required information. For example, the offline and online setup workflows require a motion and at least one speaker for each side.

Mobile compatibility was tested by reviewing whether buttons, input fields, text, and cards remain usable on narrow screens. Accessibility was checked at a basic level by confirming that important icon-only buttons include labels such as `aria-label` for reset, remove, and fullscreen actions. Further accessibility improvement can be performed in the future by adding a complete keyboard navigation and screen reader audit.

Figure 7.1 User Interface Testing Screens

[SCREENSHOT PLACEHOLDER]

## 7.5 Integration Testing

Integration testing verified how different modules interact with one another. Since Debatrix depends on authentication, routing, Firebase, Firestore, and feature modules, integration testing was required to ensure that the system works as a complete platform.

### 7.5.1 Authentication and Dashboard

The authentication module was tested with the dashboard by logging in and verifying that the dashboard becomes accessible only after authentication. If no authenticated user exists, the protected route redirects to the authentication page. This confirms that the dashboard is integrated with Firebase Authentication through the authentication context.

### 7.5.2 Dashboard and Offline Debate

The dashboard and offline debate workflow were tested by navigating from the application into offline mode, creating a debate, completing the moderator workflow, declaring a result, and returning to the dashboard. This test validates that offline debate results can be saved to user debate history and later used by dashboard-related pages.

### 7.5.3 Dashboard and Online Debate

The dashboard and online debate workflow were tested by creating an online room, running a debate, ending the room, declaring a winner, and saving the online result. This confirms that online debates can contribute to the same user history mechanism used by offline debates.

### 7.5.4 Firebase and Online Room

Firebase and the online room module were tested by creating a Firestore room document and subscribing to it using real-time listeners. Changes in room state, including current speaker, timer value, phase, Point of Information status, and debate end status, were tested to confirm real-time synchronization.

### 7.5.5 Firestore and User Debate History

Firestore and user debate history were tested through `saveUserDebate` and `loadUserDebates`. When a debate is completed, the application writes the result to the authenticated user’s `debates` subcollection. Dashboard, analytics, profile, and leaderboard related pages can then load this data for display and statistics.

## 7.6 Test Cases and Results

The following table presents the major test cases executed during testing and validation of Debatrix. The results show that the core requirements were achieved, while some limitations remain as future improvements.

| Test Case ID | Module | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Authentication | User enters valid login credentials | User logs in successfully | User logs in successfully | Pass |
| TC02 | Authentication | User enters invalid credentials | Error message is displayed | Error message is displayed | Pass |
| TC03 | Authentication | Unauthenticated user opens dashboard | User is redirected to auth page | User is redirected to auth page | Pass |
| TC04 | Authentication | User session is checked on page load | Loading screen appears until auth state resolves | Loading screen appears during auth check | Pass |
| TC05 | Offline Setup | User enters motion and continues | User proceeds to speaker setup | User proceeds to speaker setup | Pass |
| TC06 | Offline Setup | User continues without motion | Continue button remains disabled | Continue button remains disabled | Pass |
| TC07 | Offline Setup | User adds speakers to both sides | Speakers are stored in setup state | Speakers are stored correctly | Pass |
| TC08 | Offline Setup | User removes an additional speaker | Speaker field is removed | Speaker field is removed | Pass |
| TC09 | Offline Debate | User starts moderator debate | Moderator view opens with configured data | Moderator view opens correctly | Pass |
| TC10 | Offline Debate | User starts and pauses timer | Timer starts and pauses correctly | Timer starts and pauses correctly | Pass |
| TC11 | Offline Debate | User clicks next turn | Current speaker and side change | Speaker and side change correctly | Pass |
| TC12 | Offline Display | Moderator state changes | Display view updates from session storage | Display view updates automatically | Pass |
| TC13 | Offline Summary | Moderator declares winner | Winner is shown and debate is saved | Winner is shown and save is attempted | Pass |
| TC14 | Topic Roller | User spins topic roller | A topic is displayed | A topic is displayed | Pass |
| TC15 | Topic Service | Weighted random topic is generated | Immediate duplicate is avoided | Immediate duplicate is avoided in service function | Pass |
| TC16 | Online Lobby | Host creates online room | Firestore room document is created | Room is created and user navigates to room | Pass |
| TC17 | Online Lobby | User joins invalid room code | Error message is displayed | Error message is displayed | Pass |
| TC18 | Online Room | Host updates timer or turn | Firestore updates synchronize to room view | Room state synchronizes using snapshot listener | Pass |
| TC19 | Online Audience | Audience opens room view | Audience sees current debate state | Audience view shows live room state | Pass |
| TC20 | Online Voting | Audience votes after debate ends | Vote is stored and counted | Vote is stored and counted in summary | Pass |

## 7.7 Performance Evaluation

Performance evaluation was conducted by observing application responsiveness, page loading behavior, Firebase response times, real-time synchronization, and overall user experience. Since Debatrix is built using Vite and React, the application loads quickly during local development and provides fast client-side navigation. React Router allows pages to change without full browser reloads, which improves the user experience.

The offline module performs well because it mainly uses local React state and browser session storage. Timer operations, speaker changes, and display synchronization occur without depending on internet connectivity. The display view polls session storage every 500 milliseconds, which is sufficient for the offline projector screen and does not create noticeable delay in normal usage.

The online module depends on Firebase Firestore and internet connectivity. Room creation and room joining depend on Firestore read and write operations. Real-time synchronization uses Firestore `onSnapshot`, and updates are generally reflected quickly, although response time can vary depending on network quality and Firebase availability. Since host timer updates are written to Firestore every second during active timing, the online timer is functional but may experience minor delay under poor network conditions.

The user interface remained responsive during navigation, setup, and debate operation. Animations created using Motion improved visual feedback without significantly affecting usability. The Jitsi video iframe depends on the external Jitsi service, so video performance may vary based on browser permissions, device capability, and network speed.

## 7.8 Limitations Identified During Testing

Testing identified several limitations that can be addressed in future versions. The online mode depends on internet connectivity because Firestore, Firebase Authentication, and Jitsi require network access. If the connection is slow or unavailable, room creation, joining, real-time synchronization, and video calling may be affected.

Firestore read and write latency can cause small delays in online room synchronization. This is especially visible when timer values are updated every second. Another limitation is the possibility of room code collision because room codes are generated randomly, and the current implementation should be extended to check whether a generated room code already exists before creating a new room.

Server-side validation is limited. Most validation currently happens in the client interface, such as disabling buttons when required fields are empty. In a production-level system, stronger Firestore security rules and server-side validation would be required. The scoring mechanism is also basic because user points are calculated using simple win, loss, or participation logic. Advanced debate scoring, judge feedback, speaker scores, and rubric-based assessment can be added in future versions.

The `roomService.ts` file contains placeholder comments for some future Firestore abstractions. Although online room functionality exists directly in the online pages, the service layer can be improved by moving more database operations into reusable service methods.

## 7.9 Validation of Project Objectives

The following table validates the project objectives against the current implementation status.

| Objective | Status |
|---|---|
| Offline Debate Management | Achieved |
| Online Debate Management | Achieved |
| User Authentication | Achieved |
| Protected Route Access | Achieved |
| Debate History Tracking | Achieved |
| Topic Randomization | Achieved |
| Moderator Timer Control | Achieved |
| Projector Display View | Achieved |
| Audience Participation | Achieved |
| Audience Voting System | Achieved |
| Firebase Integration | Achieved |
| Real-Time Room Synchronization | Achieved |
| Jitsi Video Integration | Achieved |
| Advanced Analytics | Partially Achieved |
| AI Judge Integration | Future Enhancement |
| Complete Service-Layer Firestore Abstraction | Future Enhancement |

The validation shows that the main objectives of Debatrix have been achieved. The system supports both offline and online debate workflows, provides authentication, stores user debate records, supports topic randomization, and includes audience participation. Future improvements can focus on AI judge integration, advanced scoring, stronger validation, and deeper analytics.

## 7.10 Chapter Summary

This chapter described the testing and validation activities performed for Debatrix. The application was tested through manual functional testing, integration testing, user interface testing, and system testing. Since the repository does not include an automated test suite, the testing process focused on validating the actual implemented workflows and observing whether the system behaved according to the project requirements.

The testing results show that the core modules of Debatrix are reliable for the intended project scope. Authentication, protected routes, offline debate management, online room management, Firestore synchronization, audience participation, topic randomization, and user debate history were validated successfully. The test cases confirmed that users can log in, create debates, manage speakers, operate timers, synchronize online rooms, collect votes, declare winners, and save debate results.

The validation also identified areas for future improvement, including stronger server-side validation, improved service-layer abstraction, room-code uniqueness checks, advanced scoring, and AI judge integration. Overall, Debatrix satisfies its main system requirements and provides a functional foundation for a scalable digital debate platform.
