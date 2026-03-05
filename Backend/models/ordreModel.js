const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({

  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },

  productName: String,

  price: Number,

  qty: Number

});

const orderSchema = new mongoose.Schema({

  items: [orderItemSchema],

  subtotal: Number,

  tax: Number,

  total: Number,

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Order", orderSchema);