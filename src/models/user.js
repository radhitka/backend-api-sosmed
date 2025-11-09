import bcrypt from "bcrypt";
import { pool } from "../config/database.js";

const User = {
  async create(username, password) {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const result = await pool.query(
      "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING *",
      [username, password_hash]
    );
    return result.rows[0];
  },

  async findByUsername(username) {
    const result = await pool.query("SELECT * FROM users WHERE username = $1", [
      username,
    ]);
    return result.rows[0];
  },

  async findById(id) {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0];
  },

  async comparePassword(password, password_hash) {
    return await bcrypt.compare(password, password_hash);
  },
};

export { User };
