const Inventory = require('../models/Inventory');
const Product = require('../models/Product');

// Lấy tất cả inventory (có join với product)
exports.getAllInventories = async (req, res) => {
  try {
    const inventories = await Inventory.findAll({
      include: [Product]
    });
    res.status(200).json(inventories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy inventory theo ID (có join với product)
exports.getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findByPk(req.params.id, {
      include: [Product]
    });
    if (!inventory) return res.status(404).json({ message: 'Not found' });
    res.status(200).json(inventory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Thêm stock (Add_stock)
exports.addStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    let productId = product; // để tương thích
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity phải > 0' });

    const inventory = await Inventory.findOne({ where: { productId } });
    if (!inventory) return res.status(404).json({ message: 'Inventory không tìm thấy' });

    inventory.stock += quantity;
    await inventory.save();
    
    res.status(200).json({ message: 'Stock added', inventory });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// Giảm stock (Remove_stock)
exports.removeStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    let productId = product;
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity phải > 0' });

    const inventory = await Inventory.findOne({ where: { productId } });
    if (!inventory) return res.status(404).json({ message: 'Inventory không tìm thấy' });

    if (inventory.stock < quantity) throw new Error('Not enough stock');
    
    inventory.stock -= quantity;
    await inventory.save();
    
    res.status(200).json({ message: 'Stock removed', inventory });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// Reserve: giảm stock, tăng reserved
exports.reservation = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    let productId = product;
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity phải > 0' });

    const inventory = await Inventory.findOne({ where: { productId } });
    if (!inventory) return res.status(404).json({ message: 'Inventory không tìm thấy' });

    if (inventory.stock < quantity) throw new Error('Not enough stock to reserve');
    
    inventory.stock -= quantity;
    inventory.reserved += quantity;
    await inventory.save();
    
    res.status(200).json({ message: 'Reserved successfully', inventory });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// Sold: giảm reserved, tăng soldCount
exports.sold = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    let productId = product;
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity phải > 0' });

    const inventory = await Inventory.findOne({ where: { productId } });
    if (!inventory) return res.status(404).json({ message: 'Inventory không tìm thấy' });

    if (inventory.reserved < quantity) throw new Error('Not enough reserved stock to sell');
    
    inventory.reserved -= quantity;
    inventory.soldCount += quantity;
    await inventory.save();
    
    res.status(200).json({ message: 'Sold successfully', inventory });
  } catch (error) { res.status(500).json({ message: error.message }); }
};
