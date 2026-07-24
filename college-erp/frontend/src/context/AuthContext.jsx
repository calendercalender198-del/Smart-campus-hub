import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const MOCK_USERS = {
  Student: {
    id: "STU-9842",
    name: "Alex Rivera",
    email: "alex.rivera@campus.edu",
    role: "Student",
    department: "Computer Science & Engineering",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    batch: "2023-2027",
    cgpa: "3.89",
    attendance: "94.2%"
  },
  Faculty: {
    id: "FAC-4021",
    name: "Dr. Evelyn Vance",
    email: "evelyn.vance@campus.edu",
    role: "Faculty",
    department: "Artificial Intelligence & Data Science",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    designation: "Associate Professor",
    courses: ["Deep Learning", "Data Structures", "Neural Networks"]
  },
  Admin: {
    id: "ADM-0001",
    name: "Sarah Jenkins",
    email: "sarah.jenkins@campus.edu",
    role: "Admin",
    department: "University Administration",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    accessLevel: "Super Administrator"
  },
  Placement: {
    id: "PLC-1044",
    name: "Marcus Sterling",
    email: "marcus.sterling@campus.edu",
    role: "Placement Director",
    department: "Corporate Relations & Placement Cell",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return MOCK_USERS.Student;
      }
    }
    return MOCK_USERS.Student;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || "demo-jwt-token");

  const login = (userData, jwtToken = "demo-jwt-token") => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", jwtToken);
  };

  const switchRole = (roleName) => {
    const newUser = MOCK_USERS[roleName] || {
      name: `Demo ${roleName}`,
      email: `${roleName.toLowerCase()}@campus.edu`,
      role: roleName,
      department: "General Campus",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"
    };
    login(newUser);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, switchRole, mockUsers: MOCK_USERS }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
