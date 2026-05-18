const Property = require('../models/Property');

exports.createProperty = async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      agent: req.user.id,
    };
    
    const property = new Property(propertyData);
    await property.save();
    
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllProperties = async (req, res) => {
  try {
    const { type, propertyType, minPrice, maxPrice, city, bedrooms } = req.query;
    const query = {};
    
    if (type) query.type = type;
    if (propertyType) query.propertyType = propertyType;
    if (city) query['location.city'] = city;
    if (bedrooms) query.bedrooms = bedrooms;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    const properties = await Property.find(query)
      .populate('agent', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('agent', 'name email phone');
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    res.json({ message: 'Property deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};