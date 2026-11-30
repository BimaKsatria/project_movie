import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Content",
      required: true,
    },
  },
  { timestamps: true },
);
schema.index({ user: 1, content: 1 }, { unique: true });
export default mongoose.model("Favorite", schema);
