"use server";

export type ContactFormData = {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export type ActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactForm(data: ContactFormData): Promise<ActionResult> {
  await new Promise((r) => setTimeout(r, 800));
  console.log("Contact form submitted:", data);
  return {
    success: true,
    message: "Your message has been received. We will get back to you within 24 hours.",
  };
}
