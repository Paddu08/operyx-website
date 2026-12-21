import { z } from "zod";

const line = (max: number) =>
  z.string().trim().max(max, `Use ${max} characters or fewer`).regex(/^[^\r\n<>]*$/, "Remove < and > characters");

export const enquirySchema = z.object({
  kind: z.enum(["project", "partnership", "general"]),
  name: line(120).min(2, "Enter your full name"),
  email: z.string().trim().max(200).email("Enter a valid business email"),
  phone: line(30).optional(),
  company: line(160).optional(),
  country: line(80).optional(),
  category: line(80).optional(),
  budget: line(80).optional(),
  timeline: line(80).optional(),
  message: z.string().trim().min(10, "Add at least 10 characters").max(4000, "Use 4,000 characters or fewer"),
  consent: z.literal("yes", { error: "Agree to the privacy policy to continue" }),
});
