const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function createKatalonUser() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const email = 'katalon_valid_test@example.com';
        
        let user = await User.findOne({ email });
        if (user) {
            console.log(`User ${email} already exists.`);
        } else {
            user = new User({
                username: 'testuser_katalon',
                email: email,
                password: 'Password123'
            });
            await user.save();
            console.log(`Successfully registered test user ${email} with password: Password123`);
        }
        await mongoose.disconnect();
    } catch (err) {
        console.error('Error creating user:', err);
    }
}

createKatalonUser();
