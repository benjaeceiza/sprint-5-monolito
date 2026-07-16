import connectDB from "../config/db.js"

export const getAllStores = async () => {
    const db = await connectDB();
    return await db.all("SELECT * FROM stores");
};

export const getStoreById = async (id) => {
    const db = await connectDB();
    return await db.get("SELECT * FROM stores WHERE id = ?", [id]);
};

export const createStore = async (storeData) => {
    const { name, slug, user_id } = storeData;
    const db = await connectDB();
    
    // Si no mandan user_id, le asignamos el 1 por defecto
    const sql = `INSERT INTO stores (name, slug, user_id) VALUES (?, ?, ?)`;
    const result = await db.run(sql, [name, slug, user_id || 1]);
    return result.lastID;
};

export const updateStore = async (id, storeData) => {
    const { name, slug } = storeData;
    const db = await connectDB();
    
    const sql = `UPDATE stores SET name = ?, slug = ? WHERE id = ?`;
    const result = await db.run(sql, [name, slug, id]);
    return result.changes;
};

export const deleteStore = async (id) => {
    const db = await connectDB();
    const result = await db.run("DELETE FROM stores WHERE id = ?", [id]);
    return result.changes;
};


