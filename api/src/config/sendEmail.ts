import brevoClient from "./brevo";

interface SendEmailOptions {
    to: string;
    subject: string;
    htmlContent: string;
    otp?: string;
}

export const sendEmail = async ({
    to,
    subject,
    htmlContent,
}: SendEmailOptions): Promise<void> => {
    try {
        await brevoClient.transactionalEmails.sendTransacEmail({
            sender: {
                name: process.env.EMAIL_FROM_NAME || "EventZentro",
                email: process.env.EMAIL_FROM || "eventzentro@gmail.com",
            },
            to: [
                {
                    email: to,
                },
            ],
            subject,
            htmlContent,
        });

        console.log(`✅ [EMAIL SENT] Successfully dispatched email to ${to}`);
    } catch (error: any) {
        console.error(`❌ [EMAIL ERROR] Failed to send email to ${to}:`, error?.message || error);

        if (error?.body) {
            console.error("Brevo API Response Body:", error.body);
        }

        throw error;
    }
};