import { getResendClient } from "./getResendClient.js";


export const sendVerificationEmail = async (email, token) => {
    
    const resend = getResendClient();

    console.log("Sending verification email to:", email);
    console.log("Verification link:", `${process.env.BACKEND_URL}/api/auth/verify-email?token=${token}`);


    const verifyUrl = `${process.env.BACKEND_URL}/api/auth/verify-email?token=${token}`;

    await resend.emails.send({
        from: "Saarthi <onboarding@resend.dev>",
        to: email,
        subject: "Verify your email",
        html: `
            <h2>Email Verification</h2>
            <p>Click the link below to verify your email:</p>
            <a href="${verifyUrl}">Verify Email</a>
            <p>This link expires in 10 minutes.</p>
        `,
    });
};
