import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");
    const isAdmin = localStorage.getItem("is_admin") === "true";
    if (token) {
      setUser({ name, isAdmin });
    }
  }, []);

  const login = (data) => {
    localStorage.setItem("token", data.access);
    localStorage.setItem("name", data.name);
    localStorage.setItem("is_admin", data.is_admin);
    setUser({ name: data.name, isAdmin: data.is_admin });
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };