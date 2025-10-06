const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/userModel'); // Adjust path if needed

mongoose.connect('mongodb+srv://Nidhin098:pYlAg1MLgfTjJ5I5@cluster0.epyowh0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'); // Add your MongoDB connection string here

async function createAdmin() {
  const hashedPassword = await bcrypt.hash('yourpassword', 10);
  const admin = new User({
    username: 'adminuser',
    password: hashedPassword,
    role: 'admin'
  });
  await admin.save();
  console.log('Admin user created');
  mongoose.disconnect();
}

createAdmin();