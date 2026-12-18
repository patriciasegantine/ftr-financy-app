import { Navigate, Route, Routes } from "react-router";
import { useCurrentUser } from "./lib/current-user";
import { HomePage } from "./pages/home/home-page";
import { LoginPage } from "./pages/login/login-page";
import {
  SessionError,
  SessionLoading,
} from "./pages/session-status/session-status";
import { SignUpPage } from "./pages/sign-up/sign-up-page";

function App() {
  const { user, isLoading, error, refetch } = useCurrentUser();

  if (isLoading) return <SessionLoading />;
  if (error) return <SessionError onRetry={() => refetch()} />;

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <HomePage user={user} /> : <LoginPage />}
      />
      <Route
        path="/sign-up"
        element={user ? <Navigate to="/" replace /> : <SignUpPage />}
      />
    </Routes>
  );
}

export default App;
