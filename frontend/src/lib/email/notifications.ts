/**
 * Email Notification Functions
 *
 * High-level functions for sending booking-related email notifications.
 */

import { sendEmail, type EmailOptions } from "./email-service";
import {
  generateBookingNotificationEmail,
  generateBookingNotificationSubject,
  generatePromotionNotificationEmail,
  generatePromotionNotificationSubject,
  type BookingNotificationData,
  type PromotionNotificationData,
} from "./templates/staff-notification";
import { escapeHtml } from "./templates/helpers";

// Email addresses from environment
const EMAIL_TO_ADMIN = process.env.EMAIL_TO_ADMIN || "";
const EMAIL_TO_STAFF = process.env.EMAIL_TO_STAFF || "";

export interface EnterpriseInquiryNotificationData {
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  industry: string;
  inquiry_type: string;
  project_description: string;
  budget_range: string;
}

/** Send a business inquiry directly by email without a CMS dependency. */
export async function sendEnterpriseInquiryNotification(
  data: EnterpriseInquiryNotificationData,
): Promise<boolean> {
  const recipients = [
    EMAIL_TO_ADMIN,
    ...(EMAIL_TO_STAFF && EMAIL_TO_STAFF !== EMAIL_TO_ADMIN
      ? [EMAIL_TO_STAFF]
      : []),
  ].filter(Boolean);

  if (!recipients.length) return false;

  const rows: Array<[string, string]> = [
    ["Company", data.company_name],
    ["Contact", data.contact_person],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Industry", data.industry || "—"],
    ["Inquiry type", data.inquiry_type],
    ["Budget range", data.budget_range],
  ];
  const details = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px 12px;color:#617988">${escapeHtml(label)}</th><td style="padding:8px 12px;color:#102a43">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const html = `<main style="font:15px/1.6 Arial,sans-serif;color:#102a43"><h1 style="font-size:20px">ND SYSTEM · Business inquiry</h1><table style="border-collapse:collapse;width:100%">${details}</table><h2 style="font-size:16px">Project description</h2><p style="white-space:pre-wrap">${escapeHtml(data.project_description || "—")}</p></main>`;
  const result = await sendEmail({
    to: recipients,
    replyTo: data.email,
    subject: `ND SYSTEM inquiry: ${data.company_name}`,
    html,
  });

  return result.success;
}

/**
 * Send booking notification email
 *
 * Notifies clinic staff of a new booking submission.
 *
 * @param data - Booking submission data
 * @returns Promise<boolean> - true if email sent successfully
 */
export async function sendBookingNotifications(
  data: BookingNotificationData,
): Promise<boolean> {
  try {
    // Generate email content
    const subject = generateBookingNotificationSubject(data);
    const html = generateBookingNotificationEmail(data);

    // Determine recipients
    const recipients: string[] = [];
    if (EMAIL_TO_ADMIN) recipients.push(EMAIL_TO_ADMIN);
    if (EMAIL_TO_STAFF && EMAIL_TO_STAFF !== EMAIL_TO_ADMIN) {
      recipients.push(EMAIL_TO_STAFF);
    }

    if (recipients.length === 0) {
      console.warn(
        "[Notifications] No staff email addresses configured (EMAIL_TO_ADMIN, EMAIL_TO_STAFF)",
      );
      return false;
    }

    // Send email
    const emailOptions: EmailOptions = {
      to: recipients,
      subject,
      html,
    };

    const result = await sendEmail(emailOptions);

    if (result.success) {
      return true;
    } else {
      return false;
    }
  } catch {
    return false;
  }
}

/**
 * Send promotion notification email
 *
 * Notifies clinic staff of a new promotion claim.
 *
 * @param data - Promotion submission data
 * @returns Promise<boolean> - true if email sent successfully
 */
export async function sendPromotionNotification(
  data: PromotionNotificationData,
): Promise<boolean> {
  try {
    // Generate email content
    const subject = generatePromotionNotificationSubject(data);
    const html = generatePromotionNotificationEmail(data);

    // Determine recipients
    const recipients: string[] = [];
    if (EMAIL_TO_ADMIN) recipients.push(EMAIL_TO_ADMIN);
    if (EMAIL_TO_STAFF && EMAIL_TO_STAFF !== EMAIL_TO_ADMIN) {
      recipients.push(EMAIL_TO_STAFF);
    }

    if (recipients.length === 0) {
      console.warn(
        "[Notifications] No staff email addresses configured (EMAIL_TO_ADMIN, EMAIL_TO_STAFF)",
      );
      return false;
    }

    // Send email
    const emailOptions: EmailOptions = {
      to: recipients,
      subject,
      html,
    };

    const result = await sendEmail(emailOptions);

    if (result.success) {
      return true;
    } else {
      return false;
    }
  } catch {
    return false;
  }
}

/**
 * Send test email
 *
 * Utility function for testing email configuration.
 *
 * @param to - Recipient email address
 * @returns Promise<boolean>
 */
export async function sendTestEmail(to: string): Promise<boolean> {
  try {
    const emailOptions: EmailOptions = {
      to,
      subject: "Test Email - Duong Nguyen Solutions",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h1 style="color: #2563eb;">Email Configuration Test</h1>
          <p>This is a test email from Duong Nguyen Solutions.</p>
          <p>If you received this email, your email configuration is working correctly!</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #e2e8f0;" />
          <p style="color: #64748b; font-size: 13px;">
            Sent at: ${new Date().toISOString()}<br/>
            From: Duong Nguyen Solutions Email System
          </p>
        </div>
      `,
    };

    const result = await sendEmail(emailOptions);

    if (result.success) {
      return true;
    } else {
      return false;
    }
  } catch {
    return false;
  }
}
