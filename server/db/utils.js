const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'database.json');

const readDB = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading DB:', err);
        return { users: [], students: [], results: [] };
    }
};

const writeDB = (data) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
        return true;
    } catch (err) {
        console.error('Error writing to DB:', err);
        return false;
    }
};

module.exports = { readDB, writeDB };
