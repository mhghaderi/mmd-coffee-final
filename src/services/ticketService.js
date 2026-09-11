import connectToDB from "@/lib/db";
import Ticket from "@/models/Ticket";

export const createTicket = async ({ userId, title, department, priority, message }) => {
    await connectToDB();
    const newTicket = await Ticket.create({
        user: userId,
        title,
        department,
        priority,
        message: [{ sender: userId, message }],
    });

    return newTicket;
};

export const getUserTickets = async (userId) => {
    await connectToDB();
    const tickets = await Ticket.find({ user: userId }).sort({ createdAt: -1 });
    return tickets;
};

export const getAllTickets = async () => {
    await connectToDB();
    const tickets = await Ticket.find({}).populate("user", "name email").sort({ createdAt: -1 });
    return tickets;
};
