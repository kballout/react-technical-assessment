import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

type PublicRouteProps = {
  children: ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const token = localStorage.getItem('token');
  
  // If user is logged in, redirect to home page
  if (token) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
