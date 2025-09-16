const categoryRepository = require('../repositories/categories');

// CATEGORIES
async function getAllCategories(req, res) {
    try {
        const categories = await categoryRepository.getAllCategories();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getCategoryById(req, res) {
    try {
        const id = req.params.id;
        const category = await categoryRepository.getCategoryById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function createCategory(req, res) {
    try {
        const data = await categoryRepository.createCategory(req.body.name);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function updateCategory(req, res) {
    const id = req.params.id;
    const data = req.body;
    try {
        const updatedCategory = await categoryRepository.updateCategory(id, data);
        res.status(200).json(updatedCategory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function deleteCategory(req, res) {
    const id = req.params.id;
    try {
        await categoryRepository.deleteCategory(id);
        res.status(200).json({ message: "Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
