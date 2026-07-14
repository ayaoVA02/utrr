import { Routes, Route } from "react-router-dom";
import WelcomePage from "../pages/WelcomePage";
import ProfileEditPage from "../pages/ProfileEditPage";
import WebAppDesktop from "../components/WebAppDesktop";
import RegisterPage from "../pages/auth/RegisterPage";
import LoginPage from "../pages/auth/LoginPage";
import OtpPage from "../pages/auth/OtpPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/otp" element={<OtpPage />} />
      <Route path="/profile-edit" element={<ProfileEditPage />} />
      
      {/* ປ່ຽນໃຫ້ /chat ມາທີ່ WebAppDesktop ຫຼັກ */}
      <Route path="/chat" element={<WebAppDesktop />} />
    </Routes>
  );
}