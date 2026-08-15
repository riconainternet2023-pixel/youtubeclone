'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'ADMIN' | 'USER';
export type UserTier = 'FREE' | 'PREMIUM' | 'VIP';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tier: UserTier;
  avatarUrl?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  setUserTier: (tier: UserTier) => void;
  setUserRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isVIP: boolean;
  isPremium: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Default to VIP Admin for seamless development and showcase, with ability to switch instantly in UI
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check saved auth state or default to guest/admin
    const savedUser = localStorage.getItem('cineflow_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser({
          id: 'usr-admin-1',
          name: 'Diretor Supremo CineFlow',
          email: 'admin@cineflow.com',
          role: 'ADMIN',
          tier: 'VIP',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
        });
      }
    } else {
      setUser({
        id: 'usr-admin-1',
        name: 'Diretor Supremo CineFlow',
        email: 'admin@cineflow.com',
        role: 'ADMIN',
        tier: 'VIP',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      });
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string): Promise<boolean> => {
    let newUser: AuthUser;
    if (email.includes('admin')) {
      newUser = {
        id: 'usr-admin-1',
        name: 'Diretor Supremo CineFlow',
        email: 'admin@cineflow.com',
        role: 'ADMIN',
        tier: 'VIP',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      };
    } else if (email.includes('vip')) {
      newUser = {
        id: 'usr-vip-1',
        name: 'Lucas Brandão (VIP)',
        email: 'vip@cineflow.com',
        role: 'USER',
        tier: 'VIP',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      };
    } else if (email.includes('premium')) {
      newUser = {
        id: 'usr-prem-1',
        name: 'Mariana Duarte (Premium)',
        email: 'premium@cineflow.com',
        role: 'USER',
        tier: 'PREMIUM',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
      };
    } else {
      newUser = {
        id: 'usr-free-1',
        name: 'Gabriel Costa (Visitante)',
        email: email || 'user@cineflow.com',
        role: 'USER',
        tier: 'FREE',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
      };
    }

    setUser(newUser);
    localStorage.setItem('cineflow_user', JSON.stringify(newUser));
    document.cookie = `cineflow_token=mock_jwt_token; path=/; max-age=604800`;
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cineflow_user');
    document.cookie = 'cineflow_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  };

  const setUserTier = (tier: UserTier) => {
    if (!user) return;
    const updated = { ...user, tier };
    setUser(updated);
    localStorage.setItem('cineflow_user', JSON.stringify(updated));
  };

  const setUserRole = (role: UserRole) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('cineflow_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        setUserTier,
        setUserRole,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'ADMIN',
        isVIP: user?.tier === 'VIP',
        isPremium: user?.tier === 'PREMIUM' || user?.tier === 'VIP',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
