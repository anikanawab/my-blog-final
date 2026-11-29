import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function login(username, password) {
    if (username.trim() === "" || password.trim() === "") {
      return false;
    }

    const newUser = { username: username };
    setUser(newUser);
    sessionStorage.setItem("user", JSON.stringify(newUser));
    return true;
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

