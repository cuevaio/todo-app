import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AuthButtons } from "@/components/auth-buttons";
import { auth } from "@/lib/auth";

export default async function LoginPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    redirect("/");
  }

  return (
    <main className="login-shell">
      <section className="login-card">
        <div className="login-mark" aria-hidden="true">
          ✓
        </div>
        <p className="eyebrow">Daily Todo</p>
        <h1>Un día a la vez.</h1>
        <p className="login-intro">
          Entra a tu diario personal para guardar lo importante de hoy.
        </p>
        <AuthButtons />
        <p className="login-note">Tus tareas son privadas y solo tuyas.</p>
      </section>
    </main>
  );
}
