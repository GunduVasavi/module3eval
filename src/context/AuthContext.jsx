import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const storedAuth = JSON.parse(localStorage.getItem("auth"));

  const [isAuth, setIsAuth] = useState(storedAuth?.isAuth || false);
  const [role, setRole] = useState(storedAuth?.role || "");

  const login = (role) => {
    setIsAuth(true);
    setRole(role);
    localStorage.setItem("auth", JSON.stringify({ isAuth: true, role }));
  };

  const logout = () => {
    setIsAuth(false);
    setRole("");
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider value={{ isAuth, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}