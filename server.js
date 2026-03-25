const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const productRoutes = require('./routes/productRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');

const sequelize = require('./models/db');
require('./models/Inventory'); // Đảm bảo model được nạp để đồng bộ

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Kết nối với Laragon MySQL
sequelize.sync({ alter: true }) // Tạo bảng nếu chưa có, cập nhật scheme nếu đổi
  .then(() => {
    console.log('✅ Connected to Laragon MySQL (inventory_db) successful!');
  })
  .catch(err => {
    console.error('❌ database Sync Error:', err.message);
    console.log('⚠️ Hãy chắc chắn bạn đã chạy Database MySQL trong Laragon và tạo một database tên là "inventory_db"!');
  });

// Swagger definitions
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Inventory & Product API (MySQL - Laragon)',
      version: '1.0.0',
      description: 'API phục vụ quản lý Inventory kết nối với db Laragon MySQL qua Sequelize'
    },
    servers: [{ url: 'http://localhost:3000' }]
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/products', productRoutes);
app.use('/api/inventories', inventoryRoutes);

app.listen(3000, () => {
  console.log(`🚀 Server running on http://localhost:3000`);
  console.log(`📖 Swagger API Docs available at http://localhost:3000/api-docs`);
});
