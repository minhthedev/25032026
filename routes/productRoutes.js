const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - price
 *       properties:
 *         name:
 *           type: string
 *           description: Tên sản phẩm
 *         price:
 *           type: number
 *           description: Giá sản phẩm
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Tạo Product mới (và tự động tạo Inventory tương ứng)
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product và Inventory được tạo thành công
 */
router.post('/', productController.createProduct);

module.exports = router;
