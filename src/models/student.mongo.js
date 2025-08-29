
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  program: { type: String, required: true }
}, { timestamps: true });

// Normalize id field for API consumers
studentSchema.set('toJSON', {
  transform: (_, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  }
});

export const Student = mongoose.model('Student', studentSchema);
