"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setPending(true);
    setError("");
    const result = await authClient.signOut();

    if (result.error) {
      setError("No pudimos cerrar la sesión.");
      setPending(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      <button
        className="sign-out-button"
        disabled={pending}
        onClick={signOut}
        type="button"
      >
        {pending ? "Cerrando…" : "Cerrar sesión"}
      </button>
      {error ? <span className="sign-out-error">{error}</span> : null}
    </>
  );
}
