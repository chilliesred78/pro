
"use server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_PORT === "465",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function createReservation(prevState, formData) {
  try {
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const date = formData.get("date")?.toString().trim();
    const guests = formData.get("guests")?.toString().trim();
    const specialRequests = formData.get("specialRequests")?.toString().trim();

    if (!name || !email || !phone || !date || !guests || !specialRequests) {
      return { success: false, message: "Please fill in all required fields." };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, message: "Please enter a valid email address." };
    }

    const formattedDate = new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // 2. Dispatch Email Notification
    await transporter.sendMail({
      from: `"Red Chillies System" <${process.env.EMAIL_USER}>`,
      replyTo: `"${name}" <${email}>`,
      to: process.env.EMAIL_USER,
      subject: `🌶️ New Table Request: ${name} (${guests} Guests)`,
      html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #0A0A0A; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0A0A0A; padding: 40px 10px;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #111111; border: 1px solid rgba(212, 175, 55, 0.2); border-radius: 12px; overflow: hidden;">
                  <tr>
                    <td style="height: 3px; background-color: #D4AF37;"></td>
                  </tr>
                  <tr>
                    <td style="padding: 36px 32px 20px 32px; text-align: center;">
                      <span style="color: #D4AF37; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px;">
                        Red Chillies Dining
                      </span>
                      <h1 style="color: #FFFFFF; font-size: 26px; font-weight: 400; font-family: Georgia, serif; margin: 12px 0 4px 0;">
                        New Reservation Request
                      </h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 0 32px;">
                      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #171717; border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 8px; padding: 20px;">
                        <tr>
                          <td style="padding-bottom: 12px;" width="50%">
                            <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 2px;">Guest Name</span>
                            <span style="color: #FFFFFF; font-size: 15px; font-weight: 600;">${name}</span>
                          </td>
                          <td style="padding-bottom: 12px;" width="50%">
                            <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 2px;">Party Size</span>
                            <span style="color: #D4AF37; font-size: 15px; font-weight: 600;">${guests} ${Number(guests) === 1 ? 'Guest' : 'Guests'}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding-bottom: 12px;">
                            <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 2px;">Phone Number</span>
                            <a href="tel:${phone}" style="color: #FFFFFF; font-size: 14px; text-decoration: none;">${phone}</a>
                          </td>
                          <td style="padding-bottom: 12px;">
                            <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 2px;">Date</span>
                            <span style="color: #FFFFFF; font-size: 14px;">${formattedDate}</span>
                          </td>
                        </tr>
                        <tr>
                          <td colspan="2">
                            <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 2px;">Email Address</span>
                            <a href="mailto:${email}" style="color: #D4AF37; font-size: 14px; text-decoration: none;">${email}</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 24px 32px 32px 32px;">
                      <span style="color: #777777; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 8px;">Special Requests / Notes</span>
                      <div style="background-color: #171717; border-left: 3px solid #D4AF37; border-radius: 4px; padding: 16px; color: #CCCCCC; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${specialRequests || "No special requests."}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 0 32px 36px 32px;" align="center">
                      <table border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="padding-right: 12px;">
                            <a href="mailto:${email}?subject=Reservation%20Confirmation%20-%20Red%20Chillies" style="display: inline-block; background-color: #D4AF37; color: #0A0A0A; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; text-decoration: none; padding: 12px 24px; border-radius: 4px;">
                            Confirm Guest
                            </a>
                          </td>
                          <td>
                            <a href="tel:${phone}" style="display: inline-block; background-color: transparent; border: 1px solid rgba(255, 255, 255, 0.2); color: #FFFFFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; text-decoration: none; padding: 11px 24px; border-radius: 4px;">
                              Call Guest
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
      `,
    });

    return {
      success: true,
      message: "Reservation request received! We will confirm shortly.",
    };
  } catch (error) {
    console.error("Reservation Action Error:", error);
    return {
      success: false,
      message: "Failed to complete reservation. Please try again.",
    };
  }
}