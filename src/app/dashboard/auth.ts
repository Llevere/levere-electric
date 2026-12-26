import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "levere-dashboard";
const MIN_LENGTH = 12;

/** Null when it is missing or too short to be safe; nobody can log in then. */
function password() {
  const value = process.env.DASHBOARD_PASSWORD ?? "";
  return value.length >= MIN_LENGTH ? value : null;
}

export const hasPassword = () => password() !== null;

const hash = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

// Made from the password, so changing the password logs every device out.
const cookieValue = (secret: string) =>
  createHmac("sha256", secret).update(COOKIE).digest("hex");

export async function isLoggedIn() {
  const secret = password();
  const cookie = (await cookies()).get(COOKIE)?.value;
  return !!secret && !!cookie && same(cookie, cookieValue(secret));
}

/** Remembers this device when the password is right. */
export async function logInWith(attempt: string) {
  const secret = password();
  if (!secret || !same(attempt, secret)) return false;
  (await cookies()).set(COOKIE, cookieValue(secret), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return true;
}
