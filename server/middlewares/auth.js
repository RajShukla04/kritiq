import jwt from "jsonwebtoken";

const verifyAuth = async (req, res, next) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Please Login again!" });
  try {
    const usr = await jwt.verify(token, process.env.ACCESS_TOKEN);
    req.id = usr.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid or expired token" });
  }
};

export { verifyAuth };
