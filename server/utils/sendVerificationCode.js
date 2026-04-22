import { generateVerificationOtpEmailTemplate } from "./emailTemplates.js";
import { sendEmail } from "./sendEmail.js";

export async function sendVerificationCode(verificationCode, email) {
    const message = generateVerificationOtpEmailTemplate(verificationCode);

    await sendEmail(
        email,
        "Verification Code (Library Management System)",
        message
    );
}