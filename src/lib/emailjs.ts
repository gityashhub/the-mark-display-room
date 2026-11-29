import emailjs from "@emailjs/browser";

export type ContactEmailPayload = {
  full_name: string;
  email: string;
  phone: string;
  message: string;
};

/**
 * Sends a contact enquiry notification email via EmailJS when configured.
 * Returns true if the email was sent, false if EmailJS env vars are missing.
 */
export async function sendContactEnquiryEmail(payload: ContactEmailPayload): Promise<boolean> {
  const serviceId = import.meta.env["VITE_EMAILJS_SERVICE_ID"];
  const templateId = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"];
  const publicKey = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"];

  if (!serviceId || !templateId || !publicKey) {
    return false;
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      full_name: payload.full_name,
      email: payload.email,
      phone: payload.phone,
      message: payload.message,
    },
    { publicKey },
  );

  return true;
}
