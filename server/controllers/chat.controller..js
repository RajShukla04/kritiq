import { prisma } from "../lib/prisma.js";

const getAllChats = async (req, res) => {
  const mail = req.email;
  try {
    const allChats = await prisma.chat.findMany({
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
      where: {
        email: mail,
      },
    });
    return res.status(200).json(allChats);
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
};

export { getAllChats };
