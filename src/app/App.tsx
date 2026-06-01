import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "../context/AuthContext";
import { OfflineDebateProvider } from "../features/offline/contexts/OfflineDebateContext";
import { OnlineDebateProvider } from "../features/online/contexts/OnlineDebateContext";

export default function App() {
  return (
    <AuthProvider>
      <OfflineDebateProvider>
        <OnlineDebateProvider>
          <RouterProvider router={router} />
        </OnlineDebateProvider>
      </OfflineDebateProvider>
    </AuthProvider>
  );
}