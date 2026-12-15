import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please add your name."),
  email: z.string().regex(/.+@.+\..+/, "Please add a valid email."),
  phone: z.string().optional(),
  message: z.string().min(4, "Please write a short message."),
});