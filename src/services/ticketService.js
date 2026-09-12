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

export const addMessageToTicket = async ({ ticketId, senderId, message }) => {
    await connectToDB();

    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
        throw new Error("تیکت مورد نظر یافت نشد");
    }

    ticket.messages.push({
        sender: senderId,
        message,
    });

    ticket.status = "OPEN";

    await ticket.save();
    return ticket;
};
