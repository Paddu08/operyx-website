import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone is required").max(30),
  company: z.string().min(1, "Company is required").max(160),
  industry: z.string().min(1, "Industry is required").max(80),
  message: z.string().min(10, "Please share a bit more detail").max(4000),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;

export const demoSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  company: z.string().min(1).max(160),
  industry: z.string().min(1).max(80),
  meetingType: z.enum(["Online", "Onsite"]),
  date: z.string().min(8),
  time: z.string().min(4),
  timezone: z.string().min(2).max(80),
  requirements: z.string().max(4000).optional().default(""),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export type DemoInput = z.infer<typeof demoSchema>;
