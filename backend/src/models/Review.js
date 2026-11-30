import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Content",
      required: true,
    },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: "", trim: true, maxlength: 2000 },
  },
  { timestamps: true },
);
schema.index({ user: 1, content: 1 }, { unique: true });
schema.index({ content: 1, createdAt: -1 });
export default mongoose.model("Review", schema);
