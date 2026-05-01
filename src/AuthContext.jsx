import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");
  const [error, setError] = useState(null);

  const signup = async (username) => {
    setError(null);
    const response = await fetch(`${API}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message ?? "Signup failed.");
    setToken(result.token);
    setLocation("TABLET");
  };

  const authenticate = async () => {
    setError(null);
    if (!token) throw new Error("No token found. Please sign up first.");
    const response = await fetch(`${API}/authenticate`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message ?? "Authentication failed.");
    setLocation("TUNNEL");
  };

  const value = { location, error, setError, signup, authenticate };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
