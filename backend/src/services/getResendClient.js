import { Resend } from "resend";

let resendClient = null;

export function getResendClient() {
    
    if (resendClient) return resendClient;

    const key = process.env.RESEND_API_KEY;

    if (!key) {
        // Throwing here is OK (runtime), but this will happen only when you actually try to send email
        throw new Error("RESEND_API_KEY is missing in environment variables");
    }

    resendClient = new Resend(key);
    return resendClient;
}