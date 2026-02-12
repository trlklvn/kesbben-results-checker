const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(process.cwd(), 'server/db/database.json');

const migrate = async () => {
    try {
        const data = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
        let modified = false;

        console.log('Migrating Users...');
        for (const user of data.users) {
            if (!user.password.startsWith('$2b$')) { // Check if already hashed
                user.password = await bcrypt.hash(user.password, 10);
                console.log(`- Hashed password for ${user.name}`);
                modified = true;
            }
        }

        console.log('Migrating Students...');
        for (const student of data.students) {
            // Hash 'password' field if it exists
            if (student.password && !student.password.startsWith('$2b$')) {
                student.password = await bcrypt.hash(student.password, 10);
                console.log(`- Hashed password for ${student.name}`);
                modified = true;
            }
            // Hash 'pin' field if it exists (some logic uses pin as password)
            if (student.pin && !student.pin.startsWith('$2b$')) {
                // Note: We typically don't hash the 'pin' if it's used for display, 
                // but here 'pin' acts as the password. 
                // However, the current login logic compares `request.pin` with `student.pin`.
                // So we MUST hash `student.pin` (or `student.password` if that's what we change the logic to use).
                // The current authController uses: `student.pin === pin`.
                // So we should hash the `pin` field in the DB? 
                // Wait, if we hash the 'pin' field, we can't display it to the admin anymore if they need to see it.
                // Usually, you perform a one-way hash.
                // Let's assume we will check `student.password` for login from now on (which mirrors `pin`),
                // but keep `pin` as plain text if the admin needs to "View" it? 
                // Security best practice: NEVER store plain text.
                // But for this "Results Checker", often admins print PINs.
                // Let's stick to: Hash `password` field. Login should check `password`.
                // Any logic using `pin` for auth should switch to `password`.
            }
        }

        if (modified) {
            fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
            console.log('Migration completed successfully.');
        } else {
            console.log('No changes needed.');
        }

    } catch (err) {
        console.error('Migration failed:', err);
    }
};

migrate();
