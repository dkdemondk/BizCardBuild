import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBusinessCardSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req: any, file: any, cb: any) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Business card routes
  app.post('/api/business-cards', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cardData = insertBusinessCardSchema.parse(req.body);
      
      const card = await storage.createBusinessCard(userId, cardData);
      res.status(201).json(card);
    } catch (error) {
      console.error("Error creating business card:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create business card" });
      }
    }
  });

  app.get('/api/business-cards', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cards = await storage.getUserBusinessCards(userId);
      res.json(cards);
    } catch (error) {
      console.error("Error fetching business cards:", error);
      res.status(500).json({ message: "Failed to fetch business cards" });
    }
  });

  app.get('/api/business-cards/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const card = await storage.getBusinessCard(req.params.id);
      
      if (!card || card.userId !== userId) {
        return res.status(404).json({ message: "Business card not found" });
      }
      
      res.json(card);
    } catch (error) {
      console.error("Error fetching business card:", error);
      res.status(500).json({ message: "Failed to fetch business card" });
    }
  });

  app.put('/api/business-cards/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const card = await storage.getBusinessCard(req.params.id);
      
      if (!card || card.userId !== userId) {
        return res.status(404).json({ message: "Business card not found" });
      }
      
      const updateData = insertBusinessCardSchema.partial().parse(req.body);
      const updatedCard = await storage.updateBusinessCard(req.params.id, updateData);
      
      res.json(updatedCard);
    } catch (error) {
      console.error("Error updating business card:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update business card" });
      }
    }
  });

  app.delete('/api/business-cards/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const card = await storage.getBusinessCard(req.params.id);
      
      if (!card || card.userId !== userId) {
        return res.status(404).json({ message: "Business card not found" });
      }
      
      await storage.deleteBusinessCard(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting business card:", error);
      res.status(500).json({ message: "Failed to delete business card" });
    }
  });

  // Public routes
  app.get('/api/cards/:hash', async (req, res) => {
    try {
      const card = await storage.getBusinessCardByHash(req.params.hash);
      
      if (!card || !card.isPublished) {
        return res.status(404).json({ message: "Card not found" });
      }
      
      // Increment view count
      await storage.incrementViewCount(req.params.hash);
      
      res.json(card);
    } catch (error) {
      console.error("Error fetching published card:", error);
      res.status(500).json({ message: "Failed to fetch card" });
    }
  });

  app.get('/api/cards/:hash/vcard', async (req, res) => {
    try {
      const card = await storage.getBusinessCardByHash(req.params.hash);
      
      if (!card || !card.isPublished) {
        return res.status(404).json({ message: "Card not found" });
      }
      
      const vCardData = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${card.firstName} ${card.lastName}`,
        `N:${card.lastName};${card.firstName};;;`,
        `TITLE:${card.position}`,
        `TEL:${card.phone}`,
        `EMAIL:${card.email}`,
        'END:VCARD'
      ].join('\r\n');
      
      res.setHeader('Content-Type', 'text/vcard');
      res.setHeader('Content-Disposition', `attachment; filename="${card.firstName}_${card.lastName}.vcf"`);
      res.send(vCardData);
    } catch (error) {
      console.error("Error generating vCard:", error);
      res.status(500).json({ message: "Failed to generate vCard" });
    }
  });

  // File upload route
  app.post('/api/upload/avatar', isAuthenticated, upload.single('avatar'), (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      
      // In a real application, you would upload to a cloud service like AWS S3
      // For now, we'll return a local file path
      const avatarUrl = `/uploads/${req.file.filename}`;
      res.json({ avatarUrl });
    } catch (error) {
      console.error("Error uploading avatar:", error);
      res.status(500).json({ message: "Failed to upload avatar" });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static('uploads'));

  const httpServer = createServer(app);
  return httpServer;
}
