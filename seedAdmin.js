require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Mess = require('./models/Mess');
const Admin = require('./models/Admin');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('DB connected');

    // 1) Mess banav
    const mess = await Mess.create({ name: 'Test Mess' });

    // 2) Password hash kar
    const hashedPassword = await bcrypt.hash('123456', 10);

    // 3) Admin banav
    const admin = await Admin.create({
      name: 'Test Admin',
      email: 'admin@test.com',
      password: hashedPassword,
      messId: mess._id,
      isActive: true,
    });

    console.log('Mess created:', mess._id.toString());
    console.log('Admin created:', admin.email);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seed();