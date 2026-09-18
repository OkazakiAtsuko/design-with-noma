import { createContext, useContext } from 'react';
import type { Session } from '@supabase/supabase-js';

export type UserRole = 'admin' | 'user';

export interface AuthContextValue {
  session: Session | null;
  role: UserRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthはAuthProviderの内側で使用してください');
  }
  return ctx;
}
