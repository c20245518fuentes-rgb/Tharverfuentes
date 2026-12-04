import { Resend } from "resend";
import { RESEND_API_KEY, CONTACT_TO_EMAIL } from "astro:env/server";

export const prerender = false;

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character]);
}

export async function POST({ request, redirect }) {
    const formData = await request.formData();

    if (formData.get("website")) {
        return redirect("/thanks", 303);
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
        !name ||
        !emailLooksValid ||
        !message ||
        name.length > 100 ||
        message.length > 2000
    ) {
        return redirect("/error", 303);
    }

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
        return redirect("/error", 303);
    }

    const resend = new Resend(RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const { error } = await resend.emails.send({
        from: "Website Contact <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject: "New website contact message",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `
            <div style="margin:0;padding:32px 16px;background-color:#f5f2ee;font-family:Arial,Helvetica,sans-serif;color:#352b2d;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;border-collapse:separate;border-spacing:0;">
                    <tr>
                        <td style="padding:28px 32px;background-color:#5e2a35;border-radius:16px 16px 0 0;">
                            <p style="margin:0;color:#e9b949;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Tharver / Digital Studio</p>
                            <h1 style="margin:12px 0 0;color:#ffffff;font-size:25px;line-height:1.3;">You have a new message</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:30px 32px;background-color:#ffffff;border:1px solid #e8dfd9;border-top:0;border-radius:0 0 16px 16px;">
                            <p style="margin:0 0 22px;color:#75696a;font-size:14px;line-height:1.6;">Someone sent a message through your website contact form.</p>
                            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
                                <tr>
                                    <td style="padding:0 0 18px;">
                                        <p style="margin:0 0 6px;color:#8c3540;font-size:11px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;">From</p>
                                        <p style="margin:0;color:#352b2d;font-size:16px;font-weight:bold;line-height:1.5;">${safeName}</p>
                                        <p style="margin:2px 0 0;font-size:14px;line-height:1.5;"><a href="mailto:${safeEmail}" style="color:#8c3540;text-decoration:underline;">${safeEmail}</a></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:18px 20px;background-color:#f8f5f1;border-left:4px solid #e9b949;border-radius:4px;">
                                        <p style="margin:0 0 10px;color:#8c3540;font-size:11px;font-weight:bold;letter-spacing:1.4px;text-transform:uppercase;">Message</p>
                                        <p style="margin:0;color:#352b2d;font-size:15px;line-height:1.7;white-space:pre-wrap;">${safeMessage}</p>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:24px 0 0;color:#75696a;font-size:13px;line-height:1.6;">You can reply directly to this email to get back in touch.</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:18px 12px;text-align:center;color:#8d8180;font-size:12px;line-height:1.5;">
                            Sent securely from the contact form at Tharver Fuentes' website.
                        </td>
                    </tr>
                </table>
            </div>
        `,
    });

    if (error) {
        console.error(error);
        return redirect("/error", 303);
    }

    return redirect("/thanks", 303);
}