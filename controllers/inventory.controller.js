const inventoryService = require('../services/inventory.service');

// Export a function that takes the app object as a parameter
module.exports = (app) => {
    // Note: No express or router instance is created here.

    // [POST] add a new product to the inventory
    app.post('/api/inventory', async (req, res) => { 
        try { 
            const newItem = await inventoryService.createItem(req.body); 
            res.status(201).json({ message: "success", data: newItem }); 
        } catch (err) { 
            res.status(400).json({ error: err.message }); 
        } 
    });

    // [GET] get the current stock for a product
    app.get('/api/inventory/:product_id', async (req, res) => {
        try {
            const item = await inventoryService.getItemById(req.params.product_id);
            res.json({ message: "success", data: item.stock_level });
        } catch (err) {
            if (err.message === 'Item not found') {
                res.status(404).json({ error: err.message });
            } else {
                res.status(500).json({ error: err.message });
            }
        }
    });

    // [POST] takes a list of {product_id,quantity} to decrement from stock
    app.post('/api/inventory/decrement', async (req, res) => { 
        try { 
            const updatedItems = await inventoryService.decrementStockLevel(req.body); 
            res.status(201).json({ message: "success", data: updatedItems }); 
        } catch (err) { 
            res.status(400).json({ error: err.message }); 
        } 
    });

    // [POST] takes a list of {product_id,quantity} to add back to stock
    app.post('/api/inventory/increment', async (req, res) => { 
        try { 
            const updatedItems = await inventoryService.incrementStockLevel(req.body); 
            res.status(201).json({ message: "success", data: updatedItems }); 
        } catch (err) { 
            res.status(400).json({ error: err.message }); 
        } 
    });
};