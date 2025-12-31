// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/common/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import SignUpPage from "@/pages/auth/SignUpPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ProfilePage from "@/pages/common/ProfilePage";
import AppointmentsPage from "@/pages/doctor/AppointmentsPage";
import BillingPage from "@/pages/patient/BillingPage";
import NotFoundPage from "@/pages/common/NotFoundPage";
import ProtectedRoute from "@/components/ProtectedRoute";
import AuthRoute from "@/components/AuthRoute";
import { Toaster } from "@/components/ui/toaster"; // Assuming this is for generic toasts
import { Toaster as SonnerToaster } from "@/components/ui/sonner"; // Assuming this is for sonner specific toasts
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth pages: Accessible only if NOT logged in, redirects to dashboard if already logged in */}
          <Route
            path="/login"
            element={
              <AuthRoute>
                <LoginPage />
              </AuthRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthRoute>
                <SignUpPage />
              </AuthRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <AuthRoute>
                <ForgotPasswordPage />
              </AuthRoute>
            }
          />

          {/* Protected pages: Accessible only if logged in, redirects to login if NOT logged in */}
          <Route
            path="/" // This is your main dashboard route
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/appointments"
            element={
              <ProtectedRoute>
                <AppointmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing"
            element={
              <ProtectedRoute>
                <BillingPage />
              </ProtectedRoute>
            }
          />
  
          {/* Catch all: For any unmatched routes */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
      {/* Toasters and TooltipProvider are outside BrowserRouter, which is fine for global elements */}
      <Toaster />
      <SonnerToaster />
    </TooltipProvider>
  );
}

export default App;