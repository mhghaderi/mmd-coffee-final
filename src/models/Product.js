import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "عنوان محصول الزامی است"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "توضیحات محصول الزامی است"],
            trim: true,
        },

        price: {
            type: Number,
            required: [true, "قیمت محصول الزامی است"],
            min: [0, "قیمت نمیتواند منقی باشد"],
        },
        discountPrice: {
            type: Number,
            default: 0,
        },
        stock: {
            type: Number,
            required: [true, "موجودی انبار الزامی است"],
            min: [0, "موجودی نمی‌تواند منفی باشد"],
            default: 0,
        },
        category: {
            type: String,
            required: [true, "دسته‌بندی محصول الزامی است"],
            trim: true,
        },
        images: [
            {
                type: String,
                required: true,
            },
        ],
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    },
);

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
