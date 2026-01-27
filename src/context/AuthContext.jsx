import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("authUser")) || null
  );
  const [role, setRole] = useState(
    localStorage.getItem("role") || null
  );

  const login = (userData, userRole = null) => {
    setUser(userData);
    localStorage.setItem("authUser", JSON.stringify(userData));

    if (userRole) {
      setRole(userRole);
      localStorage.setItem("role", userRole);
    }
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    localStorage.removeItem("authUser");
    localStorage.removeItem("role");
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
