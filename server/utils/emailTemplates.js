export function generateVerificationOtpEmailTemplate(verificationCode) {
    return `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2 style="color: #333;">Email Verification</h2>
            
            <p>Hello,</p>
            
            <p>Thank you for signing up! To complete your registration, please verify your email address using the verification code below:</p>
            
            <p style="font-size: 20px; font-weight: bold; color: #2c3e50;">
                ${verificationCode}
            </p>
            
            <p>This code is valid for a limited time. Please do not share it with anyone.</p>
            
            <p>If you did not request this, you can safely ignore this email.</p>
            
            <br/>
            <p>Best regards,<br/>Your Team</p>
        </div>
    `;
}