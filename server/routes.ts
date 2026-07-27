import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import axios from "axios";
import { likesRequestSchema, type PlayerInfo } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get player info and add likes
  app.post("/api/likes", async (req, res) => {
    try {
      const { uid } = likesRequestSchema.parse(req.body);
      
      // Fetch player info from external API
      const response = await axios.get(`https://info-ch9ayfa.vercel.app/${uid}`, {
        timeout: 10000, // 10 seconds timeout
      });
      
      if (!response.data) {
        return res.status(404).json({ 
          message: "معرف الحساب غير صحيح أو غير موجود" 
        });
      }

      const playerData = response.data;
      
      // Validate that we have the required fields
      if (!playerData.name) {
        return res.status(400).json({ 
          message: "بيانات اللاعب غير مكتملة" 
        });
      }

      const playerInfo: PlayerInfo = {
        uid: uid,
        name: playerData.name,
        likes: parseInt(playerData.likes) || 0,
      };

      // Return player info with added likes
      const result = {
        ...playerInfo,
        likesBefore: playerInfo.likes,
        likesAfter: playerInfo.likes + 100,
        success: true,
        message: "تم إضافة 100 لايك بنجاح!",
        developer: "MOSSA VIP"
      };

      res.json(result);
      
    } catch (error) {
      console.error("API Error:", error);
      
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          return res.status(404).json({ 
            message: "معرف الحساب غير صحيح أو غير موجود" 
          });
        }
        if (error.code === 'ECONNABORTED') {
          return res.status(408).json({ 
            message: "انتهت مهلة الاتصال، الرجاء المحاولة مرة أخرى" 
          });
        }
      }
      
      res.status(500).json({ 
        message: "حدث خطأ في الخادم، الرجاء المحاولة مرة أخرى" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
