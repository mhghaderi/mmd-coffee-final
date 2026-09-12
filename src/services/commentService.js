import connectToDB from "@/lib/db";
import Comment from "@/models/Comment";
import Product from "@/models/Product";
import User from "@/models/User";

export const createComment = async ({ userId, productId, title, text, rating, isRecommended }) => {
    await connectToDB();

    const comment = await Comment.create({
        user: userId,
        product: productId,
        title,
        text,
        rating,
        isRecommended,
    });

    const product = await Product.findById(productId);

    if (product && rating >= 4) {
        await User.findByIdAndUpdate(userId, {
            $addToSet: { favoriteCategories: product.category },
        });
    }

    const productComments = await Comment.find({ product: productId, status: "APPROVED" });

    const numReviews = productComments.length;
    const totalRating = productComments.reduce((acc, item) => item.rating + acc, 0);
    const averageRating = numReviews > 0 ? (totalRating / numReviews).toFixed(1) : 0;

    await Product.findByIdAndUpdate(productId, {
        rating: Number(averageRating),
        numReviews: numReviews,
    });

    return Comment;
};

export const getProductComments = async (productId) => {
    await connectToDB();

    const comments = await Comment.find({ product: productId, status: "APPROVED" })
        .populate("user", "name")
        .sort({ createdAt: -1 });

    return comments;
};
