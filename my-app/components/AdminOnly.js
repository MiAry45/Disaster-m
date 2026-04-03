"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminOnly({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    // Not logged in → go to sign in
    if (!session?.user) {
      router.push("/auth/signin");
      return;
    }

    // Logged in but NOT admin → redirect home
    if (session.user.role !== "admin") {
      router.push("/");
      return;
    }
  }, [status, session, router]);

  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center">
        Checking admin access...
      </div>
    );
  }

  return <>{children}</>;
}
