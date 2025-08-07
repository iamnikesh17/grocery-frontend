import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  _id: string;
  email: string;
  name: string;
  role: string;
}

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  role: string;
  setCredentials: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      role: "",
      isLoggedIn: false,

      setCredentials: (user) =>
        set({
          user,
          isLoggedIn: true,
          role: user.role,
        }),

      logout: () =>
        set({
          user: null,
          isLoggedIn: false,
          role: "",
        }),
    }),
    {
      name: "auth-storage", // localStorage key
    }
  )
);
