import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import PlanningPage from "./pages/PlanningPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import ManagementPage from "./pages/ManagementPage.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

function ProtectedRoutes() {
  const { token } = useAuth();
  return token ? <DashboardPage /> : <Navigate to="/login" replace />;
}

function PlanningRoute() {
  const { token } = useAuth();
  return token ? <PlanningPage /> : <Navigate to="/login" replace />;
}

function ChatRoute() {
  const { token } = useAuth();
  return token ? <ChatPage /> : <Navigate to="/login" replace />;
}

function ManagementRoute() {
  const { token, user } = useAuth();
  return token && user?.role === "admin" ? <ManagementPage /> : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoutes />} />
          <Route path="/planning" element={<PlanningRoute />} />
          <Route path="/chat" element={<ChatRoute />} />
          <Route path="/management" element={<ManagementRoute />} />
        </Routes>
      </AuthProvider>
    </LanguageProvider>
  );
}
