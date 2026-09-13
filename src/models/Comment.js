import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        title: {
            type: String,
            required: [true, "عنوان نظر الزامی است"],
            trim: true,
        },
        text: {
            type: String,
            required: [true, "متن نظر الزامی است"],
            trim: true,
        },
        rating: {
            type: Number,
            required: [true, "امتیاز الزامی است"],
            min: 1,
            max: 5,
        },
        isRecommended: { type: Boolean, default: true },
        status: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "APPROVED",
        },
    },
    { timestamps: true },
);

const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema);

export default Comment;
