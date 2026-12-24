import { Router } from "express";
import ProductController from "../controllers/productControllers.js";
import admin from "../middleware/admin.js";
import auth from "../middleware/auth.js";

const router = Router();

router.post("/create", auth.authUser,admin.checkAdmin,ProductController.CreateProduct);
router.get("/", ProductController.GetAllProducts);
router.get("/:id", ProductController.GetProductById);
router.patch("/:id",auth.authUser,admin.checkAdmin, ProductController.UpdateProduct);
router.delete("/:id",auth.authUser,admin.checkAdmin, ProductController.DeleteProduct);

export default router;