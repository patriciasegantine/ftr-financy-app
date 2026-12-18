import { Route, Routes } from "react-router";
import { LoginPage } from "./pages/login/login-page";
import { SignUpPage } from "./pages/sign-up/sign-up-page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
    </Routes>
  );
}

export default App;
