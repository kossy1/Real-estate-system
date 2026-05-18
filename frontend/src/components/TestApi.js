import React, { useState, useEffect } from 'react';
import { Button, Typography, Paper, Box } from '@mui/material';
import api from '../services/api';

function TestAPI() {
  const [properties, setProperties] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const testGetProperties = async () => {
    setLoading(true);
    try {
      const response = await api.get('/properties');
      setProperties(response.data);
      setMessage(`✅ Success! Found ${response.data.length} properties`);
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
      console.error(error);
    }
    setLoading(false);
  };

  const testRegister = async () => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', {
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'password123'
      });
      setMessage(`✅ Registration successful! Welcome ${response.data.user.name}`);
      localStorage.setItem('token', response.data.token);
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
      console.error(error);
    }
    setLoading(false);
  };

  const testAddProperty = async () => {
    setLoading(true);
    try {
      const newProperty = {
        title: "Test Property",
        description: "This is a test property",
        price: 100000,
        type: "sale",
        propertyType: "apartment",
        bedrooms: 2,
        bathrooms: 1,
        area: 800,
        location: {
          city: "Test City",
          state: "TS"
        }
      };
      const response = await api.post('/properties', newProperty);
      setMessage(`✅ Property added! ID: ${response.data.id}`);
      testGetProperties(); // Refresh the list
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    testGetProperties();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          API Test Dashboard
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          Status: {loading ? 'Testing...' : 'Ready'}
        </Typography>
        {message && (
          <Typography color="primary" sx={{ mt: 2, mb: 2 }}>
            {message}
          </Typography>
        )}
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button variant="contained" onClick={testGetProperties} disabled={loading}>
            Test GET Properties
          </Button>
          <Button variant="contained" onClick={testRegister} disabled={loading}>
            Test Register
          </Button>
          <Button variant="contained" onClick={testAddProperty} disabled={loading}>
            Test Add Property
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Properties List ({properties.length})
        </Typography>
        {properties.map(property => (
          <Box key={property.id} sx={{ border: '1px solid #ddd', p: 2, mb: 2, borderRadius: 1 }}>
            <Typography variant="h6">{property.title}</Typography>
            <Typography>Price: ${property.price}</Typography>
            <Typography>Location: {property.location?.city}, {property.location?.state}</Typography>
            <Typography>Bedrooms: {property.bedrooms} | Bathrooms: {property.bathrooms}</Typography>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

export default TestAPI;