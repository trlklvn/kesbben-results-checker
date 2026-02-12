const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const verify = async () => {
    const dbPath = path.join(__dirname, '../db/database.json');
    const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

    const admin = data.users.find(u => u.id === 'admin');
    const input = '123';

    console.log('Admin Hash:', admin.password);
    console.log('Input:', input);

    const match = await bcrypt.compare(input, admin.password);
    console.log('Match Result:', match);
};

verify();
