import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(3, "Name is required"),

  email: z
    .string()
    .email("Invalid email"),

  phone: z
    .string()
    .min(10, "Phone number required"),
});