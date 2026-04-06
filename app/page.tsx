"use client";

import { useEffect, useState } from "react";

type HelloResponse = {
  message: string;
  timestamp: string;
};

type User = {
  id: string;
  name: string;
};

export default function Home() {
  const [hello, setHello] = useState<HelloResponse | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [helloResponse, usersResponse] = await Promise.all([
          fetch("/api/hello", { cache: "no-store" }),
          fetch("/api/users", { cache: "no-store" }),
        ]);

        if (!helloResponse.ok) {
          throw new Error(`Hello API failed: ${helloResponse.status}`);
        }

        if (!usersResponse.ok) {
          throw new Error(`Users API failed: ${usersResponse.status}`);
        }

        const [helloData, usersData] = await Promise.all([
          helloResponse.json() as Promise<HelloResponse>,
          usersResponse.json() as Promise<User[]>,
        ]);

        if (!cancelled) {
          setHello(helloData);
          setUsers(usersData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fffdf6_0%,#f7efe2_100%)] px-6 py-12 text-stone-900">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <section className="rounded-[2rem] border border-stone-200/80 bg-white/85 p-8 shadow-[0_20px_80px_rgba(120,83,45,0.08)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-700">
            Next + Nest Demo
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-900">
            Frontend is calling your Nest APIs
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            This page requests <code>/api/hello</code> and{" "}
            <code>/api/users</code> through the Next rewrite you just added.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-stone-900">Hello API</h2>
            {loading ? (
              <p className="mt-4 text-stone-500">Loading...</p>
            ) : error ? (
              <p className="mt-4 text-red-600">{error}</p>
            ) : (
              <div className="mt-4 space-y-2 text-sm text-stone-700">
                <p>
                  <span className="font-medium text-stone-900">message:</span>{" "}
                  {hello?.message}
                </p>
                <p>
                  <span className="font-medium text-stone-900">timestamp:</span>{" "}
                  {hello?.timestamp}
                </p>
              </div>
            )}
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-stone-900">Users API</h2>
            {loading ? (
              <p className="mt-4 text-stone-500">Loading...</p>
            ) : error ? (
              <p className="mt-4 text-red-600">{error}</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {users.map((user) => (
                  <li
                    key={user.id}
                    className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-700"
                  >
                    <span className="font-medium text-stone-900">
                      {user.name}
                    </span>{" "}
                    <span className="text-stone-500">#{user.id}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </section>
      </div>
    </main>
  );
}
