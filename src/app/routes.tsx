import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./components/Root";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { Dashboard } from "./pages/Dashboard";
import { DebateRoom } from "./pages/DebateRoom";
import { Analytics } from "./pages/Analytics";
import { Leaderboard } from "./pages/Leaderboard";
import { Profile } from "./pages/Profile";
import { TopicRoller } from "./pages/TopicRoller";
import { ModeSelection } from "./pages/ModeSelection";
import { OfflineSetup } from "./pages/OfflineSetup";
import { OfflineModeratorView } from "./pages/OfflineModeratorView";
import { OfflineDisplayView } from "./pages/OfflineDisplayView";
import { OfflineSummary } from "./pages/OfflineSummary";
import { NotFound } from "./pages/NotFound";
import { useAuth } from "../context/AuthContext";
import { OnlineLobby } from "./pages/online/onlineLobby";
import { OnlineRoom } from "./pages/online/onlineRoom";
import { OnlineAudience } from "./pages/online/onlineAudience";
import { OnlineSummary } from "./pages/online/onlineSummary";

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
