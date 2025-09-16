const brandRepository = require('../repositories/brands');

// BRANDS
async function getAllBrand(req, res) {
    try {
        const brands = await brandRepository.getAllBrand();
        res.status(200).json(brands);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getBrandById(req, res) {
    try {
        const id = req.params.id;
        const brand = await brandRepository.getBrandById(id);
        if (!brand) {
            return res.status(404).json({ message: "Brand not found" });
        }
        res.status(200).json(brand);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function createBrand(req, res) {
    try {
        const data = await brandRepository.createBrand(req.body.name);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function updateBrand(req, res) {
    const id = req.params.id;
    const data = req.body;
    try {
        const updatedBrand = await brandRepository.updateBrand(id, data);
        res.status(200).json(updatedBrand);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function deleteBrand(req, res) {
    const id = req.params.id;
    try {
        await brandRepository.deleteBrand(id);
        res.status(200).json({ message: "Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllBrand,
    getBrandById,
    createBrand,
    updateBrand,
    deleteBrand
};
