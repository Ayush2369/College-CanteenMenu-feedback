require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Make sure this path is correct

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/canteenDB';

mongoose.connect(MONGO).then(async () => {
  const email = 'admin@canteen.com';

  const exists = await User.findOne({ email });
  if (exists) {
    console.log('Admin already exists');
    process.exit();
  }

  const hashed = await bcrypt.hash('123456', 10);
  await User.create({ name: 'Admin', email, password: hashed, isAdmin: true });

  console.log('Admin user created successfully');
  process.exit();
}).catch(err => { 
  console.error(err);
  process.exit(1);
});
