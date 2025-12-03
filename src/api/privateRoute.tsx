import React from "react";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: React.ReactElement;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const storedUser = localStorage.getItem("user");

  return storedUser ? children : <Navigate to="/" replace />;
};

export default PrivateRoute;
