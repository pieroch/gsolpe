import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { emailService } from "./email";
import { insertContactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contacts", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      if (emailService.isConfigured()) {
        try {
          await emailService.sendContactNotification(contact);
        } catch (emailError) {
          console.error("[API] Email notification failed:", emailError);
          res.status(502).json({ 
            message: "Contacto guardado pero no se pudo enviar la notificación. Por favor, inténtalo nuevamente.",
            contact: contact
          });
          return;
        }
      } else {
        await emailService.sendContactNotification(contact);
      }
      
      res.json(contact);
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({ message: "Datos inválidos", errors: error.errors });
      } else {
        res.status(500).json({ message: "Error al procesar la solicitud" });
      }
    }
  });

  app.get("/api/contacts", async (_req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener contactos" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
