import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "maleeha_users";
const CURRENT_KEY = "maleeha_current_user";

const readJSON = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(CURRENT_KEY, null));

  const saveCurrent = (u) => {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(u));
    setUser(u);
  };

  // CONNECT BACKEND: signup aur login ki jagah apni API call lagayen
  const signup = ({ name, email, phone, password }) => {
    const users = readJSON(USERS_KEY, []);
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return { ok: false, message: "An account with this email already exists." };
    }
    users.push({ name, email, phone, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    saveCurrent({ name, email });
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = readJSON(USERS_KEY, []);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!found) {
      return { ok: false, message: "No account found with this email. Please sign up first." };
    }
    if (found.password !== password) {
      return { ok: false, message: "Incorrect password." };
    }
    saveCurrent({ name: found.name, email: found.email });
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}