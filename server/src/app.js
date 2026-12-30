import express from "express";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";

//express config
const app = express();

//middlewares
app.use(morgan("dev"));
app.use(express.json());
// app.use(
//   express.urlencoded9({
//     extends: true,
//   }),
// );

//routes
app.use("/api", authRoutes);

export default app;
