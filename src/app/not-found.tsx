import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="text-8xl font-extrabold text-primary/20 select-none mb-4">404</div>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8 text-lg">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-colors shadow-md"
        >
          <Home className="h-4 w-4" /> Go Home
        </Link>
        <Link
          href="/about-us"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> About Us
        </Link>
      </div>
    </div>
  );
}
