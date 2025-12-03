import mongoose, { Schema, Document } from 'mongoose';
import { Routine } from '../types/schema';

export interface IRoutineDocument extends Document {
  routine: Routine;
  metadata: {
    name?: string;
    createdAt: Date;
    updatedAt: Date;
  };
}

const routineStepSchema = new Schema({
  title: { type: String, required: true },
  duration: { type: Number, required: true },
  voiceCue: { type: String, required: false },
}, { _id: false });

const routineBlockSchema = new Schema({
  id: { type: String, required: true },
  type: { type: String, enum: ['motivational', 'exercise', 'cognitive'], required: true },
  title: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  progress: { type: Number, default: 0 },
  steps: [routineStepSchema],
}, { _id: false });

const routineDaySchema = new Schema({
  day: { type: Number, required: true },
  blocks: [routineBlockSchema],
}, { _id: false });

const RoutineSchema = new Schema<IRoutineDocument>({
  routine: {
    days: [routineDaySchema],
  },
  metadata: {
    name: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
}, {
  timestamps: true,
});

export const RoutineModel = mongoose.model<IRoutineDocument>('Routine', RoutineSchema);
