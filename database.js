// database.js (Using the 'sqlite' package)
const sqlite3 = require('sqlite3');
const { open } = require('sqlite'); // Use 'open' from the sqlite package

const DBSOURCE = "db.sqlite";

async function setupDatabase() {
    try {
        const db = await open({
            filename: DBSOURCE,
            driver: sqlite3.Database
        });

        console.log('Connected to the SQLite database.');
        // use .exec() for statements that don't return rows
        await db.exec(`CREATE TABLE IF NOT EXISTS inventory (
            product_id INTEGER PRIMARY KEY,
            stock_level INTEGER,
            last_updated TEXT
        )`);
        
        return db;
    } catch (err) {
        console.error('Error connecting to the database', err.message);
        throw err;
    }
}

// We export the promise that resolves to the db connection
module.exports = setupDatabase();

