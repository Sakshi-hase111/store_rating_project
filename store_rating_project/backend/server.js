const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const storeRoutes = require('./routes/stores');
const { optionalAuth } = require('./middlewares/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/stores', optionalAuth, storeRoutes);

sequelize.sync({ alter: true }).then(() => {
  console.log('DB synced');
  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log('Server running on', port));
}).catch(err => console.error(err));
