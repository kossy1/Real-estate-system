import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function AddProperty() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    type: 'sale',
    propertyType: 'apartment',
    bedrooms: '',
    bathrooms: '',
    area: '',
    location: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
    },
    amenities: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: { ...formData[parent], [child]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/properties', formData);
      navigate('/properties');
    } catch (err) {
      console.error('Error adding property:', err);
      alert('Failed to add property');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Add New Property
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select name="type" value={formData.type} onChange={handleChange} label="Type">
                  <MenuItem value="sale">For Sale</MenuItem>
                  <MenuItem value="rent">For Rent</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Property Type</InputLabel>
                <Select name="propertyType" value={formData.propertyType} onChange={handleChange} label="Property Type">
                  <MenuItem value="apartment">Apartment</MenuItem>
                  <MenuItem value="house">House</MenuItem>
                  <MenuItem value="commercial">Commercial</MenuItem>
                  <MenuItem value="land">Land</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="Bedrooms" name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="Bathrooms" name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="Area (sqft)" name="area" type="number" value={formData.area} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6">Location</Typography>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Address" name="location.address" value={formData.location.address} onChange={handleChange} />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="City" name="location.city" value={formData.location.city} onChange={handleChange} required />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="State" name="location.state" value={formData.location.state} onChange={handleChange} required />
            </Grid>
            <Grid item xs={4}>
              <TextField fullWidth label="ZIP Code" name="location.zipCode" value={formData.location.zipCode} onChange={handleChange} />
            </Grid>
          </Grid>
          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Add Property
            </Button>
            <Button variant="outlined" onClick={() => navigate('/properties')}>
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default AddProperty;