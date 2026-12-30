import mongoose from 'mongoose';

const snippetSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    language: { type: String, required: true, default: 'javascript' },
    code: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Snippet', snippetSchema);
