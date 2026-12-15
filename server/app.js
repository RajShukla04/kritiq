import express from "express";
import { prisma } from "./lib/prisma.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
import allUserRouter from "./routes/user.route.js";
import router from "./routes/ai.route.js";
app.use("/api/users", allUserRouter);
const server = app.listen(4001, () =>
  console.log("server  is running on port 4001"),
);

app.use("/api", router);
// import rootData from "./routes/home.route.js";
// app.use("/root", rootData);
server.on("error", (err) => {
  console.error(err);
  process.exit(1);
});
