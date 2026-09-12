import Link from "next/link";
import ProductGallery from "@/components/modules/Product/ProductGallery";
import ProductInfo from "@/components/modules/Product/ProductInfo";
import ProductTabs from "@/components/modules/Product/ProductTabs";

// داده نمونه محصول
const MOCK_PRODUCT = {
    id: "1",
    slug: "ethiopia-yirgacheffe",
    title: "قهوه تک‌خاستگاه اتیوپی یرگاچف",
    subtitle: "Ethiopia Yirgacheffe Specialty Coffee Beans",
    brand: "ممد کافی",
    price: 480000,
    rating: 4.8,
    reviewsCount: 12,
    images: [
        "/images/products/coffee-1.jpg",
        "/images/products/coffee-2.jpg",
        "/images/products/coffee-3.jpg",
    ],
    weights: ["۲۵۰ گرم", "۵۰۰ گرم", "۱ کیلوگرم"],
    grindTypes: ["دان کامل (آسیاب نشده)", "اسپرسو خانگی", "موکاپات", "دمی / فرانسه"],
    details: {
        خاستگاه: "اتیوپی (یرگاچف)",
        گونه: "۱۰۰٪ عربیکا",
        "درجه رست": "مدیوم (Medium)",
        "پروفایل طعمی": "گلی، مرکباتی، ترشی دلپذیر",
        "ارتفاع کشت": "۱۹۰۰ - ۲۲۰۰ متر",
    },
    description:
        "قهوه اتیوپی یرگاچف یکی از ارزشمندترین و محبوب‌ترین قهوه‌های تک‌خاستگاه جهان است. این قهوه با داشتن نت‌های طعمی گلی، لیمو ترش و بدنه سبکش، تجربه‌ای کاملاً متمایز از عصاره‌گیری قهوه تخصصی ارائه می‌دهد.",
};

export default function ProductDetailPage({ params }) {
    // در حالت واقعی داده بر اساس params.slug fetch می‌شود
    const product = MOCK_PRODUCT;

    return (
        <main className="min-h-screen bg-coffee-50 pb-20 pt-8 dark:bg-[#0d0c0b]">
            <div className="container mx-auto px-4 sm:px-8">
                {/* Breadcrumb */}
                <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-stone-500 dark:text-stone-400 sm:text-sm">
                    <Link href="/" className="hover:text-coffee-600 dark:hover:text-coffee-400">
                        صفحه اصلی
                    </Link>
                    <span>/</span>
                    <Link
                        href="/category"
                        className="hover:text-coffee-600 dark:hover:text-coffee-400"
                    >
                        فروشگاه
                    </Link>
                    <span>/</span>
                    <span className="text-coffee-900 dark:text-stone-200">{product.title}</span>
                </nav>

                {/* Main Product Card */}
                <div className="rounded-3xl border border-coffee-200/60 bg-white p-6 shadow-soft dark:border-stone-800 dark:bg-stone-950/60 lg:p-8">
                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                        {/* Gallery Module */}
                        <div className="lg:col-span-5">
                            <ProductGallery images={product.images} title={product.title} />
                        </div>

                        {/* Info Module */}
                        <div className="lg:col-span-7">
                            <ProductInfo product={product} />
                        </div>
                    </div>
                </div>

                {/* Technical Specs & Description Tabs Module */}
                <ProductTabs details={product.details} description={product.description} />
            </div>
        </main>
    );
}
