import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        message: {
            type: String,
            required: [true, "متن پیام نمیتواند خاللی باشد"],
            trim: true,
        },
    },
    { timestamps: true },
);

const ticketSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        title: {
            type: String,
            required: [true, "لطفا موضوع تیکت را وارد کنید"],
            trim: true,
        },
        department: {
            type: String,
            enum: ["SUPPORT", "SALES", "TECHNICAL"],
            default: "SUPPORT",
        },
        priority: {
            type: String,
            enum: ["LOW", "MEDIUM", "HIGH"],
            default: "MEDIUM",
        },
        status: {
            type: String,
            enum: ["OPEN", "PENDING", "CLOSED"],
            default: "OPEN",
        },
        messages: [messageSchema],
    },
    {
        timestamps: true,
    },
);

const Ticket = mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);

export default Ticket
