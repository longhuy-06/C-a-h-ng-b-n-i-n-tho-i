import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || 'https://evuyxgsmixzgylsjtfig.supabase.co';
const supabaseUrl = rawUrl.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2dXl4Z3NtaXh6Z3lsc2p0ZmlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzODAxNDAsImV4cCI6MjA5NDk1NjE0MH0.Mi3s4T7x7l-IntD5F7Mee7zVvoNCkXAmofoYh7py8UY').trim();

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Vào phần Settings bên trái hoặc góc trên của web và thêm VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY để kết nối cơ sở dữ liệu!');
} else {
  console.log('Supabase URL & Key found!', supabaseUrl);
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

