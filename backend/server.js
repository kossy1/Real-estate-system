const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Ibadan-specific property data
let properties = [
  {
    id: 1,
    title: "Luxury Duplex in Bodija",
    description: "Beautiful 4-bedroom duplex with modern amenities in the heart of Bodija, Ibadan. Features include CCTV, backup generator, and spacious compound.",
    price: 85000000,
    type: "sale",
    bedrooms: 4,
    bathrooms: 4,
    area: 350,
    location: "Bodija, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Generator", "CCTV", "Parking", "Wall Fence"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 2,
    title: "Modern Apartment in Jericho",
    description: "Contemporary 3-bedroom apartment in Jericho, Ibadan. Close to schools, hospitals, and shopping malls.",
    price: 45000000,
    type: "sale",
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    location: "Jericho, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Parking", "Water Heater", "Intercom"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 3,
    title: "Executive 5-Bedroom in Old Bodija",
    description: "Spacious executive home in Old Bodija with servant quarters, large garden, and swimming pool.",
    price: 120000000,
    type: "sale",
    bedrooms: 5,
    bathrooms: 5,
    area: 500,
    location: "Old Bodija, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Pool", "Garden", "Servant Quarters", "Generator"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 4,
    title: "2-Bedroom Flat in Mokola",
    description: "Well-furnished 2-bedroom flat in Mokola, Ibadan. Perfect for small families or couples.",
    price: 18000000,
    type: "sale",
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    location: "Mokola, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Water Supply", "Security", "Waste Disposal"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 5,
    title: "3-Bedroom Flat for Rent in Ring Road",
    description: "Spacious 3-bedroom flat available for rent at Ring Road, Ibadan. Close to major markets and transport links.",
    price: 1200000,
    type: "rent",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    location: "Ring Road, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Kitchen", "Living Room", "Parking"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 6,
    title: "Studio Apartment in Challenge",
    description: "Cozy studio apartment in Challenge area, Ibadan. Ideal for students or young professionals.",
    price: 350000,
    type: "rent",
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    location: "Challenge, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Basic Furniture", "Water", "Security"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 7,
    title: "Land for Sale in Akobo",
    description: "Prime land located in Akobo, Ibadan. Perfect for residential or commercial development.",
    price: 25000000,
    type: "sale",
    bedrooms: 0,
    bathrooms: 0,
    area: 600,
    location: "Akobo, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Good Drainage", "Road Access", "Survey Plan"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 8,
    title: "4-Bedroom Bungalow in Ikolaba",
    description: "Beautiful 4-bedroom bungalow in Ikolaba, Ibadan with large compound and garden.",
    price: 65000000,
    type: "sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    location: "Ikolaba, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Garden", "Parking", "Fence", "Gate"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 9,
    title: "2-Bedroom Flat in Agodi GRA",
    description: "Executive 2-bedroom flat in Agodi GRA, Ibadan. Secure neighborhood with good roads.",
    price: 800000,
    type: "rent",
    bedrooms: 2,
    bathrooms: 2,
    area: 100,
    location: "Agodi GRA, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["24/7 Security", "Parking", "Waste Management"],
    status: "available",
    createdAt: new Date()
  },
  {
    id: 10,
    title: "Commercial Space in Dugbe",
    description: "Prime commercial space in Dugbe market area, Ibadan. High foot traffic, perfect for business.",
    price: 1500000,
    type: "rent",
    bedrooms: 0,
    bathrooms: 1,
    area: 75,
    location: "Dugbe, Ibadan",
    city: "Ibadan",
    state: "Oyo",
    amenities: ["Shop Front", "Security", "Parking"],
    status: "available",
    createdAt: new Date()
  }
];

let users = [];

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Ibadan Real Estate API is running!', 
    version: '1.0.0',
    city: 'Ibadan, Oyo State, Nigeria',
    endpoints: {
      properties: '/api/properties',
      propertyDetail: '/api/properties/:id',
      addProperty: 'POST /api/properties',
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login'
    }
  });
});

// Get all properties
app.get('/api/properties', (req, res) => {
  res.json(properties);
});

// Get single property
app.get('/api/properties/:id', (req, res) => {
  const property = properties.find(p => p.id == req.params.id);
  if (!property) {
    return res.status(404).json({ message: 'Property not found in Ibadan' });
  }
  res.json(property);
});

// Add new property
app.post('/api/properties', (req, res) => {
  const newProperty = {
    id: properties.length + 1,
    ...req.body,
    city: 'Ibadan',
    state: 'Oyo',
    createdAt: new Date(),
    status: 'available'
  };
  properties.push(newProperty);
  res.status(201).json(newProperty);
});

// Update property
app.put('/api/properties/:id', (req, res) => {
  const index = properties.findIndex(p => p.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Property not found' });
  }
  properties[index] = { ...properties[index], ...req.body };
  res.json(properties[index]);
});

// Delete property
app.delete('/api/properties/:id', (req, res) => {
  const index = properties.findIndex(p => p.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Property not found' });
  }
  properties.splice(index, 1);
  res.json({ message: 'Property deleted successfully' });
});

// Register user
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone } = req.body;
  
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    phone,
    role: 'user',
    city: 'Ibadan',
    createdAt: new Date()
  };
  
  users.push(newUser);
  
  const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
  
  res.status(201).json({
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, city: newUser.city }
  });
});

// Login user
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  
  const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
  
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, city: user.city }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`🏠 IBADAN Real Estate API Server`);
  console.log(`========================================`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📍 City: Ibadan, Oyo State, Nigeria`);
  console.log(`📋 API Endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/`);
  console.log(`   GET  http://localhost:${PORT}/api/properties`);
  console.log(`   POST http://localhost:${PORT}/api/properties`);
  console.log(`   POST http://localhost:${PORT}/api/auth/register`);
  console.log(`   POST http://localhost:${PORT}/api/auth/login`);
  console.log(`========================================`);
  console.log(`💡 ${properties.length} Ibadan properties loaded`);
  console.log(`💡 Popular areas: Bodija, Jericho, Ring Road, Mokola, Dugbe, Akobo`);
  console.log(`💡 Press Ctrl+C to stop the server\n`);
});