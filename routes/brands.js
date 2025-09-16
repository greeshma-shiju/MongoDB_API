const express = require('express');
const brandControllers = require('../controllers/brands');
const router = express.Router();

router.get('/', brandControllers.getAllBrand);
router.get('/:id', brandControllers.getBrandById);
router.post('/', brandControllers.createBrand);
router.patch('/:id', brandControllers.updateBrand);
router.delete('/:id', brandControllers.deleteBrand);

module.exports = router;
