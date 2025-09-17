import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import { generateChatResponse } from "./services/gemini";
import { z } from "zod";
import { randomUUID } from "crypto";

const chatRequestSchema = z.object({
  message: z.string().min(1),
  sessionId: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Send a message and get AI response
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId = randomUUID() } = chatRequestSchema.parse(req.body);

      // Store user message
      const userMessage = await storage.createMessage({
        content: message,
        role: "user",
        sessionId,
      });

      // Get conversation history for context
      const history = await storage.getMessagesBySession(sessionId);
      const conversationHistory = history
        .filter(msg => msg.id !== userMessage.id) // Exclude the current message
        .map(msg => ({ role: msg.role, content: msg.content }));

      // Generate AI response
      const aiResponse = await generateChatResponse(message, conversationHistory);

      // Store AI response
      const assistantMessage = await storage.createMessage({
        content: aiResponse,
        role: "assistant",
        sessionId,
      });

      res.json({
        userMessage,
        assistantMessage,
        sessionId,
      });
    } catch (error) {
      console.error("Chat error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to process chat message" 
      });
    }
  });

  // Get chat history for a session
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getMessagesBySession(sessionId);
      res.json({ messages });
    } catch (error) {
      console.error("Get chat history error:", error);
      res.status(500).json({ error: "Failed to get chat history" });
    }
  });

  // Clear chat history for a session
  app.delete("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      await storage.clearSession(sessionId);
      res.json({ success: true });
    } catch (error) {
      console.error("Clear chat error:", error);
      res.status(500).json({ error: "Failed to clear chat history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
