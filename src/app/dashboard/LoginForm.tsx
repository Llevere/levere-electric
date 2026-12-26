"use client";

import { useActionState } from "react";
import { logIn } from "./actions";

export default function LoginForm() {
  const [wrong, action, pending] = useActionState(logIn, false);
  return (
    <form action={action} className="mt-8 max-w-sm">
      <label htmlFor="password" className="block font-medium">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        aria-invalid={wrong}
        aria-describedby={wrong ? "password-error" : undefined}
        className="mt-2 block w-full rounded-lg border border-brand-cream/30 bg-brand-dark-navy px-4 py-3 text-base text-brand-cream"
      />
      {wrong && (
        <p id="password-error" role="alert" className="mt-2 text-brand-gold-3">
          That password isn&apos;t right. Try again.
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary mt-5">
        {pending ? "Checking..." : "See my website numbers"}
      </button>
    </form>
  );
}
