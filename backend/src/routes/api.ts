import { Router, Request, Response } from 'express';
import { routineStorage } from '../services/storage.js';
import { generateRoutineWithGemini } from '../services/gemini.js';
import {
  generateRoutineRequestSchema,
  saveRoutineRequestSchema,
} from '../types/schema.js';

const router = Router();

// Generate routine using Gemini AI
router.post('/generate', async (req: Request, res: Response) => {
  try {
    const validatedData = generateRoutineRequestSchema.parse(req.body);
    
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ 
        error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment." 
      });
      return;
    }

    const routine = await generateRoutineWithGemini(validatedData);
    
    res.json(routine);
    return;
  } catch (error: any) {
    console.error("Error generating routine:", error);
    
    // Distinguish validation errors from server errors
    if (error.name === "ZodError") {
      res.status(400).json({ 
        error: "Invalid input data",
        details: error.errors 
      });
      return;
    }
    
    res.status(500).json({ 
      error: error.message || "Failed to generate routine" 
    });
    return;
  }
});

// Save routine to MongoDB
router.post('/save', async (req: Request, res: Response) => {
  try {
    const validatedData = saveRoutineRequestSchema.parse(req.body);
    
    const result = await routineStorage.saveRoutine(
      validatedData.routine,
      validatedData.metadata
    );
    
    res.json(result);
    return;
  } catch (error: any) {
    console.error("Error saving routine:", error);
    
    if (error.name === "ZodError") {
      res.status(400).json({ 
        error: "Invalid routine data",
        details: error.errors 
      });
      return;
    }
    
    res.status(500).json({ 
      error: error.message || "Failed to save routine" 
    });
    return;
  }
});

// Load routine by ID
router.get('/load/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const data = await routineStorage.loadRoutine(id);
    
    if (!data) {
      res.status(404).json({ error: "Routine not found" });
      return;
    }
    
    res.json(data);
    return;
  } catch (error: any) {
    console.error("Error loading routine:", error);
    res.status(500).json({ 
      error: error.message || "Failed to load routine" 
    });
    return;
  }
});

// Get all routines (metadata only)
router.get('/routines', async (_req: Request, res: Response) => {
  try {
    const routines = await routineStorage.getAllRoutines();
    res.json(routines);
  } catch (error: any) {
    console.error("Error fetching routines:", error);
    res.status(500).json({ 
      error: error.message || "Failed to fetch routines" 
    });
  }
});

// Delete routine
router.delete('/delete/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const success = await routineStorage.deleteRoutine(id);
    
    if (!success) {
      res.status(404).json({ error: "Routine not found" });
      return;
    }
    
    res.json({ message: "Routine deleted successfully" });
    return;
  } catch (error: any) {
    console.error("Error deleting routine:", error);
    res.status(500).json({ 
      error: error.message || "Failed to delete routine" 
    });
    return;
  }
});

// Health check endpoint
router.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'RehaBot AI Backend'
  });
});

export default router;
