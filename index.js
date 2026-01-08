const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');   
const connectDB = require('./dbConnection/db.js');
const productRoutes = require('./routes/productRoutes.js');
const cartRoutes = require('./routes/cartRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDB();

app.use ('/api/product' , productRoutes);
app.use ('/api/cart' , cartRoutes);
app.use ('/api/user' , userRoutes);

app.listen(process.env.PORT || 3000,() => {
    console.log(`Server is running on port ${process.env.PORT}`);
})