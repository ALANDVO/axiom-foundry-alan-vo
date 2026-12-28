import Keycloak from "keycloak-js";

const keycloakOptions = {
  url: "http://localhost:8080",
  realm: "axiom-foundry",
  clientId: "axiom-frontend",
  onLogin: () => console.log("Keycloak login"),
  onLogout: () => console.log("Keycloak logout"),
  checkLoginIframe: false,
};

let kc: Keycloak | null = null;

export async function init(): Promise<boolean> {
  if (!kc) {
    kc = new Keycloak(keycloakOptions);
  }
  return kc.init({
    onLoad: "check-sso",
    checkLoginIframe: false,
  });
}

export async function login(): Promise<void> {
  await init();
  if (kc) await kc.login();
}

export async function logout(): Promise<void> {
  await init();
  if (kc) await kc.logout({ redirectUri: window.location.origin });
}

export async function isLoggedIn(): Promise<boolean> {
  await init();
  return !!(kc?.authenticated);
}

export async function getUsername(): Promise<string> {
  await init();
  // Use (kc as any).subject to bypass strict typing
  const sub: any = kc?.subject;
  return sub?.preferred_username || sub?.email || "";
}

export async function getEmail(): Promise<string | null> {
  await init();
  const sub: any = kc?.subject;
  return sub?.email || null;
}

export async function getRealmRoles(): Promise<string[]> {
  await init();
  const token: any = kc?.tokenParsed;
  return token?.realm_access?.roles || [];
}
