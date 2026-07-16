import express from "express";
import * as storeController from "../controllers/storeController.js";

export const router = express.Router();

// Rutas para obtener todas las tiendas y una tienda específica por ID
router.get('/', storeController.getAllStores);
router.get('/:id', storeController.getStoreById);

// Rutas para crear, actualizar y eliminar tiendas
router.post('/', storeController.createStore);
router.put('/:id', storeController.updateStore);
router.delete('/:id', storeController.deleteStore);

