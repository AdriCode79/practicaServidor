import { pool } from "@/config/db";
import { Listing } from "@/models/Listing";

export const listingRepository = {
  getAll: async (): Promise<Listing[]> => {
    const result = await pool.query("SELECT * FROM listings");
    return result.rows;
  },

  getById: async (id: number): Promise<Listing | null> => {
    const result = await pool.query("SELECT * FROM listings WHERE id = $1", [id]);
    return result.rows[0] || null;
  },

  create: async (data: Listing): Promise<Listing> => {
    const { user_id, category_id, title, description, price, image_url } = data;
  
    const result = await pool.query(
      `INSERT INTO listings (user_id, category_id, title, description, price, image_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
       [user_id, category_id, title, description, price, image_url]
    );

    return result.rows[0];
  },

  update: async (id: number, data: Partial<Listing>): Promise<Listing> => {
    const { title, description, price, category_id, image_url } = data;

    const result = await pool.query(
      `UPDATE listings
        SET title = $1,
          description = $2,
          price = $3,
          category_id = $4,
          image_url = $5,
          updated_at = NOW()
        WHERE id = $6
        RETURNING *`,
      [title, description, price, category_id, image_url, id]
      );
      
      return result.rows[0];
  },
  
  delete: async (id: number): Promise<boolean> => {
    const result = await pool.query("DELETE FROM listings WHERE id = $1", [id]);

    return !!result.rowCount;
  }
  
};