
// import { createContext, useContext, useEffect, useState } from 'react';
// import { api } from '../services/api';

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.getProfile()
//       .then((data) => {
//         setUser(data.user || data);
//       })
//       .catch(() => {
//         setUser(null);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   async function login(credentials) {
//     const data = await api.login(credentials);

//     if (data.user) {
//       setUser(data.user);
//     }

//     return data;
//   }

//   async function logout() {
//     await api.logout();
//     setUser(null);
//   }

//   const value = {
//     user,
//     loading,
//     isAuthenticated: !!user,
//     login,
//     logout,
//     setUser,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);

//   if (!ctx) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }

//   return ctx;
// }













import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

function normalizeUser(user) {
  if (!user) return null;

  return {
    ...user,
    name: user.name || user.username || "",
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api.getProfile()
      .then((data) => {
        if (active) setUser(normalizeUser(data?.user || data));
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(credentials) {
    const data = await api.login(credentials);
    setUser(normalizeUser(data?.user));
    return data;
  }

  async function logout() {
    try {
      await api.logout();
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
        setUser: (nextUser) => setUser(normalizeUser(nextUser)),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}


