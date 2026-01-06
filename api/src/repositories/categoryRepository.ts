import { pool } from "@/config/db";
import { Category } from "@/models/Category";

export const categoryRepository = {
  getAll: async (): Promise<Category[]> => {
    const result = await pool.query("SELECT * FROM categories");
    return result.rows;
  },

  create: async (data: Category): Promise<Category> => {
    const { name } = data;

    const result = await pool.query(
      `INSERT INTO categories (name)
       VALUES ($1)
       RETURNING *`,
      [name]
    );

    return result.rows[0];
  }
};