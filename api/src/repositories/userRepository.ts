import { pool } from "@/config/db";
import { User } from "@/models/User";

export const userRepository = {
  create: async (data: User): Promise<User> => {
    const { firebase_uid, username, email } = data;

    const result = await pool.query(
      `INSER INTO users (firebase_uid, username, email)
       VALUES ($1, $2, $3)
       RETURNING **`,
       [firebase_uid, username, email]
    );

    return result.rows[0];
  },

  findByFirebaseUid: async (firebase_uid: string): Promise<User | null> => {
    const result = await pool.query(
      `SELECT * FROM users WHERE firebase_uid = $1`,
      [firebase_uid]
    );
    return result.rows[0] || null;
  }
};