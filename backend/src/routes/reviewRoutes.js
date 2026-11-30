import {Router} from "express";
import {listReviews,saveReview,removeReview} from "../controllers/reviewController.js";
import {requireAuth} from "../middleware/authMiddleware.js";
const router=Router();
router.get("/:contentId",listReviews);
router.post("/:contentId",requireAuth,saveReview);
router.delete("/item/:reviewId",requireAuth,removeReview);
export default router;
