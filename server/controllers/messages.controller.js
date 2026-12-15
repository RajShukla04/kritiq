import { prisma } from "../lib/prisma.js";

const messages = async (req, res) => {
  const chatId = req.body.chatId;
  try {
    const allmessages = await prisma.message.findMany({
      select: { id: true, content: true, createdAt: true },
      where: {
        chat: chatId,
      },
    });
    return res.status(200).json(allmessages);
  } catch (err) {
    return res.status(401).json({ error: err.messages });
  }
};

export { messages };
