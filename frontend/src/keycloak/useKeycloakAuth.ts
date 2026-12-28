import { useEffect, useState } from "react";
import { init, login, logout, getUsername, getEmail, getRealmRoles } from "./keycloakProvider";

export interface UserContext {
  isAuthenticated: boolean;
  username: string;
  email: string | null;
  realmRoles: string[];
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

export function useKeycloakAuth(): UserContext {
  const [user, setUser] = useState<UserContext>({
    isAuthenticated: false,
    username: "",
    email: null,
    realmRoles: [],
    login: async () => { await login(); },
    logout: async () => { await logout(); },
  });

  useEffect(() => {
    init().then(async () => {
      const username = await getUsername();
      const email = await getEmail();
      const realmRoles = await getRealmRoles();

      setUser({
        isAuthenticated: true,
        username,
        email,
        realmRoles,
        login: async () => { await login(); },
        logout: async () => { await logout(); },
      });
    });
  }, []);

  return user;
}
