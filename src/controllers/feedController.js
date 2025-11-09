import { Post } from "../models/post.js";

const FeedController = {
  async listFeed(req, res) {
    try {
      const userId = req.user.id;
      const { page, limit, sort, order } = req.query;

      const totalPost = await Post.totalPost(userId);

      const posts = await Post.listPost(userId, {
        page: Number(page) || 1,
        limit: Number(limit) || 10,
        sort,
        order,
      });

      res.json({
        success: true,
        total: totalPost.count,
        totalPages: Math.ceil(totalPost.count / limit),
        hasNextPage: page < Math.ceil(totalPost.count / limit),
        data: posts,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  },
};

export { FeedController };
