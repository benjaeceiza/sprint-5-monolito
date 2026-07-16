import express from "express";
import dotenv from "dotenv";
import { router as productRouter } from "./routes/product.router.js";
import { router as categoryRouter } from "./routes/category.router.js";
import { router as storeRouter } from "./routes/store.router.js";
import cors from "cors";
import { initDB } from "./config/initDB.js"; 

// --- Configuración extra para ES Modules ---
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

// --- MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- RUTAS DE LA API ---
app.use('/api/products', productRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/stores', storeRouter);

// --- SERVIR EL FRONTEND (EL MONOLITO) ---
// Le decimos a express que sirva la carpeta 'dist' (o 'build') que genera Vite/React
app.use(express.static(path.join(__dirname, 'dist')));

// Catch-all: cualquier otra ruta que no sea de la API, va al index.html de React
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// --- LEVANTAMOS EL SERVIDOR Y LA DB ---
app.listen(process.env.PORT, async () => {
    console.log(`🚀 Servidor escuchando en el puerto ${process.env.PORT}`);
    
    // Ejecutamos la creación de tablas y carga de datos
    await initDB();
});