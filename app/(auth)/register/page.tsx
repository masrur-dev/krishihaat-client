import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register | KrishiHaat",
  description: "Create your KrishiHaat account.",
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Create your account
        </h2>

        <p className="text-muted-foreground">
          Join KrishiHaat as a buyer or farm operator.
        </p>
      </div>

      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        Registration form coming soon.
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-green-700 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}