"use client";
import { FiSliders } from "react-icons/fi";

export default function CategoryFilterSidebar({ categories, selectedCategory, onSelectCategory }) {
    return (
        <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60">
                <div className="border-b border-coffee-100 pb-4 dark:border-stone-800">
                    <h3 className="flex items-center gap-2 font-bold text-stone-900 dark:text-white">
                        <FiSliders className="text-coffee-600" />
                        فیلترها
                    </h3>
                </div>

                <div>
                    <h4 className="mb-3 text-xs font-bold text-stone-800 dark:text-stone-200">
                        دسته‌بندی
                    </h4>
                    <div className="space-y-2">
                        <button
                            onClick={() => onSelectCategory("all")}
                            className={`block w-full rounded-xl px-3 py-2 text-right text-xs font-medium transition-colors ${
                                selectedCategory === "all"
                                    ? "bg-coffee-600 font-bold text-white"
                                    : "text-stone-600 hover:bg-coffee-50 dark:text-stone-400 dark:hover:bg-stone-900"
                            }`}
                        >
                            همه دسته‌ها
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => onSelectCategory(cat.id)}
                                className={`block w-full rounded-xl px-3 py-2 text-right text-xs font-medium transition-colors ${
                                    selectedCategory === cat.id
                                        ? "bg-coffee-600 font-bold text-white"
                                        : "text-stone-600 hover:bg-coffee-50 dark:text-stone-400 dark:hover:bg-stone-900"
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
}
