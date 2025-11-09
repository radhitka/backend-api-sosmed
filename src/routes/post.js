import express from "express";
import { PostController } from "../controllers/postController.js";
import { body } from "express-validator";
import { validate } from "../middleware/validateMiddleware.js";
import { FeedController } from "../controllers/feedController.js";

const router = express.Router();

router.get("/", FeedController.listFeed);

router.post(
  "/",
  [
    body("content")
      .notEmpty()
      .withMessage("Konten tidak boleh kosong")
      .isLength({ max: 200 })
      .withMessage("Konten maksimal 200 karakter"),
  ],
  validate,
  PostController.create
);

export default router;
