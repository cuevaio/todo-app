import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="journal-shell">
      <header className="journal-header">
        <div>
          <p className="eyebrow">Mi diario</p>
          <h1>Hoy</h1>
        </div>
        <div className="account">
          {session.user.image ? (
            <Image
              alt=""
              className="avatar"
              height={40}
              src={session.user.image}
              width={40}
            />
          ) : (
            <span className="avatar avatar-fallback" aria-hidden="true">
              {session.user.name.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="account-copy">
            <strong>{session.user.name}</strong>
            <SignOutButton />
          </div>
        </div>
      </header>

      <section className="empty-journal">
        <span aria-hidden="true">✦</span>
        <h2>Tu día está en calma</h2>
        <p>Cuando captures tu primera tarea, aparecerá aquí.</p>
      </section>
    </main>
  );
}
