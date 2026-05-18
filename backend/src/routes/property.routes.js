const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/property.controller');
const { authMiddleware, isAgent } = require('../middleware/auth');

router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyById);
router.post('/', authMiddleware, isAgent, propertyController.createProperty);
router.put('/:id', authMiddleware, isAgent, propertyController.updateProperty);
router.delete('/:id', authMiddleware, isAgent, propertyController.deleteProperty);

module.exports = router;