import React, { ReactNode } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

interface Props {
  children: ReactNode; // ReactNode englobe JSX.Element, string, null, fragment...
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  if (loading) return <div className="p-10 text-center">Chargement...</div>;
  if (!user) return <Navigate to="/login" />;

  return <>{children}</>;
};

export default ProtectedRoute;