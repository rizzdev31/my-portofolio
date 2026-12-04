import { cookies } from "next/headers";

const CMS_ADMIN_USER = process.env.CMS_ADMIN_USER || "admin";
const CMS_ADMIN_PASS = process.env.CMS_ADMIN_PASS;
const AUTH_COOKIE_NAME = "rizz_cms_token";

export interface AuthSession {
  username: string;
  role: "admin";
  issuedAt: number;
}

export function verifyCredentials(user: string, pass: string): boolean {
  if (!CMS_ADMIN_PASS) return false;
  return (
    (user.trim() === CMS_ADMIN_USER || user.trim() === "rifqi") &&
    pass.trim() === CMS_ADMIN_PASS
  );
}

export function createSessionToken(username: string): string {
  const payload = {
    username,
    role: "admin",
    issuedAt: Date.now(),
  };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export function parseSessionToken(token: string): AuthSession | null {
  try {
    const raw = Buffer.from(token, "base64").toString("utf-8");
    const data = JSON.parse(raw);
    if (data && data.role === "admin" && data.username) {
      return data as AuthSession;
    }
  } catch {
    return null;
  }
  return null;
}

export function getCurrentSession(): AuthSession | null {
  const cookieStore = cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return parseSessionToken(token);
}

export { AUTH_COOKIE_NAME };
