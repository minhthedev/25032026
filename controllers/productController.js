const Product = require('../models/Product');
const Inventory = require('../models/Inventory');

exports.createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;
    
    // 1. Tạo Product
    const newProduct = await Product.create({ name, price });

    // 2. Tạo Inventory mặc định tương ứng với Product 
    const newInventory = await Inventory.create({
      productId: newProduct.id,
      stock: 0,
      reserved: 0,
      soldCount: 0
    });

    res.status(201).json({ message: 'Thành công', product: newProduct, inventory: newInventory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
