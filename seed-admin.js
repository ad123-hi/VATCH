const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Owner = require('./models/ownerModel');
require('dotenv').config();

async function seedAdmin() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vatch');
        console.log('Connected to MongoDB');

        // Admin credentials
        const adminData = {
            fullName: 'happy',
            email: 'cooladitya4426@gmail.com',
            password: 'happyH45',
            isAdmin: true
        };

        // Check if admin already exists
        const existingAdmin = await Owner.findOne({ email: adminData.email });
        
        if (existingAdmin) {
            console.log('Admin already exists. Updating password...');
            
            // Hash the password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminData.password, salt);
            
            // Update existing admin
            existingAdmin.password = hashedPassword;
            existingAdmin.fullName = adminData.fullName;
            existingAdmin.isAdmin = true;
            await existingAdmin.save();
            
            console.log('Admin updated successfully!');
            console.log('Email:', adminData.email);
            console.log('Password: (hashed)');
            console.log('Name:', adminData.fullName);
        } else {
            console.log('Creating new admin user...');
            
            // Hash the password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminData.password, salt);
            
            // Create new admin
            const newAdmin = new Owner({
                fullName: adminData.fullName,
                email: adminData.email,
                password: hashedPassword,
                isAdmin: true
            });
            
            await newAdmin.save();
            
            console.log('Admin created successfully!');
            console.log('Email:', adminData.email);
            console.log('Password: (hashed)');
            console.log('Name:', adminData.fullName);
        }
        
        console.log('\n✅ Admin setup complete!');
        console.log('You can now login at: http://localhost:3000/admin/login');
        console.log('Email: cooladitya4426@gmail.com');
        console.log('Password: happyH45');
        
    } catch (error) {
        console.error('Error seeding admin:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

// Run the seed function
seedAdmin();
