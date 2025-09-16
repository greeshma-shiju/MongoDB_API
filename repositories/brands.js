const  Brand  = require('../models/brand');

// Get all brands
async function getAllBrand() {
    return Brand.find();
}

// Get brand by ID
async function getBrandById(id) {
    return Brand.findById(id);
}

// Create brand
async function createBrand(name) {
    const newBrand = new Brand({ name });
    return await newBrand.save();
}

// Update brand
async function updateBrand(id, data) {
    await Brand.findByIdAndUpdate(id, data);
    return Brand.findById(id);
}

// Delete brand
async function deleteBrand(id) {
    return Brand.findByIdAndDelete(id);
}

module.exports = {
    getAllBrand,
    getBrandById,
    createBrand,
    updateBrand,
    deleteBrand
};
