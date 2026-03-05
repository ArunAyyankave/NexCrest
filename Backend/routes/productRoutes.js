const express = require("express");
const productController = require("../controllers/productController")
productRouter = express.Router();
const upload = require("../middlewares/multer.js")

productRouter.post("/addProduct",upload.single("image"),productController.addProducts)
productRouter.get("/products",productController.getProducts)
productRouter.get("/categories", productController.getCategories);
productRouter.post("/orders", productController.createOrder)

module.exports = productRouter