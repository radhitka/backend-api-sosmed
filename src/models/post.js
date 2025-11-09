import { pool } from "../config/database.js";

const Post = {
  async create(userid, content) {
    const result = await pool.query(
      "INSERT INTO Posts (user_id, content) VALUES ($1, $2) RETURNING *",
      [userid, content]
    );
    return result.rows[0];
  },

  async totalPost(userid) {
    const result = await pool.query(
      `SELECT COUNT(*) AS count
        FROM posts p
        WHERE p.user_id IN (
          SELECT followed_id FROM follows WHERE follower_id = $1
        )`,
      [userid]
    );
    return result.rows[0];
  },

  async listPost(
    userId,
    { page = 1, limit = 10, sort = "created_at", order = "DESC" }
  ) {
    const validSortFields = ["created_at"];
    const validOrder = ["ASC", "DESC"];

    if (!validSortFields.includes(sort)) sort = "created_at";
    if (!validOrder.includes(order.toUpperCase())) order = "DESC";

    const offset = (page - 1) * limit;

    const query = `
      SELECT p.*, u.username
      FROM posts p
      JOIN users u ON u.id = p.user_id
      WHERE p.user_id IN (
        SELECT followed_id FROM follows WHERE follower_id = $1
      )
      ORDER BY ${sort} ${order}
      LIMIT $2 OFFSET $3
    `;

    const result = await pool.query(query, [userId, limit, offset]);
    return result.rows;
  },
};

export { Post };
