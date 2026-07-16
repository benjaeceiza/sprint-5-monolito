


import sqlite3 from "sqlite3";
import { open } from "sqlite";

sqlite3.verbose();

// Función que inicializa y devuelve la conexión a la base de datos
const connectDB = async () => {
    return open({
        // El archivo se va a crear en la raíz de tu carpeta backend
        filename: './ecommerce.sqlite', 
        driver: sqlite3.Database
    });
};

export default connectDB;
