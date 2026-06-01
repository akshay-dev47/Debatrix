# CHAPTER 8

# RESULTS, DISCUSSION AND FUTURE ENHANCEMENTS

## 8.1 Introduction

This chapter presents the results obtained from the development of Debatrix, discusses the significance of these results, compares the system with traditional debate management methods, identifies current limitations, and describes future enhancement possibilities. The purpose of this chapter is not only to state that the application works, but also to analyze how effectively it solves the real problem for which it was created.

Debatrix was developed as an AI-assisted digital debate platform to support structured debate activities in educational environments. The project was shaped by practical experience in organizing debate events, where manual topic selection, manual timing, lack of professional display support, difficult audience engagement, and absence of debate history created unnecessary effort for organizers. Debatrix attempts to reduce these problems by providing authentication, offline debate management, online debate rooms, moderator controls, speaker management, topic generation, audience participation, and result storage.

The results show that the major project objectives were achieved. The offline debate module supports a complete local debate workflow, including motion entry, speaker management, timer control, display synchronization, and summary generation. The online debate module extends the platform to remote participation through Firestore-based room synchronization and Jitsi video integration. Firebase Authentication provides secure access control, while Firestore supports user debate history and online room state. The topic roller helps users generate debate motions quickly.

Analyzing these results is important because a software project should be evaluated not only by whether its code runs, but by whether it provides meaningful value. In the case of Debatrix, the value lies in making debate organization simpler, more structured, more engaging, and more accessible. This chapter therefore discusses both the technical results and the broader educational potential of the platform.

## 8.2 Project Results

The Debatrix platform was implemented and tested across its major functional modules. The results are organized under authentication, offline debate, online debate, and topic roller modules. Each module contributes to the overall goal of building a digital debate management system.

### 8.2.1 Authentication Results

The authentication module was implemented using Firebase Authentication and React Context. It provides the foundation for secure access to the application. The result of this implementation is that users can register, log in, maintain a session, and access protected pages only after authentication.

User registration allows a new user to create an account using email and password credentials. After registration, the application can identify the user and associate debate history with that user account. Login functionality was also implemented successfully. When a registered user enters valid credentials, Firebase authenticates the user and the application grants access to protected pages such as dashboard, mode selection, offline setup, online lobby, analytics, leaderboard, and profile.

Session persistence is handled through Firebase Authentication. When the page is refreshed or reopened, Firebase checks the current authentication state. During this process, the application displays a loading screen so that protected content is not shown before the authentication state is known. Once Firebase confirms the current user, the application updates the authentication context and allows access.

Route protection was implemented using a `ProtectedRoute` component in the routing layer. If an unauthenticated user attempts to access a private route, the application redirects the user to the authentication page. This ensures that debate creation, dashboard statistics, and profile data are not available to users without a valid session.

The authentication results show that the system provides a reliable identity layer for the project. This is important because features such as debate history, points, user statistics, and future ranking systems require each debate result to be linked to a specific user.

### 8.2.2 Offline Debate Results

The offline debate module is one of the strongest results of the project. It provides a complete workflow for conducting structured in-person debates without depending on real-time internet connectivity. This is especially useful in classroom and college environments where internet availability may be uncertain.

Debate creation is handled through a step-by-step setup interface. The user enters the debate motion, adds speakers for the “for” and “against” sides, selects the number of rounds, and sets the minutes per turn. The system validates the setup by requiring a topic and at least one speaker on each side before the user can continue. This reduces mistakes that commonly occur in manual debate organization.

Speaker management is implemented by allowing one to three speakers per side. Speakers can be added or removed dynamically. Speaker names are stored in the debate configuration and later used to generate the speaking order. This avoids the need for paper-based lists and makes it easier for the moderator to track participants.

Moderator controls were implemented in the offline moderator view. The moderator can start preparation time, skip preparation, start or pause the speaking timer, reset the timer, signal a Point of Information, move to the next turn, and end the debate. The speaking order is generated automatically by alternating between the “for” and “against” sides. The current speaker is highlighted, completed turns are visually marked, and upcoming turns remain visible for reference.

Timer management is a major result of the offline module. The timer counts down during the speaking phase and changes visual emphasis as time decreases. The system uses warning colors to indicate urgency, making the timer easy to understand during a live debate. This reduces the need for a separate timekeeper and helps maintain discipline in debate flow.

Display synchronization is achieved using browser session storage. The moderator view writes the current debate state into session storage, while the display view reads it at regular intervals. This allows a separate projector screen to show the current speaker, motion, round, timer, preparation phase, and Point of Information alerts. The result is a professional presentation experience for offline events without requiring a server connection.

Summary generation is implemented at the end of the offline debate. The moderator can declare the winning side, and the application displays a result screen containing the motion, speakers, rounds, duration, and winner. If the user is authenticated, the result can be saved to Firestore as part of the user’s debate history. This creates a record of participation that can be used later for dashboard statistics and future ranking features.

Overall, the offline debate module successfully transforms a manually managed debate into a structured digital workflow. It reduces organizer effort, improves visibility for the audience, and gives the moderator a single control surface for managing the entire event.

### 8.2.3 Online Debate Results

The online debate module extends Debatrix beyond physical classroom usage. It allows users to create and join online debate rooms, synchronize debate state in real time, participate through video, and involve an audience through a separate audience view.

Room creation was implemented using Firestore. When a host creates a room, the application generates a room code and stores the debate configuration in the `rooms` collection. The stored data includes the topic, host information, speakers, rounds, minutes per turn, current speaker, current side, timer values, Point of Information status, phase, and turn order. This creates a shared source of truth for all users connected to the room.

Room joining allows another user to enter an existing room code and connect to the same debate. The application checks whether the room exists and whether the debate has already ended. If the room is valid, the user is navigated to the online room page. If the room is invalid, the system displays an error message.

Real-time synchronization is implemented through Firestore snapshot listeners. When the host starts the timer, pauses it, moves to the next turn, triggers a Point of Information, or ends the debate, the room document is updated. Other connected users receive those updates through `onSnapshot`, allowing the interface to remain synchronized. This result confirms that Debatrix can support remote structured debate activities.

Audience participation is supported through an audience route. The audience view displays the current debate state, including topic, speaker, side, timer, round, and Point of Information status. A QR code can be shown from the online room so that audience members can open the audience page quickly. This improves audience engagement, which is often difficult in traditional or remote debate formats.

The voting mechanism allows audience members to vote for the “for” or “against” side after the debate ends. Votes are stored in a Firestore subcollection and counted on the online summary page. This creates a simple but useful audience feedback system.

Jitsi integration provides the video communication layer for online debates. The online room embeds a Jitsi meeting using an iframe, with the room name based on the Debatrix room code. This allows participants to speak face-to-face while Debatrix manages the debate structure, timing, topic, and room state. The use of Jitsi is practical because it avoids the need to build a custom video calling system.

The online debate results show that Debatrix is not limited to local events. It can support remote debates, online classroom activities, and hybrid debate formats where some participants or audience members join digitally.

### 8.2.4 Topic Roller Results

The topic roller module supports topic generation and randomization. It helps users quickly select debate motions instead of relying only on manual topic preparation. This is useful for classrooms, practice sessions, informal debate activities, and events where organizers need a topic quickly.

Topic generation is implemented using predefined topic lists and animated randomizer interfaces. The user can spin the topic roller and receive a selected debate motion. The system also contains service-level topic generation functions that can return random topics, weighted random topics, multiple topics, or searched topics.

Randomization improves fairness because topics are not selected by personal preference each time. The service-level weighted random topic function avoids immediate repetition, which helps prevent the same motion from appearing consecutively. This creates a better experience for repeated practice sessions.

The topic roller result is important because topic selection is often one of the first challenges in organizing a debate. By providing a fast and interactive topic generation tool, Debatrix reduces preparation time and makes spontaneous debate sessions easier to conduct.

## 8.3 Discussion of Results

The results of Debatrix show that the system is effective as a debate management platform for both offline and online use cases. The application does not simply display information; it actively supports the complete debate process from preparation to result declaration. The system’s effectiveness can be discussed in terms of objective achievement, user benefits, and educational impact.

### 8.3.1 Achievement of Objectives

The offline debate objective was achieved through the implementation of the setup wizard, moderator control panel, timer system, display view, and summary page. These features provide a complete solution for in-person debate management. The platform can replace manual timer apps, paper-based speaker lists, verbal instructions, and improvised projector displays with a single structured workflow.

The online debate objective was achieved through Firestore room creation, room joining, real-time synchronization, Jitsi video integration, audience view, voting, and online summary. Although online debate performance depends on internet connectivity, the implemented module successfully demonstrates how structured debate can be conducted remotely.

The authentication objective was achieved through Firebase Authentication and protected routes. The system can identify users, protect private pages, and associate saved debates with authenticated accounts. This is necessary for long-term features such as history tracking, leaderboards, rankings, and personalized analytics.

The user engagement objective was achieved through features such as topic roller animation, audience voting, Point of Information alerts, real-time display screens, and debate summaries. These elements make the platform more engaging than a simple form-based management tool. They help create a debate environment that feels organized, visible, and interactive.

### 8.3.2 Benefits of the System

The first major benefit of Debatrix is improved debate organization. The system guides the organizer through motion entry, speaker entry, format selection, debate control, and result declaration. This reduces confusion and makes the debate process more predictable.

The second benefit is reduced manual effort. In traditional debates, organizers often use a stopwatch, paper notes, manual speaker order, and verbal reminders. Debatrix combines these activities into a single interface. The moderator no longer needs separate tools for timing, speaker tracking, display, and summary.

The third benefit is better participant management. Speaker names are entered before the debate begins and reused throughout the debate. The current speaker is clearly shown, and the next speaker can be prepared in advance. This avoids interruptions and improves debate flow.

The fourth benefit is improved accessibility. Offline mode allows the platform to be used in environments where internet access is not reliable. Online mode allows participants from different locations to join a structured debate. The display and audience views make the debate easier for observers to follow.

Debatrix also creates a foundation for historical tracking. Saved debate records can help students observe their participation over time. This transforms debate from a one-time event into an ongoing skill development activity.

### 8.3.3 Educational Impact

Debatrix has strong educational value because debate is closely connected to communication skills, critical thinking, leadership, research ability, and confidence. A well-structured debate requires students to understand a topic, form arguments, listen to opposing views, respond logically, and communicate persuasively.

The platform can support public speaking development by giving students more opportunities to speak in a controlled environment. The timer encourages concise speech, while the structured turn order gives each participant a clear role. Over time, repeated debate practice can improve confidence and reduce fear of public speaking.

Critical thinking is strengthened because students must analyze both sides of a motion. In classroom usage, teachers can assign students to argue positions they may not personally agree with. This encourages perspective-taking and evidence-based reasoning. Debatrix can support this by making it easier to organize debate sessions frequently.

The system can be used in schools, colleges, universities, and debate clubs. Teachers can use it for classroom discussions, club coordinators can use it for competitions, and students can use it for practice. By reducing organizational friction, Debatrix increases the chance that debate activities happen more often.

Debate skill enhancement is also supported through summary and history features. Although the current scoring logic is basic, the platform already stores debate records and can later expand into detailed feedback, performance analytics, AI evaluation, and ranking systems.

## 8.4 Comparative Analysis

Traditional debate management usually depends on manual effort. Organizers select topics manually, track time using phones or stopwatches, write speaker names on paper, announce turns verbally, and collect votes informally. This approach can work for small events, but it becomes difficult as the number of participants, rounds, or audience members increases.

Debatrix improves this process by digitizing the major parts of debate management. Topic selection can be automated, timer tracking is built into the moderator interface, participant data is stored digitally, audience voting is integrated, debate history can be saved, and online debate support is available.

| Feature | Traditional Method | Debatrix |
|---|---|---|
| Topic Selection | Manual | Automated topic roller and topic services |
| Time Tracking | Manual stopwatch or phone timer | Integrated debate timer |
| Participant Management | Paper-based or verbal | Digital speaker lists |
| Moderator Control | Manual announcements | Dedicated moderator interface |
| Display for Audience | Limited or unavailable | Projector-friendly display view |
| Audience Voting | Difficult to collect and count | Integrated online voting |
| Debate History | Usually not maintained | Stored in Firestore for users |
| Online Debate Support | Limited or depends on separate tools | Online rooms with Jitsi and Firestore |
| Result Declaration | Manual | Summary page with winner declaration |
| Scalability | Difficult for repeated events | Suitable for repeated and structured use |

The comparison shows that Debatrix provides clear advantages over traditional debate management. It does not remove the human role of the moderator, judge, or participant. Instead, it removes repetitive administrative work so that organizers can focus on the quality of the debate.

One of the most important advantages is consistency. Manual debates can vary greatly depending on the organizer’s preparation. Debatrix standardizes the process by providing the same workflow every time. This is useful for educational institutions that want to conduct debates regularly.

Another advantage is audience engagement. In traditional debates, audiences may not always know who is speaking, how much time remains, or when they can vote. Debatrix solves this through the display view and audience view. This makes the debate easier to follow and more participatory.

Debatrix also provides a foundation for long-term improvement. Traditional debates often end without any record. Debatrix can store debate outcomes, calculate points, and support future analytics. This helps students track their growth and gives institutions a way to measure participation.

## 8.5 Limitations of the Current System

Although Debatrix achieves its main objectives, the current version has limitations. These limitations are important to acknowledge because they define the scope of the present system and provide direction for future work.

### 8.5.1 Internet Dependency

The offline debate module can operate locally after the application is loaded, but the online module depends on internet connectivity. Firebase Authentication, Firestore synchronization, Jitsi video calling, and online audience voting all require a stable connection. If the internet connection is weak or unavailable, online room creation, joining, synchronization, and video communication may be affected.

### 8.5.2 Firestore Latency

Firestore provides real-time synchronization, but updates can still experience small delays depending on network speed and Firebase response time. This is especially relevant for online timers because the host updates the timer state regularly. In normal conditions the delay is acceptable, but under poor network conditions participants may see slight differences in timer display.

### 8.5.3 Basic Scoring Logic

The current scoring mechanism is basic. User points are calculated using simple win, loss, or participation-based logic. It does not yet evaluate argument strength, speaking clarity, evidence usage, rebuttal quality, or audience persuasion. A more advanced scoring system would make the platform more useful for competitions and skill development.

### 8.5.4 Limited Analytics

The current system stores debate history and can support basic dashboard statistics. However, analytics are still limited. Future versions can include speaker-level statistics, win trends, topic category performance, participation frequency, audience vote trends, and performance reports over time.

### 8.5.5 Room Code Collision Possibility

Online room codes are generated randomly. Although the probability of collision may be low for small-scale usage, the system should check whether a generated code already exists before creating a new room. This is important for production-level reliability, especially if the platform is used by many users at the same time.

## 8.6 Future Enhancements

The future scope of Debatrix is significant. The current version provides the foundation for debate management, but future versions can expand the platform into a complete debate education, competition, analytics, and AI-assisted communication ecosystem. These enhancements include both technical improvements and broader educational, organizational, and societal possibilities.

### 8.6.1 AI Judge and Automated Evaluation

One of the most important future enhancements is AI judge integration. Future versions of Debatrix can use Artificial Intelligence to evaluate debate performance automatically. This would allow the platform to move beyond simple winner declaration and provide detailed, data-driven feedback to every participant.

An AI judge can analyze argument quality, logical consistency, relevance to the motion, persuasiveness, speaking confidence, evidence usage, and rebuttal effectiveness. For example, the system could check whether a speaker stayed focused on the motion, whether the argument was supported by examples or facts, whether the rebuttal directly addressed the opponent’s point, and whether the conclusion was persuasive.

The AI judge could generate scores similar to competition judging rubrics. Scores may be divided into categories such as content, logic, delivery, evidence, rebuttal, confidence, and overall persuasiveness. Instead of giving only a final winner, the system could produce a detailed report explaining why one side performed better and how each speaker can improve.

Large Language Models can be used to analyze speech transcripts, while speech analysis systems can evaluate tone, pace, pauses, clarity, and confidence. Over time, AI models can be trained on thousands of debate recordings and transcripts to improve accuracy. With enough high-quality data, Debatrix could provide feedback that is useful for both beginners and advanced debaters.

### 8.6.2 AI Debate Coach

An AI Debate Coach would help students practice before participating in real debates. Unlike an AI judge, which evaluates a completed debate, the AI coach would guide students during preparation and training.

The coach could analyze a student’s speaking style, detect filler words, suggest stronger arguments, recommend rebuttal strategies, improve vocabulary, and help structure speeches. It could also generate possible opposing arguments so that students can practice responding before the actual debate.

For public speaking development, the AI coach could analyze speaking speed, clarity, confidence, pronunciation, and pauses. It could then provide friendly feedback such as reducing filler words, strengthening opening statements, making evidence clearer, or improving conclusion impact.

This feature would be highly useful in educational settings. Students who are nervous about public speaking could practice privately with AI before speaking in front of classmates. Over time, the coach could help students become more confident, organized, and persuasive speakers.

### 8.6.3 Global Debate Ranking System

Debatrix can evolve into a debate ranking platform similar to competitive chess platforms such as Chess.com. In chess, players are motivated by ratings, rankings, titles, and tournament performance. A similar structure can be created for debate.

Every user could have a global debate profile containing debate history, rating, win rate, participation count, favorite topic categories, speaker strengths, and improvement areas. Debate ratings could be calculated based on wins, opponent strength, audience votes, AI judge scores, and consistency over time.

The platform can support skill levels and ranking ladders. Example titles may include Bronze Debater, Silver Debater, Gold Debater, Master Debater, and Grand Master Debater. These titles would create motivation and give students a clear sense of progress.

The ranking system can include school rankings, college rankings, regional rankings, state rankings, national rankings, and international rankings. Tournament standings can also be maintained automatically. This would allow institutions to compare performance and encourage healthy competition.

Such a ranking ecosystem can motivate students to debate more often. Instead of treating debate as a one-time event, students would see it as a skill they can improve over months and years. This can create the same continuous improvement culture seen in chess, coding competitions, and sports.

### 8.6.4 Debate Achievement and Badge System

Future versions can include an achievement and badge system. This gamification layer can reward participation, consistency, improvement, and excellence. Not every student will win every debate, so the platform should also recognize effort and growth.

Achievement badges can include first debate completed, ten debates completed, winning streak, best rebuttal, best speaker, most improved debater, topic explorer, audience favorite, and consistent participant. Debate milestones can encourage students to continue practicing even when they do not win every match.

Gamification can make learning more engaging. Students often respond positively to visible progress indicators, badges, titles, and streaks. If designed carefully, these features can increase participation without reducing the seriousness of debate.

### 8.6.5 AI Training Using Historical Debates

As Debatrix grows, it can collect a large amount of debate data, including topics, transcripts, recordings, audience votes, judge decisions, and performance reports. With proper consent, privacy protection, and anonymization, this historical data can become valuable for AI research.

Debate datasets can be used for argument classification, persuasion analysis, stance detection, rebuttal evaluation, and public speaking assessment. Natural Language Processing models can learn to identify claims, evidence, counterarguments, fallacies, and emotional appeals.

Debatrix could become a research platform for Artificial Intelligence and Natural Language Processing. Universities and researchers could use anonymized debate data to study how people argue, persuade, respond, and improve. These AI models could then be integrated back into Debatrix, creating a cycle where real debates improve AI systems and AI systems improve debate training.

### 8.6.6 Educational Impact and Institutional Adoption

Debatrix can have a strong educational impact if adopted by schools, colleges, universities, and debate clubs. Debate improves communication skills, public speaking, critical thinking, leadership, listening ability, and analytical reasoning. However, many institutions conduct debates only occasionally because organizing them requires effort.

Debatrix reduces this effort by providing topic generation, timer control, speaker management, audience display, online participation, and result tracking. Teachers can conduct classroom debates more frequently. Debate clubs can manage practice sessions and competitions more professionally. Colleges can use the platform for inter-class and inter-college events.

In schools, Debatrix can help students develop confidence from an early age. In colleges, it can support placement training, communication skill development, Model United Nations practice, and public speaking programs. In universities, it can support structured academic discussions, seminars, and policy debates.

### 8.6.7 Organizational and Corporate Usage

Debatrix can also be adapted for companies and corporate training programs. Debate is not only an academic activity; it is also a powerful method for improving workplace communication, decision-making, leadership, and presentation skills.

Companies can use Debatrix for leadership development programs, employee communication workshops, group discussions, decision-making exercises, and presentation training. For example, teams can be assigned to argue for and against a business strategy before management makes a final decision. This helps organizations consider multiple viewpoints and avoid one-sided decisions.

Corporate debate sessions can also improve confidence, active listening, evidence-based reasoning, and persuasion. These skills are valuable in sales, consulting, management, human resources, legal teams, and leadership roles. A future enterprise version of Debatrix could include private rooms, organization dashboards, employee progress reports, and customized training modules.

### 8.6.8 Government and Parliamentary Usage

The platform can be adapted for student parliaments, youth parliaments, legislative training programs, and public policy discussions. Structured debate is closely connected to democratic participation because parliaments and councils use debate to examine ideas, policies, and decisions.

Many regions conduct structured debates, youth parliament programs, civic education initiatives, and public discussion forums. Debatrix could provide digital infrastructure for managing participants, speakers, timing, voting, audience engagement, and archival of discussions.

In student parliament simulations, the system could manage motions, speaker lists, speaking time, and result voting. In youth parliament programs, it could help organizers conduct large-scale debate sessions with better structure. In public policy discussions, it could help communities compare arguments for and against proposed policies.

Future versions may support parliamentary simulation programs with multiple parties, amendments, formal motions, chairperson controls, and detailed archives. This would require extending the current two-side debate format into a more complex parliamentary model, but the current modular architecture provides a foundation for such growth.

### 8.6.9 National Debate Ecosystem

A long-term vision for Debatrix is to become a nationwide debate network. Instead of being only a debate management tool, it could become a platform where schools, colleges, debate clubs, and individual participants compete and learn together.

This ecosystem could include inter-school competitions, inter-college competitions, state-level tournaments, national championships, and online debate leagues. Participants from different regions could compete without needing to travel for every event. This would increase access for students from smaller towns and institutions with limited resources.

A national debate ecosystem can also create institutional rankings. Schools and colleges could earn points based on student participation and performance. Regional and national leaderboards could encourage institutions to invest more in communication skill development.

The social layer of such a platform would also be important. Debatrix could include recorded debate libraries, mentorship programs, topic banks, training resources, and community discussions. This would help beginners learn from experienced debaters and make debate culture more accessible.

### 8.6.10 Research and Innovation Opportunities

Debatrix has the potential to support research and innovation in Natural Language Processing, AI-assisted argument analysis, educational technology, communication skill assessment, and human-AI collaboration.

In Natural Language Processing, the platform can provide structured debate transcripts for argument mining, stance detection, logical fallacy detection, persuasion analysis, and rebuttal classification. In educational technology research, Debatrix can help study whether digital debate tools improve public speaking confidence and critical thinking.

In communication skill assessment, the platform can support research into automatic evaluation of clarity, confidence, vocabulary, tone, and structure. In human-AI collaboration, future versions can explore AI co-debaters, AI practice opponents, real-time suggestion systems, and AI-generated feedback.

These possibilities show that Debatrix can evolve beyond a debate management platform. It can become a comprehensive ecosystem for debate education, skill development, competitive rankings, institutional adoption, and AI-assisted communication training.

## 8.7 Conclusion

This chapter presented the results, discussion, comparative analysis, limitations, and future enhancement possibilities of Debatrix. The results show that the project successfully achieved its major objectives. The system provides authentication, offline debate management, online debate rooms, topic generation, audience participation, result declaration, and debate history tracking.

The offline debate module is especially valuable because it solves real problems faced during physical debate events, including manual timing, speaker tracking, lack of display support, and difficult summary generation. The online module extends the platform to remote participation by using Firestore synchronization and Jitsi video integration. The topic roller improves preparation by helping users generate debate motions quickly and fairly.

The key finding is that Debatrix does not attempt to replace the human value of debate. Instead, it supports the human activity by removing administrative friction. Organizers can focus on running better events, moderators can control the debate more clearly, participants can understand their turns, and audiences can follow the debate more easily.

The educational value of the system is significant. Debate helps students develop public speaking, critical thinking, confidence, leadership, listening, and analytical reasoning. By making debates easier to organize and more engaging to participate in, Debatrix can encourage more frequent debate practice in schools, colleges, universities, and clubs.

The future potential of Debatrix is much larger than the current version. AI judge integration, AI debate coaching, global rankings, achievement badges, historical debate datasets, corporate training, parliamentary simulations, national debate leagues, and research applications can transform the platform into a broader debate ecosystem.

Beyond being a debate management application, Debatrix has the potential to evolve into a comprehensive debate ecosystem that combines artificial intelligence, educational technology, competitive ranking systems, and large-scale community participation. By integrating advanced AI evaluation, global leaderboards, mobile accessibility, and institutional adoption, the platform can contribute significantly to the development of communication, critical thinking, and leadership skills among future generations.
