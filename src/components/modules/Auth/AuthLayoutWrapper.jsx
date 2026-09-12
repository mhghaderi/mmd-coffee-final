import Link from "next/link";
import { FiCoffee } from "react-icons/fi";

export default function AuthLayoutWrapper({ children, title, subtitle }) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-coffee-50 px-4 py-12 dark:bg-[#0d0c0b]">
            <div className="w-full max-w-md overflow-hidden rounded-3xl border border-coffee-200/60 bg-white p-8 shadow-soft dark:border-stone-800 dark:bg-stone-950/80">
                <div className="mb-6 text-center">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coffee-900 text-amber-100 shadow-md dark:bg-coffee-600">
                            <FiCoffee className="text-2xl" />
                        </div>
                        <span className="text-xl font-black text-coffee-900 dark:text-amber-100">
                            MMD Coffee
                        </span>
                    </Link>
                    <h1 className="mt-4 text-lg font-bold text-stone-900 dark:text-white">
                        {title}
                    </h1>
                    {subtitle && <p className="mt-1 text-xs text-stone-400">{subtitle}</p>}
                </div>

                {children}
            </div>
        </main>
    );
}
