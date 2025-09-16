const Category  = require('../models/category');

// Get all categories
async function getAllCategories() {
    return Category.find();
}

// Get category by ID
async function getCategoryById(id) {
    return Category.findById(id);
}

// Create category
async function createCategory(name) {
    const newCategory = new Category({ name });
    return await newCategory.save();
}

// Update category
async function updateCategory(id, data) {
    await Category.findByIdAndUpdate(id, data);
    return Category.findById(id);
}

// Delete category
async function deleteCategory(id) {
    return Category.findByIdAndDelete(id);
}

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
