import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { UserProvider, useUser } from "./context/UserContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function Layout() {
  const { theme } = useUser();

  const pageBackground = {
    light: "bg-[#F7F3EB]",
    dark: "bg-[#0D1421]",
    purple: "bg-[#171124]",
    rose: "bg-[#F8E9E9]",
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        pageBackground[theme] || pageBackground.light
      }`}
    >
      <Sidebar />

      <div className="min-h-screen md:ml-[260px]">
        <Navbar />

        <main className="min-h-[calc(100vh-85px)] p-5 md:p-8 lg:p-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </UserProvider>
  );
}