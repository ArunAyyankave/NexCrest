require("dotenv").config()
const express = require("express");
const mongoose = require("mongoose")
const app = express();
const cors = require("cors");
app.use(cors());
mongoose.connect(process.env.MONGO_URI);

app.use(express.json())
app.use("/uploads", express.static("uploads"));

app.get("/",(req,res)=>{
    res.send("server running..")
})

const productRoutes = require("./routes/productRoutes")
app.use("/api",productRoutes);

app.listen(process.env.PORT,()=>{
    console.log("Server running...");
})