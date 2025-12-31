// src/AuthRoute.tsx
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

interface AuthRouteProps {
  children: React.ReactNode;
}

function AuthRoute({ children }: AuthRouteProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    console.log('AuthRoute - Auth check:', { isAuthenticated, token, user });
    
    // Give a small delay to allow auth store to initialize
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [isAuthenticated, token, user]);

  // Show loading while initializing
  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    console.log('AuthRoute - User is authenticated, redirecting to home');
    // If authenticated, redirect them from login/register pages to home
    return <Navigate to="/" replace />;
  }

  return <>{children}</>; // Render children (e.g., LoginPage) if not authenticated
}

export default AuthRoute;