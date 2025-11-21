// services/item.service.js
const inventoryRepository = require('../repositories/inventory.repository');

class ItemService {

    async createItem(itemData) { 
        // Example of business logic: validate email format 
        // Example of business logic: check for duplicate email 
        // Note: The database already has a UNIQUE constraint, but doing it here 
        // allows for a friendlier error message. 
        return await inventoryRepository.create(itemData); 
    }

    async getItemById(product_id) {
        const item = await inventoryRepository.findById(product_id);
        if (!item) {
            throw new Error('Item not found');
        }
        return item;
    }

    async decrementStockLevel(data) {
        const updatedItems = [];
        for( const item of data ) {
            const updatedItem = await inventoryRepository.decrementStockLevelItem(item);
            if(!updatedItem) {
                const err_msg = 'Error when updating the item with product_id: ' + item.product_id;
                updatedItems.push({error:err_msg});
            }
            else {
                updatedItems.push(updatedItem);
            }
        }
        return updatedItems;
    }

    async incrementStockLevel(data) {
        const updatedItems = [];
        for( const item of data ) {
            const updatedItem = await inventoryRepository.incrementStockLevelItem(item);
            if(!updatedItem) {
                const err_msg = 'Error when updating the item with product_id: ' + item.product_id;
                updatedItems.push({error:err_msg});
            }
            else {
                updatedItems.push(updatedItem);
            }
        }
        return updatedItems;
    }
}

module.exports = new ItemService();
