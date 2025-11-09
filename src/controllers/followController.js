import { Follow } from "../models/follow.js";
import { User } from "../models/user.js";

const FollowController = {
  async follow(req, res) {
    const userId = req.params.userid;
    const followerId = req.user.id;

    const checkUser = await User.findById(userId);
    if (!checkUser) {
      return res.status(404).json({ message: `User Not Found` });
    }

    await Follow.create(followerId, userId);

    res.status(200).json({
      message: `You are now following user : ${userId}`,
    });
  },

  async unfollow(req, res) {
    const userId = req.params.userid;
    const followerId = req.user.id;

    await Follow.delete(followerId, userId);

    res.status(200).json({
      message: `You unfollowed user : ${userId}`,
    });
  },
};

export { FollowController };
