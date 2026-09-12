import connectToDB from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const registerUser = async ({ name, email, password }) => {
    await connectToDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("کاربری قبلا با این ایمیل ثبت نام کرده است :( ");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "USER",
    });

    const userWithoutPassword = newUser.toObject();
    delete userWithoutPassword.password;

    return userWithoutPassword;
};

const loginUser = async ({ email, password }) => {
    await connectToDB();

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new Error("ایمیل یا رمز عبور اشتباه است");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error("ایمیل یا رمز عبور اشتباه است");
    }
    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    return userWithoutPassword;
};

export { registerUser, loginUser };

