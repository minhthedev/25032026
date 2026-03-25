const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

/**
 * @swagger
 * components:
 *   schemas:
 *     StockUpdate:
 *       type: object
 *       required:
 *         - product
 *         - quantity
 *       properties:
 *         product:
 *           type: integer
 *           description: ID của Product reference (thay cho ObjectID)
 *         quantity:
 *           type: number
 *           description: Số lượng
 */

/**
 * @swagger
 * /api/inventories:
 *   get:
 *     summary: Lấy tất cả inventory và join với product
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/', inventoryController.getAllInventories);

/**
 * @swagger
 * /api/inventories/{id}:
 *   get:
 *     summary: Lấy 1 inventory theo ID (join product)
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: OK
 */
router.get('/:id', inventoryController.getInventoryById);

/**
 * @swagger
 * /api/inventories/add_stock:
 *   post:
 *     summary: Tăng stock
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdate'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/add_stock', inventoryController.addStock);

/**
 * @swagger
 * /api/inventories/remove_stock:
 *   post:
 *     summary: Giảm stock
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdate'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/remove_stock', inventoryController.removeStock);

/**
 * @swagger
 * /api/inventories/reservation:
 *   post:
 *     summary: Giảm stock, tăng reserved
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdate'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/reservation', inventoryController.reservation);

/**
 * @swagger
 * /api/inventories/sold:
 *   post:
 *     summary: Giảm reserved, tăng soldCount
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdate'
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/sold', inventoryController.sold);

module.exports = router;
