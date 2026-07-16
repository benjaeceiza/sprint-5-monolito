import express from "express";
import * as categoryController from "../controllers/categoryController.js";
export const router = express.Router();


// Rutas para obtener todas las categorías y una categoría específica por ID
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);

// Rutas para crear, actualizar y eliminar categorías
router.post('/', categoryController.createCategory);
router.put('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

