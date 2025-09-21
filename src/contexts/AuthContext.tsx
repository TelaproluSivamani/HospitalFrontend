import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  signup: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async ( username: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:8070/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName: username, password }),
      });
      if (!response.ok) return false;
      const data = await response.json();

      // Set user in context
      setUser({
        id: data.id,
        username: data.userName, // match your backend property
        email: data.email,
        password: data.password
      });
      return true;
    } catch (err) {
      return false;
    }
  };


  
  const signup = async (email: string, username: string, password: string): Promise<boolean> => {
  try {
    const response = await fetch("http://localhost:8070/api/users/signup", {
      method: "POST",


      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, userName: username, password }),
    });

    if (!response.ok) return false;

    const data = await response.json();

    // Optionally: auto-login after signup
    setUser({
      id: data.id,
      username: data.userName,
      email: data.email,
      password:data.password
    });

    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};


  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};