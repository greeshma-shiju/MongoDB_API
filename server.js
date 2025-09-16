const express = require('express');
const mongoose=require('mongoose');
const customerRoutes=require('./routes/customers');
const productsRoutes=require('./routes/products');
const brandRoutes = require('./routes/brands');           
const categoryRoutes = require('./routes/categories');   
const orderRoutes = require('./routes/orders');


require('dotenv').config();
const PORT=process.env.PORT||3000;
const DB_CONN_STRING=process.env.DATABASE_URL;
const app=express();
mongoose.connect(DB_CONN_STRING);
const database=mongoose.connection;
database.on('error',(error)=>{
    console.log('DB Error:',error);
});
database.once('connected',()=>{
    console.log('Database connected succesfully')
});

app.use(express.json());
app.use('/api/customers',customerRoutes);
app.use('/api/products',productsRoutes);
app.use('/api/brands', brandRoutes);           
app.use('/api/categories', categoryRoutes);    
app.use('/api/orders', orderRoutes);

app.listen(PORT,()=>{
    console.log("server is waiting for request.PORT:",PORT);
})