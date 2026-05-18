import React, { useState, useEffect } from 'react';

function App() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedArea, setSelectedArea] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    type: 'sale',
    bedrooms: '',
    bathrooms: '',
    location: '',
    description: '',
    amenities: ''
  });

  // Ibadan areas
  const ibadanAreas = [
    'All Areas',
    'Bodija',
    'Jericho',
    'Old Bodija',
    'Mokola',
    'Ring Road',
    'Challenge',
    'Akobo',
    'Ikolaba',
    'Agodi GRA',
    'Dugbe',
    'UI (University of Ibadan)',
    'Poly Road',
    'Oke-Bola',
    'Oluyole Estate',
    'Apata',
    'Monatan',
    'Sango',
    'Eleyele',
    'Orogun'
  ];

  useEffect(() => {
    fetchProperties();
    
    // Add scroll event listener for back to top button
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/properties');
      const data = await response.json();
      setProperties(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        alert('✅ Property added successfully in Ibadan!');
        setFormData({
          title: '',
          price: '',
          type: 'sale',
          bedrooms: '',
          bathrooms: '',
          location: '',
          description: '',
          amenities: ''
        });
        setShowAddForm(false);
        fetchProperties();
      }
    } catch (error) {
      console.error('Error adding property:', error);
      alert('❌ Error adding property');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProperties = properties.filter(property => {
    if (selectedType !== 'all' && property.type !== selectedType) return false;
    if (selectedArea !== 'all' && !property.location.toLowerCase().includes(selectedArea.toLowerCase())) return false;
    if (priceRange !== 'all') {
      const price = Number(property.price);
      if (priceRange === '0-50m' && price > 50000000) return false;
      if (priceRange === '50m-100m' && (price < 50000000 || price > 100000000)) return false;
      if (priceRange === '100m+' && price < 100000000) return false;
      if (priceRange === 'rent-0-500k' && price > 500000) return false;
      if (priceRange === 'rent-500k-1m' && (price < 500000 || price > 1000000)) return false;
      if (priceRange === 'rent-1m+' && price < 1000000) return false;
    }
    if (searchTerm && !property.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !property.location.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Property Modal Component
  const PropertyModal = ({ property, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50" style={{animation: 'fadeIn 0.3s ease-in-out'}} onClick={onClose}>
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" style={{animation: 'slideUp 0.3s ease-out'}} onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">{property.title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        <div className="p-6">
          <div className="mb-4 flex gap-2 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${property.type === 'sale' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
              {property.type === 'sale' ? 'For Sale' : 'For Rent'}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
              📍 Ibadan
            </span>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-4">
            ₦{Number(property.price).toLocaleString()}
            {property.type === 'rent' && <span className="text-base text-gray-500">/year</span>}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span>{property.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>{property.bedrooms || 0} beds | {property.bathrooms || 0} baths</span>
            </div>
          </div>
          {property.area && (
            <div className="mb-4">
              <span className="text-gray-600">📐 Area: {property.area} sqm</span>
            </div>
          )}
          {property.amenities && property.amenities.length > 0 && (
            <div className="border-t pt-4 mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((amenity, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">✓ {amenity}</span>
                ))}
              </div>
            </div>
          )}
          <div className="border-t pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Description</h4>
            <p className="text-gray-600">{property.description}</p>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-800 text-sm">📍 Located in {property.location}, Ibadan, Oyo State, Nigeria</p>
            <p className="text-blue-600 text-sm mt-1">Contact agent for viewing: +234 123 456 789</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Ibadan properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navigation Bar */}
      <nav className="bg-blue-600 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => setShowAddForm(false)}>
              <span className="text-2xl group-hover:scale-110 transition-transform">🏠</span>
              <span className="text-white font-bold text-xl hidden sm:inline">Ibadan Properties</span>
              <span className="text-white font-bold text-xl sm:hidden">IB Prop</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-4">
              <button 
                onClick={() => { setShowAddForm(false); setMobileMenuOpen(false); }}
                className={`text-white hover:bg-blue-700 px-4 py-2 rounded-lg transition ${!showAddForm ? 'bg-blue-700' : ''}`}
              >
                Home
              </button>
              <button 
                onClick={() => { setShowAddForm(false); setMobileMenuOpen(false); }}
                className="text-white hover:bg-blue-700 px-4 py-2 rounded-lg transition"
              >
                Properties
              </button>
              <button 
                onClick={() => { setShowAddForm(true); setMobileMenuOpen(false); }}
                className={`bg-white text-blue-600 px-5 py-2 rounded-lg hover:bg-gray-100 transition font-semibold ${showAddForm ? 'ring-2 ring-white' : ''}`}
              >
                + List Property
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2 hover:bg-blue-700 rounded-lg transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-blue-500" style={{animation: 'slideUp 0.3s ease-out'}}>
              <button 
                onClick={() => { setShowAddForm(false); setMobileMenuOpen(false); }}
                className="block w-full text-left text-white hover:bg-blue-700 px-4 py-3 rounded-lg transition"
              >
                🏠 Home
              </button>
              <button 
                onClick={() => { setShowAddForm(false); setMobileMenuOpen(false); }}
                className="block w-full text-left text-white hover:bg-blue-700 px-4 py-3 rounded-lg transition"
              >
                📋 Properties
              </button>
              <button 
                onClick={() => { setShowAddForm(true); setMobileMenuOpen(false); }}
                className="block w-full text-left bg-white text-blue-600 hover:bg-gray-100 px-4 py-3 rounded-lg transition font-semibold mt-2"
              >
                ➕ List Property
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Ibadan Specific */}
      {!showAddForm && (
        <div className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{animation: 'fadeIn 0.5s ease-in-out'}}>
              Find Your Dream Property in Ibadan
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto px-4">
              Discover the perfect home or investment property across Bodija, Jericho, Ring Road, Mokola, and other prime areas in Ibadan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowAddForm(false)}
                className="bg-white text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg"
              >
                Browse Properties →
              </button>
              <button 
                onClick={() => setShowAddForm(true)}
                className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
              >
                List Your Property
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search and Filters Section */}
        {!showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8" style={{animation: 'slideUp 0.3s ease-out'}}>
            {/* Search Bar */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="🔍 Search properties in Ibadan (e.g., Bodija, Jericho, Ring Road)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Properties</option>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Area in Ibadan</label>
                <select 
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {ibadanAreas.map(area => (
                    <option key={area} value={area === 'All Areas' ? 'all' : area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (₦)</label>
                <select 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Prices</option>
                  <option value="0-50m">₦0 - ₦50M</option>
                  <option value="50m-100m">₦50M - ₦100M</option>
                  <option value="100m+">₦100M+</option>
                  <option value="rent-0-500k">Rent: ₦0 - ₦500k/yr</option>
                  <option value="rent-500k-1m">Rent: ₦500k - ₦1M/yr</option>
                  <option value="rent-1m+">Rent: ₦1M+/yr</option>
                </select>
              </div>
              <div className="flex items-end">
                <button 
                  onClick={() => { setSelectedType('all'); setSelectedArea('all'); setPriceRange('all'); setSearchTerm(''); }}
                  className="w-full bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition"
                >
                  Reset Filters
                </button>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(selectedType !== 'all' || selectedArea !== 'all' || priceRange !== 'all' || searchTerm) && (
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-sm text-gray-600">Active filters:</span>
                {selectedType !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                    {selectedType === 'sale' ? 'For Sale' : 'For Rent'}
                    <button onClick={() => setSelectedType('all')} className="ml-1 hover:text-blue-900">×</button>
                  </span>
                )}
                {selectedArea !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">
                    📍 {selectedArea}
                    <button onClick={() => setSelectedArea('all')} className="ml-1 hover:text-green-900">×</button>
                  </span>
                )}
                {priceRange !== 'all' && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-700">
                    ₦ {priceRange}
                    <button onClick={() => setPriceRange('all')} className="ml-1 hover:text-purple-900">×</button>
                  </span>
                )}
                {searchTerm && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                    Search: {searchTerm}
                    <button onClick={() => setSearchTerm('')} className="ml-1 hover:text-orange-900">×</button>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Properties Grid */}
        {!showAddForm && (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  Properties in Ibadan
                  <span className="text-blue-600 text-base sm:text-lg ml-2">({filteredProperties.length})</span>
                </h2>
                <p className="text-sm text-gray-500 mt-1">📍 Ibadan, Oyo State, Nigeria</p>
              </div>
              <div className="text-sm text-gray-500">
                Showing {filteredProperties.length} of {properties.length} properties
              </div>
            </div>
            
            {filteredProperties.length === 0 ? (
              <div className="text-center py-12 sm:py-16 bg-white rounded-lg">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-500 text-base sm:text-lg">No properties found in Ibadan matching your criteria</p>
                <button 
                  onClick={() => { setSelectedType('all'); setSelectedArea('all'); setPriceRange('all'); setSearchTerm(''); }}
                  className="mt-4 text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                {filteredProperties.map((property) => (
                  <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer" onClick={() => { setSelectedProperty(property); setShowModal(true); }}>
                    <div className="relative h-40 sm:h-48 bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden">
                      <div className="absolute top-3 right-3 z-10">
                        <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${property.type === 'sale' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                          {property.type === 'sale' ? 'For Sale' : 'For Rent'}
                        </span>
                      </div>
                      <div className="absolute top-3 left-3 z-10">
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          📍 Ibadan
                        </span>
                      </div>
                      <div className="w-full h-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="text-5xl sm:text-6xl">🏠</span>
                      </div>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 hover:text-blue-600 transition truncate">
                        {property.title}
                      </h3>
                      <p className="text-xl sm:text-2xl font-bold text-blue-600 mt-2">
                        ₦{Number(property.price).toLocaleString()}
                        {property.type === 'rent' && <span className="text-xs sm:text-sm text-gray-500">/year</span>}
                      </p>
                      <div className="flex items-center text-gray-600 mt-2 text-sm">
                        <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        <span className="truncate">{property.location}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                          <span>{property.bedrooms || 0}</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 4h12M6 12h12M6 16h8" />
                          </svg>
                          <span>{property.bathrooms || 0}</span>
                        </div>
                        {property.area && (
                          <div className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm2 4h12M6 12h12M6 16h8" />
                            </svg>
                            <span>{property.area} sqm</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Add Property Form - Ibadan Specific */}
        {showAddForm && (
          <div className="max-w-2xl mx-auto" style={{animation: 'slideUp 0.3s ease-out'}}>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 sm:px-6 py-4">
                <h2 className="text-xl sm:text-2xl font-bold">List Your Property in Ibadan</h2>
                <p className="text-blue-100 text-sm sm:text-base">Fill in the details to list your property in Ibadan</p>
              </div>
              <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Property Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                    placeholder="e.g., Luxury Villa in Bodija, Ibadan"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Describe your property in Ibadan..."
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₦) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      required
                      placeholder="Enter price in Naira"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Property Type *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    >
                      <option value="sale">For Sale</option>
                      <option value="rent">For Rent</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                    <input
                      type="number"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Number of bedrooms"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                    <input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Number of bathrooms"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location in Ibadan *</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                  >
                    <option value="">Select area in Ibadan</option>
                    {ibadanAreas.filter(area => area !== 'All Areas').map(area => (
                      <option key={area} value={area}>{area}, Ibadan</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Amenities (comma-separated)</label>
                  <input
                    type="text"
                    name="amenities"
                    value={formData.amenities}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="e.g., Generator, Parking, CCTV"
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 flex-1">
                    List Property in Ibadan
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowAddForm(false)}
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-all duration-200 flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Property Details Modal */}
      {showModal && selectedProperty && (
        <PropertyModal property={selectedProperty} onClose={() => { setShowModal(false); setSelectedProperty(null); }} />
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition transform hover:scale-110 z-30"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 sm:mt-16 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-4">
            <span className="text-sm">🏠 Ibadan Properties</span>
            <span className="text-sm">📍 Bodija, Ibadan, Oyo State</span>
            <span className="text-sm">📞 +234 (0) 123 456 789</span>
            <span className="text-sm">✉️ info@ibadanproperties.com</span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm">&copy; 2024 Ibadan Properties. All rights reserved.</p>
          <p className="text-gray-500 text-xs mt-2">Find your dream home in the heart of Ibadan, Nigeria</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default App;