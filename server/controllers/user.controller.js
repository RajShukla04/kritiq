import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const generateAccessToken = (id) => {
  const accessToken = jwt.sign(
    {
      userId: id,
    },
    process.env.ACCESS_TOKEN,
    { expiresIn: "1d" },
  );
  return accessToken;
};
const generateRefreshToken = (id) => {
  const refreshToken = jwt.sign(
    {
      userId: id,
    },
    process.env.REFRESH_TOKEN,
    { expiresIn: "30d" },
  );
  return refreshToken;
};
const getAllUsers = async (req, res) => {
  const users = await prisma.user.findMany();
  res.status(200).json(users);
};

const signUp = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    console.log(name, email, password);
    if (!name) {
      return res.status(401).json({ message: "please Enter Your Name" });
    }
    if (!email) {
      return res.status(401).json({ message: "please Enter Your Email" });
    }
    if (!password) {
      return res.status(401).json({ message: "please Enter Your Password" });
    }
    const isUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (isUser) {
      return res.status(401).json({ message: "user already exists" });
    }
    password = await bcrypt.hash(password, 10);
    const usr = await prisma.user.create({
      data: { name, email, password },
      select: { id: true, name: true, email: true },
    });
    return res.status(200).json({ message: "user created", usr });
  } catch (err) {
    console.error("error while inerting user in database: ", err);
  }
};

const Login = async (req, res) => {
  try {
    const { password } = req.body;
    const email = req.body.email?.trim().toLowerCase();
    console.log(email, "and", password);
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email and password are required" });
    }
    const user = await prisma.user.findUnique({ where: { email } });
    const matched = user && (await bcrypt.compare(password, user.password));
    if (!matched) {
      return res.status(401).json({ message: "invalid email or password" });
    }
    const accestoken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);
    const accessTokenoptions = {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 1 * 24 * 60 * 60 * 1000,
    };
    const refreshTokenOptions = {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    };
    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: { refreshToken },
    });
    return res
      .cookie("accessToken", accestoken, accessTokenoptions)
      .cookie("refreshToken", refreshToken, refreshTokenOptions)
      .status(200)
      .json({ message: `user logged in` });
  } catch (err) {
    console.error("Wrong Crenditals");
  }
};

const LogOut = async (req, res) => {
  const options = {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  };
  res.clearCookie("accessToken", options);
  res.clearCookie("refreshToken", options);
  return res.status(200).json({ message: "User Logged Out!" });
};

export { getAllUsers, signUp, Login, LogOut };
