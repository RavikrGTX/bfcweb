import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.email("Enter a valid email"),
  phone: z.string().min(8, "Enter a phone number").optional().or(z.literal("")),
  message: z.string().min(10, "Tell us a little more"),
});

export const joinFormSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.email("Enter a valid email"),
  phone: z.string().min(8, "Enter a phone number"),
  interest: z.string().min(2, "What are you looking for?"),
  message: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type JoinFormValues = z.infer<typeof joinFormSchema>;
