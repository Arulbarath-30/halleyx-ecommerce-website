import { useState, useEffect, createContext, useContext } from 'react';
import { AuthState, User } from '../types';

const AuthContext = createContext<{
  authState: AuthState;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>;
  logout: () => void;
  impersonateCustomer: (customer: User) => void;
  exitImpersonation: () => void;
} | null>(null);

// Mock users data
const mockUsers: User[] = [
  {
    id: 'admin-1',
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'customer-1',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'customer',
    isActive: true,
    createdAt: '2024-01-02T00:00:00Z'
  },
  {
    id: 'customer-2',
    email: 'jane@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'customer',
    isActive: true,
    createdAt: '2024-01-03T00:00:00Z'
  }
];

// Mock passwords (in real app, these would be hashed)
const mockPasswords: { [key: string]: string } = {
  'admin@example.com': 'admin123',
  'john@example.com': 'password123',
  'jane@example.com': 'password123'
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isImpersonating: false,
    originalUser: null
  });

  useEffect(() => {
    // Check for stored auth
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth);
      setAuthState(parsed);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    const user = mockUsers.find(u => u.email === email);
    const validPassword = mockPasswords[email] === password;
    
    if (user && validPassword && user.isActive) {
      const token = `mock-jwt-token-${user.id}`;
      const newAuthState = {
        user,
        token,
        isImpersonating: false,
        originalUser: null
      };
      
      setAuthState(newAuthState);
      localStorage.setItem('auth', JSON.stringify(newAuthState));
      return true;
    }
    return false;
  };

  const register = async (email: string, password: string, firstName: string, lastName: string): Promise<boolean> => {
    // Check if user already exists
    if (mockUsers.find(u => u.email === email)) {
      return false;
    }

    const newUser: User = {
      id: `customer-${Date.now()}`,
      email,
      firstName,
      lastName,
      role: 'customer',
      isActive: true,
      createdAt: new Date().toISOString()
    };

    // Add to mock data
    mockUsers.push(newUser);
    mockPasswords[email] = password;

    const token = `mock-jwt-token-${newUser.id}`;
    const newAuthState = {
      user: newUser,
      token,
      isImpersonating: false,
      originalUser: null
    };

    setAuthState(newAuthState);
    localStorage.setItem('auth', JSON.stringify(newAuthState));
    return true;
  };

  const logout = () => {
    setAuthState({
      user: null,
      token: null,
      isImpersonating: false,
      originalUser: null
    });
    localStorage.removeItem('auth');
  };

  const impersonateCustomer = (customer: User) => {
    if (authState.user?.role === 'admin') {
      const newAuthState = {
        user: customer,
        token: authState.token,
        isImpersonating: true,
        originalUser: authState.user
      };
      setAuthState(newAuthState);
      localStorage.setItem('auth', JSON.stringify(newAuthState));
    }
  };

  const exitImpersonation = () => {
    if (authState.isImpersonating && authState.originalUser) {
      const newAuthState = {
        user: authState.originalUser,
        token: authState.token,
        isImpersonating: false,
        originalUser: null
      };
      setAuthState(newAuthState);
      localStorage.setItem('auth', JSON.stringify(newAuthState));
    }
  };

  return {
    authState,
    login,
    register,
    logout,
    impersonateCustomer,
    exitImpersonation
  };
};

export { AuthContext, mockUsers, mockPasswords };