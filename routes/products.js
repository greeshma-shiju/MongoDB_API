const express =require('express');
const{ Category, Brand,Product }=require('../models/product')
const productControllers = require('../controllers/products');
const router=express.Router();
 


 

// router.get('/brands', productControllers.getAllBrand);
// router.get('/brands/:id', productControllers.getBrandById);
// router.post('/brands', productControllers.createBrand);
// router.patch('/brands/:id', productControllers.updateBrand);
// router.delete('/brands/:id',productControllers.deleteBrand);

// CATEGORIES routes
// router.get('/categories', productControllers.getAllCategories);
// router.get('/categories/:id', productControllers.getCategoryById);
// router.post('/categories', productControllers.createCategory);
// router.patch('/categories/:id', productControllers.updateCategory);
// router.delete('/categories/:id',productControllers.deleteCategory);
// PRODUCTS routes
router.get('/', productControllers.getAllProducts);           // GET /products
router.post('/', productControllers.createProduct);           // POST /products
router.get('/:id', productControllers.getProductById);        // GET /products/:id (MUST be last in this group)
router.patch('/:id', productControllers.updateProduct);       // PATCH /products/:id (after the more specific routes)
router.delete('/:id', productControllers.deleteProduct);


module.exports=router;


