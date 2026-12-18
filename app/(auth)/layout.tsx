import type { ReactNode } from "react";
import Link from "next/link";
import { Sprout } from "lucide-react";

import AuthBrand from "@/components/auth/auth-brand";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      <AuthBrand />

      <section className="flex min-h-screen flex-col px-6 py-8 sm:px-12">
        <Link
          href="/"
          className="flex w-fit items-center gap-2 lg:hidden"
        >
          <Sprout className="size-7 text-green-700" />

          <span className="text-2xl font-bold">
            KrishiHaat
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>

        <footer className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} KrishiHaat.
          All rights reserved.
        </footer>
      </section>
    </main>
  );
}