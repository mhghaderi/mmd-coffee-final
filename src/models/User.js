import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "لطفا نام و نام خانوادگی خود را وارد کنید"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "لطفا ایمیل خود را وارد کنید"],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "لطفا رمز عبور را وارد کنید"],
            select: false,
        },
        role: {
            type: String,
            enum: ["GUEST", "USER", "ADMIN"],
            default: "USER",
        },
        phoneNumber: {
            type: String,
            trim: true,
            default: "",
        },
        favoriteCategories: [{ type: String, trim: true }],
    },
    { timestamps: true },
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
