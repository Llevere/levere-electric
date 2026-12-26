"use server";

import { logInWith } from "./auth";

/** Returns true when the password was wrong. */
export async function logIn(_: boolean, form: FormData): Promise<boolean> {
  if (await logInWith(String(form.get("password") ?? "").trim())) return false;
  // Slows down guessing.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return true;
}
