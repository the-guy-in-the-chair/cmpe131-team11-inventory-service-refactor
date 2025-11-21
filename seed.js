// seed.js
const getDbPromise = require('./database.js'); // We are importing the promise that resolves to the db connection

/* The list of users that we want to insert into the database.
*/
const items = [
    { product_id: 1, stock_level: 10, last_updated:Date() },
    { product_id: 2, stock_level: 24, last_updated:Date() },
    { product_id: 3, stock_level: 103, last_updated:Date() },
    { product_id: 4, stock_level: 48, last_updated:Date() },
    { product_id: 5, stock_level: 76, last_updated:Date() }
];

/*
  The main seed function.
*/
async function seed() {
    try {
        // Get the database connection object
        const db = await getDbPromise;

        // "Destructive" seeding: Deletes all existing data in the users table
        // This is useful for development to ensure you start with a clean slate
        console.log('Deleting existing items...');
        await db.run('DELETE FROM inventory');

        // Reset the autoincrement sequence for the primary key
        // This is specific to SQLite
        //await db.run('DELETE FROM sqlite_sequence WHERE name = ?', 'users');

        console.log('Inserting new items...');
        // Create an array of Promises for all the insert operations
        const insertPromises = items.map(item => {
            const sql = 'INSERT INTO inventory (product_id, stock_level, last_updated) VALUES (?, ?, ?)';
            return db.run(sql, item.product_id, item.stock_level, item.last_updated);
        });

        // Execute all insert promises concurrently
        await Promise.all(insertPromises);

        console.log('Database seeded successfully!');

    } catch (error) {
        console.error('Error seeding the database:', error);
    } finally {
        // It's good practice to close the database connection
        // if the script's job is done.
        const db = await getDbPromise;
        await db.close();
        console.log('Database connection closed.');
    }
}

// Run the seed function
seed();