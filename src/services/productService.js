import connectToDB from "@/lib/db";
import Product from "@/models/Product";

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

export { getAllProducts, createProduct };
