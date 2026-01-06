import { pool } from '@/config/db';
import { Favorite } from '@/models/Favorite';

export const favoriteRepository = {
  add: async (userId: number, listingId: number): Promise<Favorite> => {
    const result = await pool.query(
      `INSERT INTO favorites (user_id, listing_id)
      VALUES ($1, $2)
      RETURNING *`,
      [userId, listingId]
    );

    return result.rows[0];
  },

  remove: async (userId: number, listingId: number): Promise<boolean> => {
    const result = await pool.query(
      `DELETE FROM favorites
      WHERE user_id = $1 AND listening_id = $2`,
      [userId, listingId]
    );

    return !!result.rowCount;
  },

  getByUser: async (userId: number) => {
    const result = await pool.query(
      `SELECT l.*
       FROM favorites f
       JOIN listings l ON l.id = f.listing_id
       WHERE f.user_id = $1
       ORDER BY f.created_at DESC`,
      [userId]
    );

    return result.rows;
  }
}