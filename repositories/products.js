const  Product = require('../models/product');
//products
async function getAllProducts() {
    const products=Product.find().populate(['category', 'brand']);
     return products;
}
//get by id
async function getProductById(id){
   const product= await Product.findById(id).populate(['brand', 'category']); 
   return product;
}
//post
    async function createProduct(data) {
        const newProduct = new Product({
        title: data.title,
        price: data.price,
        offerPrice: data.offerPrice,
        category: data.category,
        brand: data.brand
    });
    const savedata= await newProduct.save();
    return savedata;
    
}

//patch
async function updateProduct(id, data) {
   const result=await Product.findByIdAndUpdate(id,data);
    const updateData=await Product.findById(id)
    return updateData;
}

async function deleteProduct(id){
 const result=await Product.findByIdAndDelete(id);
 return result;
}





module.exports = {
    getAllProducts,
    getProductById,
     createProduct,
     updateProduct,
     deleteProduct,


};
