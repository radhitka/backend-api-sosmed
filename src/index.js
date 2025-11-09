import "dotenv/config";
import express from "express";
import { authMiddleware } from "./middleware/authMiddleware.js";
import { authRoutes, followRoutes, postRoutes } from "./routes/index.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/posts", authMiddleware, postRoutes);
app.use("/api/follow", authMiddleware, followRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
