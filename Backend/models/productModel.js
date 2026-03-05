const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName:{
        type:String
    },
    price:{
        type:Number
    },
    description:{
        type:String
    },
    image:{
        type:String
    },
    category:{
        type:String
    }
})

module.exports = mongoose.model("Product",productSchema)