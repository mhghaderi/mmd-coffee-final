"use client";
import { useState } from "react";
import Image from "next/image";
import { FiHeart } from "react-icons/fi";

export default function ProductGallery({ images, title }) {
    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-coffee-100 bg-coffee-50/50 dark:border-stone-800 dark:bg-stone-900/50">
                <Image
                    src={images[selectedImage] || "/images/placeholder.jpg"}
                    alt={title}
                    fill
                    priority
                    className="object-cover object-center transition-all duration-300"
                />
                <button
                    aria-label="افزودن به علاقه‌مندی‌ها"
                    className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-stone-700 shadow-md backdrop-blur-md hover:text-red-500 dark:bg-stone-900/80 dark:text-stone-200"
                >
                    <FiHeart className="text-lg" />
                </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                            selectedImage === idx
                                ? "border-coffee-600 scale-95"
                                : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                    >
                        <Image src={img} alt="" fill className="object-cover" />
                    </button>
                ))}
            </div>
        </div>
    );
}
