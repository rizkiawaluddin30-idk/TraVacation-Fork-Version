import React, { createContext, useContext, useState } from 'react';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;
}

interface StoredUser extends User {
  password: string;
}

interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  password?: string;
  avatar?: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (payload: SignupPayload) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (payload: UpdateProfilePayload) => void;
  deleteAccount: () => void;
}

const USERS_KEY = 'travacation_users';
const SESSION_KEY = 'travacation_session';
const DEFAULT_AVATAR = './assets/images/ppdefault.jpg';

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      return JSON.parse(raw) as StoredUser[];
    }
  } catch {
    // ignore corrupted storage
  }
  const demoUser: StoredUser = {
    id: 'demo-1',
    email: 'demo@travacation.id',
    password: 'demo1234',
    firstName: 'Traveler',
    lastName: 'Demo',
    avatar: DEFAULT_AVATAR,
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([demoUser]));
  return [demoUser];
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublicUser(u: StoredUser): User {
  return {
    id: u.id,
    email: u.email,
    firstName: u.firstName,
    lastName: u.lastName,
    avatar: u.avatar || DEFAULT_AVATAR,
  };
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    loadUsers();
    return loadSession();
  });

  const login = (email: string, password: string) => {
    const users = loadUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      return { ok: false, error: 'Email tidak terdaftar.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Password salah.' };
    }
    const pub = toPublicUser(found);
    setUser(pub);
    localStorage.setItem(SESSION_KEY, JSON.stringify(pub));
    return { ok: true };
  };

  const signup = ({ firstName, lastName, email, password }: SignupPayload) => {
    const users = loadUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { ok: false, error: 'Email sudah terdaftar.' };
    }
    const newUser: StoredUser = {
      id: `user-${Date.now()}`,
      email: email.trim(),
      password,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      avatar: DEFAULT_AVATAR,
    };
    saveUsers([...users, newUser]);
    const pub = toPublicUser(newUser);
    setUser(pub);
    localStorage.setItem(SESSION_KEY, JSON.stringify(pub));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateProfile = ({
    firstName,
    lastName,
    password,
    avatar,
  }: UpdateProfilePayload) => {
    if (!user) return;
    const users = loadUsers();
    const updated = users.map((u) => {
      if (u.id !== user.id) return u;
      return {
        ...u,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        password: password ? password : u.password,
        avatar: avatar ?? u.avatar,
      };
    });
    saveUsers(updated);
    const current = updated.find((u) => u.id === user.id);
    if (current) {
      const pub = toPublicUser(current);
      setUser(pub);
      localStorage.setItem(SESSION_KEY, JSON.stringify(pub));
    }
  };

  const deleteAccount = () => {
    if (!user) return;
    const users = loadUsers().filter((u) => u.id !== user.id);
    saveUsers(users);
    logout();
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, updateProfile, deleteAccount }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
