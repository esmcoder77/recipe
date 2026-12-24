import { Router } from "express"
import CategoryController from "../controllers/categoryController.js"

const router = Router()

router.post("/", CategoryController.CreateCategory)
router.get("/", CategoryController.GetAllCategories)
router.get("/:id", CategoryController.GetCategoryById)

export default router