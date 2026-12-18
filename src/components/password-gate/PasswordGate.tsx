"use client";

import { useState, type FormEvent } from "react";
import { Compass } from "@/app/celestial-art";
import s from "./password-gate.module.css";

type PasswordGateProps = {
  configured: boolean;
  nextPath: string;
};

export function PasswordGate({ configured, nextPath }: PasswordGateProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    configured
      ? null
      : "Private access is not configured on the server yet.",
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!configured || submitting) return;

    if (password.length === 0) {
      setError("Please enter the password.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, next: nextPath }),
        cache: "no-store",
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(
          data?.error ?? "That password does not unlock this storybook.",
        );
        setSubmitting(false);
        return;
      }

      const destination =
        typeof data.redirectTo === "string" && data.redirectTo.startsWith("/")
          ? data.redirectTo
          : "/";
      window.location.assign(destination);
    } catch {
      setError("Could not reach the server. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className={s.page}>
      <div className={s.backdrop} aria-hidden="true" />
      <div className={s.glow} aria-hidden="true" />
      <div className={s.stars} aria-hidden="true">
        <span className={s.star1} />
        <span className={s.star2} />
        <span className={s.star3} />
        <span className={s.star4} />
        <span className={s.star5} />
        <span className={s.star6} />
      </div>

      <section className={s.card} aria-labelledby="unlock-title">
        <div className={s.emblem} aria-hidden="true">
          <Compass />
        </div>

        <p className={s.eyebrow}>Private Fairytale</p>
        <h1 id="unlock-title" className={s.title}>
          Enter the Secret Key
        </h1>
        <i className={s.rule} aria-hidden="true" />
        <p className={s.subtitle}>
          This storybook is kept private. Enter the password to open its pages.
        </p>

        <form className={s.form} onSubmit={handleSubmit} noValidate>
          <label className={s.srOnly} htmlFor="site-access-password">
            Password
          </label>
          <div className={s.inputWrap}>
            <input
              id="site-access-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (error && configured) setError(null);
              }}
              placeholder="Enter password"
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              disabled={!configured || submitting}
              className={s.input}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "unlock-error" : undefined}
            />
            <button
              type="button"
              className={s.toggle}
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={!configured || submitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <svg
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l14 14" />
                  <path d="M8.5 8.6a2.3 2.3 0 0 0 2.9 2.9" />
                  <path d="M5.6 5.8C3.8 7 2.5 8.7 2 10c1.4 3.4 4.5 5.4 8 5.4 1.5 0 2.9-.4 4.1-1" />
                  <path d="M8.6 4.7c.5-.1 1-.1 1.4-.1 3.5 0 6.6 2 8 5.4-.5 1.1-1.2 2.2-2.1 3" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10c1.4-3.4 4.5-5.4 8-5.4s6.6 2 8 5.4c-1.4 3.4-4.5 5.4-8 5.4S3.4 13.4 2 10Z" />
                  <circle cx="10" cy="10" r="2.4" />
                </svg>
              )}
            </button>
          </div>

          <div className={s.feedbackSlot} aria-live="polite">
            {error && (
              <p id="unlock-error" role="alert" className={s.error}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className={s.submit}
            disabled={!configured || submitting}
          >
            {submitting ? "Opening..." : "Enter"}
          </button>
        </form>
      </section>
    </main>
  );
}
