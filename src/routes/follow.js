import express from "express";
import { FollowController } from "../controllers/followController.js";

const router = express.Router();

router.post("/:userid", FollowController.follow);
router.delete("/:userid", FollowController.unfollow);

export default router;
