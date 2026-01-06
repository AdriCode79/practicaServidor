export interface Listing {
  id?: number;
  user_id: number;
  category_id: number;
  title: string;
  description: string;
  price: number;
  image_url?: string;
  created_at?: Date;
  updated_at?: Date;
}