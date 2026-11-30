import {Router} from "express";
import {listFavorites,addFavorite,removeFavorite} from "../controllers/favoriteController.js";
import {requireAuth} from "../middleware/authMiddleware.js";
const router=Router();
router.use(requireAuth);
router.get("/",listFavorites);
router.post("/",addFavorite);
router.delete("/:contentId",removeFavorite);
export default router;
