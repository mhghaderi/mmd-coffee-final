import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
    const { _id, title, price, discountPrice, category, images, rating, numReviews, isAvailable } =
        product;

    // محاسبه شرط داشتن تخفیف معتبر
    const hasDiscount = discountPrice > 0 && discountPrice < price;

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden flex flex-col justify-between">
            {/* بخش تصویر محصول */}
            <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
                {images && images.length > 0 ? (
                    <img
                        src={images[0]}
                        alt={title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        بدون تصویر
                    </div>
                )}

                {/* نشان تخفیف در صورت وجود */}
                {hasDiscount && (
                    <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm">
                        تخفیف ویژه
                    </span>
                )}
            </div>

            {/* بخش اطلاعات محصول */}
            <div className="p-4 flex flex-col flex-grow justify-between gap-3">
                <div>
                    {/* دسته‌بندی */}
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                        {category}
                    </span>

                    {/* عنوان محصول */}
                    <h3 className="text-base font-bold text-gray-800 mt-2 line-clamp-1 hover:text-blue-600 transition">
                        <Link href={`/products/${_id}`}>{title}</Link>
                    </h3>
                </div>

                {/* امتیاز و تعداد نظرات (بخش هوشمند) */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-50">
                    <div className="flex items-center gap-1 text-amber-500">
                        <span>★</span>
                        <span className="font-bold text-gray-700">{rating || 0}</span>
                        <span className="text-gray-400">({numReviews || 0} نظر)</span>
                    </div>

                    <span
                        className={
                            isAvailable
                                ? "text-emerald-600 font-medium"
                                : "text-red-500 font-medium"
                        }
                    >
                        {isAvailable ? "موجود در انبار" : "ناموجود"}
                    </span>
                </div>

                {/* بخش قیمت و دکمه مشاهده */}
                <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                        {hasDiscount ? (
                            <>
                                <span className="text-xs text-gray-400 line-through">
                                    {price.toLocaleString()} تومان
                                </span>
                                <span className="text-base font-extrabold text-blue-600">
                                    {discountPrice.toLocaleString()} تومان
                                </span>
                            </>
                        ) : (
                            <span className="text-base font-extrabold text-gray-800">
                                {price.toLocaleString()} تومان
                            </span>
                        )}
                    </div>

                    <Link
                        href={`/products/${_id}`}
                        className="px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-600 hover:text-white transition duration-200"
                    >
                        مشاهده
                    </Link>
                </div>
            </div>
        </div>
    );
}
