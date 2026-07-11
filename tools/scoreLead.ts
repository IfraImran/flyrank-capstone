import { z } from "zod";

export const scoreLeadSchema = z.object({
  name: z.string(),
  email: z.string().email(),
});

export async function execute(input: z.infer<typeof scoreLeadSchema>) {
  const score = input.email.includes("gmail") ? 90 : 70;

  return {
    score,
    status: score >= 80 ? "High" : "Medium",
    message: "Lead scored successfully",
  };
}
