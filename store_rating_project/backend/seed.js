const { sequelize, User } = require('./models');
const bcrypt = require('bcrypt');

async function seed() {
  await sequelize.sync({ alter: true });
  const hash = await bcrypt.hash('Admin@1234', 10);
  const exists = await User.findOne({ where: { email: 'admin@example.com' }});
  if (!exists) {
    await User.create({ name: 'Admin User Seed', email: 'admin@example.com', password: hash, role: 'ADMIN' });
    console.log('Admin created: admin@example.com / Admin@1234');
  } else {
    console.log('Admin already exists');
  }
  process.exit(0);
}
seed();
