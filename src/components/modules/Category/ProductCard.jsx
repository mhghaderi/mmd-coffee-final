import Image from "next/image";
import Link from "next/link";
import { FiShoppingBag, FiHeart, FiStar } from "react-icons/fi";

export default function ProductCard({ product }) {
    return (
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-coffee-200/60 bg-white p-4 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift dark:border-stone-800 dark:bg-stone-950/60">
            <div>
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-coffee-50 dark:bg-stone-900">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                    />
                    {product.badge && (
                        <span className="absolute right-3 top-3 rounded-xl bg-coffee-600 px-2.5 py-1 text-[11px] font-bold text-white">
                            {product.badge}
                        </span>
                    )}
                    <button className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-stone-700 shadow backdrop-blur-md hover:text-red-500 dark:bg-stone-900/80 dark:text-stone-200">
                        <FiHeart className="text-base" />
                    </button>
                </div>

                <div className="mt-4">
                    <div className="flex items-center gap-1 text-xs text-amber-500">
                        <FiStar className="fill-amber-500" />
                        <span className="font-bold">{product.rating}</span>
                    </div>
                    <Link href={`/product/${product.slug}`}>
                        <h3 className="mt-1 text-sm font-bold text-stone-800 transition-colors group-hover:text-coffee-600 dark:text-stone-100 dark:group-hover:text-coffee-400">
                            {product.title}
                        </h3>
                    </Link>
                </div>
            </div>

            <div className="mt-5 border-t border-coffee-100 pt-3.5 dark:border-stone-800">
                <div className="flex items-center justify-between">
                    <span className="text-base font-extrabold text-coffee-600 dark:text-coffee-400">
                        {product.price.toLocaleString("fa-IR")}{" "}
                        <span className="text-xs font-normal text-stone-500">تومان</span>
                    </span>
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-coffee-900 text-white shadow dark:bg-coffee-600">
                        <FiShoppingBag className="text-base" />
                    </button>
                </div>
            </div>
        </div>
    );
}
