import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "../features/shared/components/Root";
import { LandingPage } from "../features/shared/pages/LandingPage";
import { AuthPage } from "../features/shared/pages/AuthPage";
import { Dashboard } from "../features/shared/pages/Dashboard";
import { DebateRoom } from "../features/shared/pages/DebateRoom";
import { Analytics } from "../features/shared/pages/Analytics";
import { Leaderboard } from "../features/shared/pages/Leaderboard";
import { Profile } from "../features/shared/pages/Profile";
import { TopicRoller } from "../features/offline/pages/TopicRoller";
import { ModeSelection } from "../features/shared/pages/ModeSelection";
import { OfflineSetup } from "../features/offline/pages/OfflineSetup";
import { OfflineModeratorView } from "../features/offline/pages/OfflineModeratorView";
import { OfflineDisplayView } from "../features/offline/pages/OfflineDisplayView";
import { OfflineSummary } from "../features/offline/pages/OfflineSummary";
import { NotFound } from "../features/shared/pages/NotFound";
import { useAuth } from "../context/AuthContext";
import { OnlineLobby } from "../features/online/pages/onlineLobby";
import { OnlineRoom } from "../features/online/pages/onlineRoom";
import { OnlineAudience } from "../features/online/pages/onlineAudience";
import { OnlineSummary } from "../features/online/pages/onlineSummary";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "auth", Component: AuthPage },
      {
        path: "dashboard",
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
      },
      {
        path: "mode",
        element: <ProtectedRoute><ModeSelection /></ProtectedRoute>,
      },
      {
        path: "offline/setup",
        element: <ProtectedRoute><OfflineSetup /></ProtectedRoute>,
      },
      {
        path: "offline/moderator",
        element: <ProtectedRoute><OfflineModeratorView /></ProtectedRoute>,
      },
      {
        path: "offline/display",
        element: <OfflineDisplayView />,
      },
      {
        path: "offline/summary",
        element: <ProtectedRoute><OfflineSummary /></ProtectedRoute>,
      },
      {
        path: "debate/:id",
        element: <ProtectedRoute><DebateRoom /></ProtectedRoute>,
      },
      {
        path: "topics",
        element: <ProtectedRoute><TopicRoller /></ProtectedRoute>,
      },
      {
        path: "analytics",
        element: <ProtectedRoute><Analytics /></ProtectedRoute>,
      },
      {
        path: "leaderboard",
        element: <ProtectedRoute><Leaderboard /></ProtectedRoute>,
      },
      {
        path: "profile",
        element: <ProtectedRoute><Profile /></ProtectedRoute>,
      },
      {
        path: "online/lobby",
        element: <ProtectedRoute><OnlineLobby /></ProtectedRoute>,
      },
      {
        path: "online/room/:roomCode",
        element: <ProtectedRoute><OnlineRoom /></ProtectedRoute>,
      },
      {
        path: "online/audience/:roomCode",
        element: <OnlineAudience />,
      },
      {
        path: "online/summary/:roomCode",
        element: <ProtectedRoute><OnlineSummary /></ProtectedRoute>,
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
