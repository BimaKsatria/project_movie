import mongoose from "mongoose";
import Review from "../models/Review.js";
import Content from "../models/Content.js";
async function updateAggregate(contentId) {
  const [agg] = await Review.aggregate([
    { $match: { content: new mongoose.Types.ObjectId(contentId) } },
    {
      $group: {
        _id: "$content",
        average: { $avg: "$rating" },
        count: { $sum: 1 },
      },
    },
  ]);
  await Content.findByIdAndUpdate(contentId, {
    rating: agg ? Math.round(agg.average * 10) / 10 : 0,
    ratingCount: agg?.count || 0,
  });
}
export async function listReviews(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.contentId))
      return res.status(400).json({ message: "ID konten tidak valid" });
    const reviews = await Review.find({ content: req.params.contentId })
      .populate("user", "name")
      .sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (e) {
    next(e);
  }
}
export async function saveReview(req, res, next) {
  try {
    const { contentId } = req.params;
    const { rating, comment = "" } = req.body;
    if (!mongoose.isValidObjectId(contentId))
      return res.status(400).json({ message: "ID konten tidak valid" });
    if (
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    )
      return res.status(400).json({ message: "Rating harus 1 sampai 5" });
    if (!(await Content.exists({ _id: contentId })))
      return res.status(404).json({ message: "Konten tidak ditemukan" });
    const review = await Review.findOneAndUpdate(
      { user: req.user._id, content: contentId },
      { rating: Number(rating), comment },
      { new: true, upsert: true, runValidators: true },
    ).populate("user", "name");
    await updateAggregate(contentId);
    res.json({ message: "Ulasan berhasil disimpan", review });
  } catch (e) {
    next(e);
  }
}
export async function removeReview(req, res, next) {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.reviewId,
      user: req.user._id,
    });
    if (!review)
      return res.status(404).json({ message: "Ulasan tidak ditemukan" });
    await updateAggregate(review.content);
    res.json({ message: "Ulasan berhasil dihapus" });
  } catch (e) {
    next(e);
  }
}
