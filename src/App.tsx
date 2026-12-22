import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "./components/app-layout/app-layout";
import { useCurrentUser } from "./auth/current-user";
import { CategoriesPage } from "./pages/categories/categories-page";
import { DashboardPage } from "./pages/dashboard/dashboard-page";
import { LoginPage } from "./pages/login/login-page";
import { ProfilePage } from "./pages/profile/profile-page";
import {
  SessionError,
  SessionLoading,
} from "./pages/session-status/session-status";
import { SignUpPage } from "./pages/sign-up/sign-up-page";
import { TransactionsPage } from "./pages/transactions/transactions-page";

function App() {
  const { user, isLoading, error, refetch } = useCurrentUser();

  if (isLoading) return <SessionLoading />;
  if (error) return <SessionError onRetry={() => refetch()} />;

  // One set of routes per state: a page that does not exist for the current
  // state sends the user to "/", which shows the login or the dashboard.
  if (!user) {
    return (
      <Routes>
        <Route index element={<LoginPage />} />
        <Route path="sign-up" element={<SignUpPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<AppLayout user={user} />}>
        <Route index element={<DashboardPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="profile" element={<ProfilePage user={user} />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
