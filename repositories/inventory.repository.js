// repositories/inventory.repository.js
const gerDbPromise = require('../database.js');

class InventoryRepository {

    async create(data) { 
        const db = await gerDbPromise;
        const date = Date();
        const result = await db.run( 
            'INSERT INTO inventory (product_id, stock_level, last_updated) VALUES (?, ?, ?)', 
            data.product_id, data.stock_level, date 
        ); 
        return { product_id: data.product_id, stock_level: data.stock_level, last_updated:date };
    }

    async findById(product_id) {
        const db = await gerDbPromise;
        return db.get("SELECT * FROM inventory WHERE product_id = ?", product_id);
    }

    async decrementStockLevelItem(item) {
        const db = await gerDbPromise;
        const result1 = await db.run( 
            'UPDATE inventory SET stock_level = CASE WHEN stock_level > ? THEN stock_level - ? ELSE 0 END WHERE product_id = ?', 
            item.quantity, item.quantity, item.product_id
        );
        const result2 = await db.run( 
            'UPDATE inventory SET last_updated = ? WHERE product_id = ?', 
            Date(), item.product_id
        );
        return db.get("SELECT * FROM inventory WHERE product_id = ?", item.product_id);
    }

    async incrementStockLevelItem(item) {
        const db = await gerDbPromise;
        const result1 = await db.run( 
            'UPDATE inventory SET stock_level = stock_level + ? WHERE product_id = ?', 
            item.quantity, item.product_id
        );
        const result2 = await db.run( 
            'UPDATE inventory SET last_updated = ? WHERE product_id = ?', 
            Date(), item.product_id
        );
        return db.get("SELECT * FROM inventory WHERE product_id = ?", item.product_id);
    }
}

module.exports = new InventoryRepository();

