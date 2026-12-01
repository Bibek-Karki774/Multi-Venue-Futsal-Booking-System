import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().regex(/.+@.+\..+/, "Enter a valid email."),
  password: z.string().min(1, "Enter your password."),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Please add your name."),
  email: z.string().regex(/.+@.+\..+/, "Enter a valid email."),
  phone: z.string().regex(/^9[678]\d{8}$/, "Enter a 10-digit Nepali mobile number."),
  password: z.string().min(8, "Use at least 8 characters."),
  confirmPassword: z.string().min(1, "Please confirm your password."),
});

export const ownerRegisterSchema = z.object({
  name: z.string().min(2, "Please add your name."),
  email: z.string().regex(/.+@.+\..+/, "Enter a valid email."),
  phone: z.string().regex(/^9[678]\d{8}$/, "Enter a 10-digit Nepali mobile number."),
  password: z.string().min(8, "Use at least 8 characters."),
  confirmPassword: z.string().min(1, "Please confirm your password."),
  venueName: z.string().min(2, "Please add your venue name."),
  venueAddress: z.string().min(4, "Please add the venue address."),
  venueCity: z.string().min(2, "Please add the city."),
  venuePhone: z.string().regex(/^\d{9,10}$/, "Enter a valid contact number."),
  venueDescription: z.string().min(10, "Add a short description of your venue."),
  photos: z
    .array(z.instanceof(File))
    .min(1, "Please add at least one photo of your venue.")
    .max(5, "You can add up to 5 photos."),
  document: z.instanceof(File, {
  message: "Please add one proof document.",
}),
    
});
