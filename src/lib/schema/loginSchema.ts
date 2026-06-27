import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),

 password: z
  .string()
  .min(8, "Minimum 8 characters required")
  .regex(/[a-z]/, "At least one lowercase letter")
  .regex(/[A-Z]/, "At least one uppercase letter")
  .regex(/[0-9]/, "At least one number")
  .regex(/[^A-Za-z0-9]/, "At least one special character"),
});