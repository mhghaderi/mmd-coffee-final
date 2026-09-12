"use client";

import { useState } from "react";
import Link from "next/link";
import CategoryFilterSidebar from "@/components/modules/Category/CategoryFilterSidebar";
import ProductCard from "@/components/modules/Category/ProductCard";

const CATEGORIES = [
    { id: "espresso", label: "دان و پودر اسپرسو" },
    { id: "single-origin", label: "قهوه تک‌خاستگاه (تخصصی)" },
    { id: "drip-filter", label: "قهوه دمی و فیلتری" },
    { id: "capsule", label: "کپسول قهوه" },
];

const PRODUCTS = [
    {
        id: "1",
        slug: "ethiopia-yirgacheffe",
        title: "قهوه تک‌خاستگاه اتیوپی یرگاچف",
        category: "single-origin",
        price: 480000,
        rating: 4.8,
        image: "/images/products/coffee-1.jpg",
        badge: "ویژه",
    },
    {
        id: "2",
        slug: "colombia-supremo",
        title: "قهوه کلمبیا سوپرمو ۱۰۰٪ عربیکا",
        category: "espresso",
        price: 420000,
        rating: 4.6,
        image: "/images/products/coffee-2.jpg",
        badge: null,
    },
    {
        id: "3",
        slug: "brazil-santos",
        title: "قهوه برزیل سنتوس (رست دارک)",
        category: "espresso",
        price: 390000,
        rating: 4.5,
        image: "/images/products/coffee-3.jpg",
        badge: "حراج",
    },
];

export default function CategoryPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredProducts =
        selectedCategory === "all"
            ? PRODUCTS
            : PRODUCTS.filter((item) => item.category === selectedCategory);

    return (
        <main className="min-h-screen bg-coffee-50 pb-20 pt-8 dark:bg-[#0d0c0b]">
            <div className="container mx-auto px-4 sm:px-8">
                {/* Breadcrumb */}
                <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-stone-500 dark:text-stone-400 sm:text-sm">
                    <Link href="/" className="hover:text-coffee-600 dark:hover:text-coffee-400">
                        صفحه اصلی
                    </Link>
                    <span>/</span>
                    <span className="text-coffee-900 dark:text-stone-200">فروشگاه قهوه</span>
                </nav>

                {/* Header Banner */}
                <div className="mb-8 rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60 lg:p-8">
                    <h1 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
                        فروشگاه تخصصی دان و پودر قهوه
                    </h1>
                    <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                        مجموعه‌ای از تازه‌ترین دان‌های رست‌شده از برترین خاستگاه‌های قهوه جهان.
                    </p>
                </div>

                {/* Content Layout */}
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Sidebar Module */}
                    <CategoryFilterSidebar
                        categories={CATEGORIES}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />

                    {/* Product Grid */}
                    <div className="lg:col-span-9">
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
