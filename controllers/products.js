const productRepository = require('../repositories/products');

//products
//get
async function getAllProducts(req, res) {
    try {
        const products = await productRepository.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


async function getProductById(req, res) {
    try {
        const id = req.params.id;
        const product = await productRepository.getProductById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//post
async function createProduct(req, res) {
    try {
        const data = await productRepository.createProduct(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
//patch
async function updateProduct(req, res) {
   const id=req.params.id;
           const data=req.body;
           try{
              const updatedProduct=await productRepository.updateProduct(id,data)
               res.status(200).json(updatedProduct);
           }
           catch(error){
               res.status(500).json({message:error.message});
           }
        }
//delete
      async function deleteProduct(req,res)
      {
          const id=req.params.id;
              try{
                 await productRepository.deleteProduct(id);
                  res.status(200).json({message:"Deleted Succesfully"})
              }
              catch (error){
                  res.status(500).json({message:error.message})
              }
      }


module.exports = {
    getAllProducts,
     getProductById,
    createProduct,
    updateProduct,
    deleteProduct,


};
