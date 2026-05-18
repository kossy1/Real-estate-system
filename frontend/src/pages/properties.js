import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Pagination,
} from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Properties() {
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    city: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/properties?${queryParams}`);
      setProperties(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Filters */}
      <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Type</InputLabel>
          <Select name="type" value={filters.type} onChange={handleFilterChange} label="Type">
            <MenuItem value="">All</MenuItem>
            <MenuItem value="sale">For Sale</MenuItem>
            <MenuItem value="rent">For Rent</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Property Type</InputLabel>
          <Select name="propertyType" value={filters.propertyType} onChange={handleFilterChange} label="Property Type">
            <MenuItem value="">All</MenuItem>
            <MenuItem value="apartment">Apartment</MenuItem>
            <MenuItem value="house">House</MenuItem>
            <MenuItem value="commercial">Commercial</MenuItem>
          </Select>
        </FormControl>

        <TextField label="Min Price" name="minPrice" type="number" value={filters.minPrice} onChange={handleFilterChange} />
        <TextField label="Max Price" name="maxPrice" type="number" value={filters.maxPrice} onChange={handleFilterChange} />
        <TextField label="City" name="city" value={filters.city} onChange={handleFilterChange} />
      </Box>

      {/* Properties Grid */}
      <Grid container spacing={4}>
        {properties.map((property) => (
          <Grid item key={property._id} xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={property.images?.[0] || 'https://via.placeholder.com/300'}
                alt={property.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  ${property.price.toLocaleString()}
                </Typography>
                <Typography gutterBottom variant="h6" component="h3">
                  {property.title}
                </Typography>
                <Typography>
                  {property.bedrooms} beds | {property.bathrooms} baths | {property.area} sqft
                </Typography>
                <Typography color="text.secondary">
                  {property.location.city}, {property.location.state}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  component={Link}
                  to={`/properties/${property._id}`}
                  size="small"
                  color="primary"
                  fullWidth
                  variant="contained"
                >
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Properties;