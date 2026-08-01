"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

type Provider = "github" | "google";

export function AuthButtons() {
  const [pendingProvider, setPendingProvider] = useState<Provider | null>(null);
  const [error, setError] = useState("");

  async function signIn(provider: Provider) {
    setPendingProvider(provider);
    setError("");

    const result = await authClient.signIn.social({
      provider,
      callbackURL: "/",
    });

    if (result.error) {
      setError("No pudimos iniciar sesión. Inténtalo de nuevo.");
      setPendingProvider(null);
    }
  }

  return (
    <div className="auth-actions">
      <button
        className="auth-button auth-button-primary"
        disabled={pendingProvider !== null}
        onClick={() => signIn("github")}
        type="button"
      >
        {pendingProvider === "github" ? "Conectando…" : "Continuar con GitHub"}
      </button>
      <button
        className="auth-button"
        disabled={pendingProvider !== null}
        onClick={() => signIn("google")}
        type="button"
      >
        {pendingProvider === "google" ? "Conectando…" : "Continuar con Google"}
      </button>
      {error ? <p className="auth-error">{error}</p> : null}
    </div>
  );
}
