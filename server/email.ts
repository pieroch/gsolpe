import { Resend } from "resend";
import type { Contact } from "@shared/schema";

export interface EmailService {
  sendContactNotification(contact: Contact): Promise<void>;
  isConfigured(): boolean;
}

class ResendEmailService implements EmailService {
  private resend: Resend | null = null;
  private fromEmail: string;
  private toEmail: string;
  private configured: boolean = false;

  constructor() {
    const apiKey = process.env.RESEND_API_KEY;
    this.fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
    this.toEmail = process.env.CONTACT_TO_EMAIL || "ventas@softwaretech.pe";

    if (apiKey && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL) {
      this.resend = new Resend(apiKey);
      this.configured = true;
      console.log("[Email Service] Resend configured successfully");
      console.log(`[Email Service] Notifications will be sent from ${this.fromEmail} to ${this.toEmail}`);
    } else {
      const missing = [];
      if (!apiKey) missing.push("RESEND_API_KEY");
      if (!process.env.CONTACT_FROM_EMAIL) missing.push("CONTACT_FROM_EMAIL");
      if (!process.env.CONTACT_TO_EMAIL) missing.push("CONTACT_TO_EMAIL");
      
      console.warn(
        `[Email Service] Email notifications disabled. Missing environment variables: ${missing.join(", ")}`
      );
      console.warn("[Email Service] Contact notifications will be logged to console only.");
    }
  }

  isConfigured(): boolean {
    return this.configured;
  }

  async sendContactNotification(contact: Contact): Promise<void> {
    if (!this.configured || !this.resend) {
      this.logToConsole(contact);
      return;
    }

    const emailContent = this.formatEmailContent(contact);

    try {
      const result = await this.resend.emails.send({
        from: this.fromEmail,
        to: this.toEmail,
        subject: `Nuevo contacto: ${contact.name} - ${contact.industry}`,
        html: emailContent.html,
        text: emailContent.text,
      });

      console.log(`[Email Service] Contact notification sent successfully. Email ID: ${result.data?.id}`);
    } catch (error) {
      console.error("[Email Service] Failed to send email:", error);
      throw new Error("Failed to send email notification");
    }
  }

  private formatEmailContent(contact: Contact): { html: string; text: string } {
    const text = `
NUEVO MENSAJE DE CONTACTO
${"=".repeat(60)}

De: ${contact.name} <${contact.email}>
Empresa: ${contact.company || "No especificada"}
Industria: ${contact.industry}
Fecha: ${contact.createdAt.toLocaleString("es-PE")}

Mensaje:
${contact.message}

${"=".repeat(60)}
    `.trim();

    const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #3b82f6; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background-color: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
    .field { margin-bottom: 15px; }
    .label { font-weight: bold; color: #6b7280; }
    .value { color: #1f2937; }
    .message-box { background-color: white; padding: 15px; border-left: 4px solid #3b82f6; margin-top: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin: 0;">Nuevo Mensaje de Contacto</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Nombre:</div>
        <div class="value">${contact.name}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value">${contact.email}</div>
      </div>
      <div class="field">
        <div class="label">Empresa:</div>
        <div class="value">${contact.company || "No especificada"}</div>
      </div>
      <div class="field">
        <div class="label">Industria:</div>
        <div class="value">${contact.industry}</div>
      </div>
      <div class="field">
        <div class="label">Fecha:</div>
        <div class="value">${contact.createdAt.toLocaleString("es-PE")}</div>
      </div>
      <div class="message-box">
        <div class="label">Mensaje:</div>
        <p>${contact.message}</p>
      </div>
    </div>
  </div>
</body>
</html>
    `.trim();

    return { html, text };
  }

  private logToConsole(contact: Contact): void {
    console.log("\n" + "=".repeat(60));
    console.log("NUEVO MENSAJE DE CONTACTO");
    console.log("=".repeat(60));
    console.log(`De: ${contact.name} <${contact.email}>`);
    console.log(`Empresa: ${contact.company || "No especificada"}`);
    console.log(`Industria: ${contact.industry}`);
    console.log(`Fecha: ${contact.createdAt.toLocaleString("es-PE")}`);
    console.log("-".repeat(60));
    console.log("Mensaje:");
    console.log(contact.message);
    console.log("=".repeat(60));
    console.log("[Email Service] Notification logged to console (email not configured)");
    console.log("=".repeat(60) + "\n");
  }
}

export const emailService = new ResendEmailService();
