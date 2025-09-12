import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
}

export interface SignupData {
  fullName: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In-memory storage for users and sessions
interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  password: string; // In production, this would be hashed
  createdAt: string;
}

class AuthStorage {
  private users: Map<string, StoredUser> = new Map();
  private sessions: Map<string, string> = new Map(); // sessionId -> userId
  
  // Initialize with some demo users
  constructor() {
    this.addUser({
      fullName: 'Demo User',
      email: 'demo@ecosathi.com',
      password: 'demo123',
      id: '1',
      createdAt: new Date().toISOString()
    });
  }

  private addUser(user: StoredUser) {
    this.users.set(user.email.toLowerCase(), user);
  }

  findUserByEmail(email: string): StoredUser | undefined {
    return this.users.get(email.toLowerCase());
  }

  createUser(data: SignupData): StoredUser | null {
    const email = data.email.toLowerCase();
    if (this.users.has(email)) {
      return null; // User already exists
    }

    const newUser: StoredUser = {
      id: Math.random().toString(36).substring(2, 15),
      fullName: data.fullName,
      email,
      password: data.password, // In production, hash this
      createdAt: new Date().toISOString()
    };

    this.addUser(newUser);
    return newUser;
  }

  validateCredentials(email: string, password: string): StoredUser | null {
    const user = this.findUserByEmail(email);
    if (user && user.password === password) {
      return user;
    }
    return null;
  }

  createSession(userId: string): string {
    const sessionId = Math.random().toString(36).substring(2, 15);
    this.sessions.set(sessionId, userId);
    return sessionId;
  }

  getUserFromSession(sessionId: string): StoredUser | null {
    const userId = this.sessions.get(sessionId);
    if (!userId) return null;

    const users = Array.from(this.users.values());
    return users.find(user => user.id === userId) || null;
  }

  destroySession(sessionId: string) {
    this.sessions.delete(sessionId);
  }
}

const authStorage = new AuthStorage();

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const sessionId = localStorage.getItem('ecosathi_session');
    if (sessionId) {
      const storedUser = authStorage.getUserFromSession(sessionId);
      if (storedUser) {
        setUser({
          id: storedUser.id,
          fullName: storedUser.fullName,
          email: storedUser.email,
          createdAt: storedUser.createdAt
        });
      } else {
        localStorage.removeItem('ecosathi_session');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    console.log('Attempting login for:', email);
    
    const storedUser = authStorage.validateCredentials(email, password);
    if (storedUser) {
      const sessionId = authStorage.createSession(storedUser.id);
      localStorage.setItem('ecosathi_session', sessionId);
      
      setUser({
        id: storedUser.id,
        fullName: storedUser.fullName,
        email: storedUser.email,
        createdAt: storedUser.createdAt
      });
      
      console.log('Login successful for:', email);
      return true;
    }
    
    console.log('Login failed for:', email);
    return false;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    console.log('Attempting signup for:', data.email);
    
    const newUser = authStorage.createUser(data);
    if (newUser) {
      const sessionId = authStorage.createSession(newUser.id);
      localStorage.setItem('ecosathi_session', sessionId);
      
      setUser({
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        createdAt: newUser.createdAt
      });
      
      console.log('Signup successful for:', data.email);
      return true;
    }
    
    console.log('Signup failed for:', data.email);
    return false;
  };

  const logout = () => {
    console.log('Logging out user:', user?.email);
    const sessionId = localStorage.getItem('ecosathi_session');
    if (sessionId) {
      authStorage.destroySession(sessionId);
      localStorage.removeItem('ecosathi_session');
    }
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}