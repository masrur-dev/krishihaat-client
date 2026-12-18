import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login | KrishiHaat",
  description: "Sign in to your KrishiHaat account.",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Welcome back
        </h2>

        <p className="text-muted-foreground">
          Sign in to your KrishiHaat account.
        </p>
      </div>

      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        Login form coming soon.
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-green-700 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}