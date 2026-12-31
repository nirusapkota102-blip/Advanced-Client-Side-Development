import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

// Demo account only. This is not real security.
const DEMO_USER = { username: 'admin', password: 'fitness123' };

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,

      login: (username, password) => {
        const isValid = username === DEMO_USER.username && password === DEMO_USER.password;
        if (isValid) set({ token: crypto.randomUUID() });
        return isValid;
      },

      logout: () => set({ token: null }),
    }),
    { name: 'auth', storage: createJSONStorage(() => sessionStorage) },
  ),
);
