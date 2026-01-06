export interface User {
  id?: number;
  firebase_uid: string;
  username: string;
  email: string;
  created_at?: Date;
}