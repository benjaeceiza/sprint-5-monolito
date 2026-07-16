import express from "express";
import * as productController from "../controllers/productController.js";


export const router = express.Router();

// Rutas para obtener todos los productos y un producto específico por ID
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Rutas para editar y eliminar productos
router.put('/:id/edit', productController.updateProduct);
router.delete('/:id/delete', productController.deleteProduct);

// Endpoint para crear un nuevo producto
router.post('/new', productController.createProduct);

