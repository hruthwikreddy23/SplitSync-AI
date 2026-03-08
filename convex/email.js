import { v } from "convex/values";
import { action } from "./_generated/server";
import { Resend } from "resend";

export const sendEmail = action({
  args: {
    to: v.string(),
    subject: v.string(),
    html: v.string(),
    text: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      return {
        success: false,
        error: "RESEND_API_KEY is missing in Convex environment variables",
      };
    }

    const resend = new Resend(resendApiKey);

    // Resend test rule: send only to your Resend signup email
    const testEmail = process.env.TEST_EMAIL || "splitsync8@gmail.com";

    try {
      const result = await resend.emails.send({
        from: "Splitsync <onboarding@resend.dev>",
        to: testEmail,
        subject: args.subject,
        html: args.html,
        text: args.text,
      });

      return { success: true, id: result.id };
    } catch (error) {
      console.error("Failed to send email:", error);
      return { success: false, error: error?.message || String(error) };
    }
  },
});