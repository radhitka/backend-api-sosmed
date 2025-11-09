import { pool } from "../config/database.js";

const Follow = {
  async create(userid, followedid) {
    const result = await pool.query(
      "INSERT INTO follows (follower_id, followed_id) VALUES ($1, $2) RETURNING *",
      [userid, followedid]
    );
    return result.rows[0];
  },

  async delete(userid, followedid) {
    const result = await pool.query(
      "DELETE FROM follows WHERE follower_id = $1 AND followed_id = $2 RETURNING *",
      [userid, followedid]
    );
    return result.rows[0];
  },
};

export { Follow };
