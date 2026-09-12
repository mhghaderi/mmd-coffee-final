import connectToDB from "@/lib/db";
import Product from "@/models/Product";
import User from "@/models/User";

const getAllProducts = async () => {
    await connectToDB();
    const products = await Product.find({});
    return products;
};

const createProduct = async (productData) => {
    await connectToDB();
    const newProduct = await Product.create(productData);
    return newProduct;
};

const getRecommendedProducts = async (userId = null) => {
    await connectToDB();

    let recommendedProducts = [];

    if (userId) {
        const user = await User.findById(userId);

        if (user && user.favoriteCategories && user.favoriteCategories.length > 0) {
            recommendedProducts = await Product.find({
                category: { $in: user.favoriteCategories },
                isAvailable: true,
            })
                .sort({
                    rating: -1,
                    numReviews: -1,
                })
                .limit(6);
        }
    }
    if (recommendedProducts.length === 0) {
        recommendedProducts = await Product.find({ isAvailable: true })
            .sort({
                rating: -1,
                numReviews: -1,
            })
            .limit(6);
    }
    return recommendedProducts;
};

export { getAllProducts, createProduct, getRecommendedProducts };
