import Link from "next/link";
import { Sprout } from "lucide-react";

export default function AuthBrand() {
  return (
    <aside className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-green-950 p-12 text-white lg:flex">
      <Link
        href="/"
        className="flex w-fit items-center gap-3"
      >
        <div className="rounded-xl bg-white/10 p-3">
          <Sprout className="size-7" />
        </div>

        <span className="text-2xl font-bold tracking-tight">
          KrishiHaat
        </span>
      </Link>

      <div className="relative z-10 max-w-lg space-y-6">
        <span className="text-sm font-medium uppercase tracking-widest text-green-300">
          From farm to home
        </span>

        <h1 className="text-5xl font-bold leading-tight">
          Fresh harvest.
          <br />
          Direct from the farm.
        </h1>

        <p className="text-lg leading-relaxed text-green-100">
          Connect with local farmers, pre-order fresh
          harvests, and support sustainable agriculture.
        </p>
      </div>

      <p className="relative z-10 text-sm text-green-200">
        KrishiHaat — Growing together.
      </p>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 size-96 rounded-full bg-green-700/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 size-64 rounded-full bg-green-800/40"
      />
    </aside>
  );
}