import { RoutineModel } from '../models/Routine.js';
import { Routine } from '../types/schema.js';

export class RoutineStorage {
  async saveRoutine(routine: Routine, metadata?: any): Promise<{ id: string }> {
    try {
      const routineDoc = new RoutineModel({
        routine,
        metadata: {
          ...metadata,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });

      const saved = await routineDoc.save();
      return { id: saved._id.toString() };
    } catch (error) {
      console.error('Error saving routine to MongoDB:', error);
      throw new Error('Failed to save routine');
    }
  }

  async loadRoutine(id: string): Promise<{ routine: Routine; metadata: any } | null> {
    try {
      const routineDoc = await RoutineModel.findById(id);
      
      if (!routineDoc) {
        return null;
      }

      return {
        routine: routineDoc.routine,
        metadata: routineDoc.metadata,
      };
    } catch (error) {
      console.error('Error loading routine from MongoDB:', error);
      return null;
    }
  }

  async getAllRoutines(): Promise<Array<{ id: string; metadata: any }>> {
    try {
      const routines = await RoutineModel.find({}, { metadata: 1 });
      
      return routines.map(routine => ({
        id: routine._id.toString(),
        metadata: routine.metadata,
      }));
    } catch (error) {
      console.error('Error fetching routines from MongoDB:', error);
      return [];
    }
  }

  async deleteRoutine(id: string): Promise<boolean> {
    try {
      const result = await RoutineModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      console.error('Error deleting routine from MongoDB:', error);
      return false;
    }
  }
}

export const routineStorage = new RoutineStorage();
