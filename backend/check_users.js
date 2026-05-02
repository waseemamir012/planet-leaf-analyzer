const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function checkUsers() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const users = await User.find({}, 'username email password');
        console.log('--- Registered Users ---');
        users.forEach(u => {
            console.log(`User: ${u.username}, Email: ${u.email}, Password Hash: ${u.password.substring(0, 10)}...`);
        });
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
    }
}

checkUsers();
