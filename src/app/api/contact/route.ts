import { NextResponse } from "next/server";
import { Resend } from "resend";
import * as z from "zod";

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  businessName: z.string().min(2),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate the data
    const validatedData = contactSchema.parse(body);
    const { name, email, businessName, message } = validatedData;

    // Send the email
    // IMPORTANT: 'from' must be 'onboarding@resend.dev' for free accounts
    // IMPORTANT: 'to' must be the email you used to sign up for Resend
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "pvprassanna08@gmail.com", 
      subject: `Inquiry from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #2563eb;">New Business Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Business:</strong> ${businessName}</p>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      // Return the specific error message from Resend as a string
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
    
  } catch (error: any) {
    // If Zod validation fails or other server errors occur
    const errorMessage = error instanceof z.ZodError 
      ? "Invalid form data" 
      : error.message || "Unknown error occurred";
      
    return NextResponse.json(
      { error: errorMessage }, 
      { status: 500 }
    );
  }
}