import Product from "../models/Product.js";

class ProductController {

  async CreateProduct(req, res) {
    try {
      const {
        brand, model, title, description, price, quantity,
        storage, color, screen, camera, battery, os, cpu, ram, category
      } = req.body;
  
      const newProduct = await Product.create({
        brand, model, title, description, price, quantity, storage, color,
        Category: category,               
        specs: { screen, camera, battery, os, cpu, ram }
      });
  
      res.status(201).json(newProduct);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при добавлении товара: " + err.message });
    }
  }
  
  async GetAllProducts(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товаров: " + err.message });
    }
  }

  async GetProductById(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json(product);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при получении товара: " + err.message });
    }
  }


  async UpdateProduct(req, res) {
    try {
      const {
        brand, model, title, description, price, quantity,
        storage, color, screen, camera, battery, os, cpu, ram
      } = req.body;

      const updated = await Product.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            brand, model, title, description, price, quantity, storage, color,
            specs: { screen, camera, battery, os, cpu, ram }
          }
        },
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "Товар не найден" });
      }

      res.status(200).json(updated);
    } catch (err) {
      res.status(500).json({ message: "Ошибка при обновлении товара: " + err.message });
    }
  }

  
  async DeleteProduct(req, res) {
    try {
      const deleted = await Product.findByIdAndDelete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Товар не найден" });
      }
      res.status(200).json({ message: "Товар удалён", product: deleted });
    } catch (err) {
      res.status(500).json({ message: "Ошибка при удалении товара: " + err.message });
    }
  }
}

export default new ProductController();