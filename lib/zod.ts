import { z } from "zod";

export const userSchema = z.object({
  email: z
    .string()
    .min(8, "Email must have at least 8 characters")
    .max(100, "Email must be less than 100 characters")
    .email("Invalid email format"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password must be less than 100 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});

