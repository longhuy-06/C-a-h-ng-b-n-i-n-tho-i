import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<string | null>;
  register: (name: string, email: string, password?: string) => Promise<string | null>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // We just maintain simple session in localStorage for standard non-secure persistence
    // since we're using a custom users table instead of supabase.auth
    const storedUserId = localStorage.getItem('currentUserId');
    if (storedUserId) {
      supabase.from('users').select('*').eq('id', storedUserId).single()
        .then(({ data }) => {
          if (data) setUser(data as User);
        })
        .finally(() => setIsInitialized(true));
    } else {
      setIsInitialized(true);
    }
  }, []);

  const login = async (email: string, password?: string): Promise<string | null> => {
    try {
      const query = supabase.from('users').select('*').eq('email', email);
      if (password) {
        query.eq('password', password);
      }
      
      const { data, error } = await query.single();
      
      if (data && !error) {
        const userWithoutPassword = { ...data };
        delete userWithoutPassword.password;
        setUser(data as User);
        localStorage.setItem('currentUserId', data.id);
        return null; // success
      } else if (error) {
         return error.message;
      }
    } catch (e: any) {
      console.error(e);
      return e.message || 'Lỗi hệ thống';
    }
    return 'Lỗi đăng nhập';
  };

  const register = async (name: string, email: string, password?: string): Promise<string | null> => {
    try {
      // Check if email exists
      const { data: existingUser, error: existError } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
      if (existError) {
        console.error("existError", existError);
        return `Lỗi kiểm tra email: ${existError.message}`;
      }
      if (existingUser) {
        console.error("user already exists");
        return "Người dùng này đã tồn tại trong database (đã bị trùng email)!";
      }

      const newUser: User = {
        id: `USR-${new Date().getTime()}`,
        name,
        email,
        password,
        phone: '',
        address: ''
      };

      const { error } = await supabase.from('users').insert(newUser);
      
      if (error) {
        console.error("Register insert error", error);
        return `Lỗi tạo tài khoản: ${error.message}`;
      }
      
      setUser(newUser);
      localStorage.setItem('currentUserId', newUser.id);
      return null;
    } catch (e: any) {
      console.error(e);
      return `Lỗi hệ thống: ${e.message}`;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUserId');
  };

  const updateProfile = async (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      
      // Update local state implicitly immediately
      setUser(updatedUser);
      
      // Update in Supabase
      const { error } = await supabase.from('users').update(data).eq('id', user.id);
      if (error) {
         console.error("Failed to update profile", error);
         // Optionally rollback
      }
    }
  };

  if (!isInitialized) return null;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isInitialized }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
