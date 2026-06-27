export type Role =
  | "admin"
  | "teacher"
  | "student"
  | "parent";
  
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}