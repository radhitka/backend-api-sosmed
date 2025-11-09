import { Post } from "../models/post.js";

const PostController = {
  async create(req, res) {
    const { content } = req.body;
    const user = req.user;

    const post = await Post.create(user.id, content);

    res.status(201).json({
      id: post.id,
      userid: user.id,
      content: content,
      createdat: post.created_at,
    });
  },
};

export { PostController };
