import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-6 py-24 text-center text-slate-900 dark:bg-slate-950 dark:text-white">
      <div>
        <Compass className="mx-auto text-cyan-600 dark:text-cyan-400" size={56} />

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          404
        </p>

        <h1 className="mt-2 text-4xl font-black md:text-5xl">
          Page not found
        </h1>

        <p className="mx-auto mt-4 max-w-md text-slate-600 dark:text-slate-400">
          This page is not on the roadmap. Head back home or continue learning.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:scale-105"
          >
            Back to Home
          </Link>

          <Link
            to="/roadmap"
            className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900"
          >
            Open Roadmap
          </Link>
        </div>
      </div>
    </div>
  );
}
