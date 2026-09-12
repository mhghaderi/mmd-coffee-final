import ProductCard from "@/components/modules/ProductCard/ProductCard";
import { getAllProducts, getRecommendedProducts } from "@/services/productService";

// استفاده از قابلیت Server Components در Next.js برای دریافت مستقیم داده‌ها در سمت سرور
export default async function HomePage() {
    // دریافت محصولات عمومی و پیشنهادات هوشمند از لایه سرویس
    const allProducts = await getAllProducts();
    const recommendedProducts = await getRecommendedProducts();

    return (
        <div className="space-y-12">
            {/* هدر و بنر معرفی فروشگاه */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 md:p-12 shadow-lg">
                <div className="max-w-2xl space-y-4">
                    <h1 className="text-3xl md:text-4xl font-black leading-tight">
                        طعم واقعی قهوه و کالاهای دیجیتال را تجربه کنید
                    </h1>
                    <p className="text-blue-100 text-sm md:text-base leading-relaxed">
                        سیستم هوشمند پیشنهاددهنده بر اساس علاقه‌مندی شما، بهترین و پرطرفدارترین
                        محصولات را انتخاب می‌کند.
                    </p>
                </div>
            </section>

            {/* بخش ۱: پیشنهادات هوشمند و پرطرفدارها */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            پیشنهادات هوشمند برای شما
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                            محصولات پرطرفدار و بر اساس تحلیل الگوریتم هوشمند
                        </p>
                    </div>
                </div>

                {recommendedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {recommendedProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-sm bg-white p-6 rounded-xl text-center">
                        هنوز محصولی برای پیشنهاد ثبت نشده است.
                    </p>
                )}
            </section>

            {/* بخش ۲: همه محصولات */}
            <section className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800">همه محصولات</h2>

                {allProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {allProducts.map((product) => (
                            <ProductCard
                                key={product._id.toString()}
                                product={JSON.parse(JSON.stringify(product))}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 text-sm bg-white p-6 rounded-xl text-center">
                        محصولی یافت نشد.
                    </p>
                )}
            </section>
        </div>
    );
}
