const Product = require("../models/productModel");
const Order = require("../models/ordreModel")

const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find()
        res.status(200).json({ allProducts })
    } catch (error) {
        res.status(500).json({ message: "error fetching products" })
    }
}

const addProducts = async (req, res) => {
    try {

        const { productName, price, description, category } = req.body;

        const newProduct = new Product({
            productName,
            price,
            description,
            image: req.file.path,
            category
        })

        const product = await newProduct.save()

        res.status(201).json(product)
    } catch (error) {
        res.status(500).json({ message: "error adding product" })
    }
}

const getCategories = async (req, res) => {
    try {

        const categories = await Product.distinct("category");

        res.json({
            categories
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching categories"
        });
    }
};

const createOrder = async (req, res) => {

    try {

        const { items, subtotal, tax, total } = req.body;

        const order = new Order({
            items,
            subtotal,
            tax,
            total
        });

        const savedOrder = await order.save();

        res.status(201).json(savedOrder);

    } catch (error) {

        res.status(500).json({
            message: "Failed to create order",
            error: error.message
        });

    }

};
module.exports = {
    getProducts,
    addProducts,
    getCategories,
    createOrder
}