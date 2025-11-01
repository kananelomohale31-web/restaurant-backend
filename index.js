const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Configure CORS
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// External API configuration
const YELP_API_KEY = process.env.YELP_API_KEY;
const YELP_API_BASE_URL = 'https://api.yelp.com/v3/businesses';

// Check if we have a valid Yelp API key
const hasValidYelpKey = YELP_API_KEY && YELP_API_KEY !== 'mock_key' && YELP_API_KEY.length > 10;

// Mock data for restaurants
const mockRestaurants = [
    {
      id: '1',
      name: 'The Italian Place',
      image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      rating: 4.5,
      review_count: 150,
      location: {
        display_address: ['123 Main St', 'New York, NY 10001']
      }
    },
    {
      id: '2',
      name: 'Sushi Paradise',
      image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      rating: 4.0,
      review_count: 120,
      location: {
        display_address: ['456 Elm St', 'New York, NY 10002']
      }
    },
    {
      id: '3',
      name: 'Burger Haven',
      image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      rating: 4.2,
      review_count: 200,
      location: {
        display_address: ['789 Oak St', 'New York, NY 10003']
      }
    },
    {
      id: '4',
      name: 'Pizza Corner',
      image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      rating: 4.7,
      review_count: 180,
      location: {
        display_address: ['321 Pine St', 'New York, NY 10004']
      }
    },
    {
      id: '5',
      name: 'Mexican Fiesta',
      image_url: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac59?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      rating: 4.3,
      review_count: 90,
      location: {
        display_address: ['654 Maple St', 'New York, NY 10005']
      }
    }
  ];
  
  // Mock data for a single restaurant
  const getMockRestaurant = (id) => {
    const restaurants = {
      '1': {
        id: '1',
        name: 'The Italian Place',
        image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.5,
        review_count: 150,
        price: '$$',
        display_phone: '(555) 123-4567',
        location: {
          display_address: ['123 Main St', 'New York, NY 10001']
        }
      },
      '2': {
        id: '2',
        name: 'Sushi Paradise',
        image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.0,
        review_count: 120,
        price: '$$',
        display_phone: '(555) 123-4567',
        location: {
          display_address: ['456 Elm St', 'New York, NY 10002']
        }
      },
      '3': {
        id: '3',
        name: 'Burger Haven',
        image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.2,
        review_count: 200,
        price: '$$',
        display_phone: '(555) 123-4567',
        location: {
          display_address: ['789 Oak St', 'New York, NY 10003']
        }
      },
      '4': {
        id: '4',
        name: 'Pizza Corner',
        image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.7,
        review_count: 180,
        price: '$$',
        display_phone: '(555) 123-4567',
        location: {
          display_address: ['321 Pine St', 'New York, NY 10004']
        }
      },
      '5': {
        id: '5',
        name: 'Mexican Fiesta',
        image_url: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac59?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
        rating: 4.3,
        review_count: 90,
        price: '$$',
        display_phone: '(555) 123-4567',
        location: {
          display_address: ['654 Maple St', 'New York, NY 10005']
        }
      }
    };
    
    return restaurants[id] || restaurants['1'];
  };
// In-memory storage for reviews
let reviews = [];

// Routes
app.get('/api/restaurants', async (req, res) => {
  if (hasValidYelpKey) {
    try {
      const response = await axios.get(`${YELP_API_BASE_URL}/search`, {
        params: {
          location: 'New York',
          term: 'restaurants',
          limit: 10
        },
        headers: {
          Authorization: `Bearer ${YELP_API_KEY}`
        }
      });
      
      return res.json(response.data.businesses);
    } catch (error) {
      console.error('Error fetching from Yelp API:', error.message);
    }
  }
  
  // Use mock data
  res.json(mockRestaurants);
});

app.get('/api/restaurants/:id', async (req, res) => {
  if (hasValidYelpKey) {
    try {
      const response = await axios.get(`${YELP_API_BASE_URL}/${req.params.id}`, {
        headers: {
          Authorization: `Bearer ${YELP_API_KEY}`
        }
      });
      
      return res.json(response.data);
    } catch (error) {
      console.error('Error fetching restaurant details from Yelp:', error.message);
    }
  }
  
  // Use mock data
  res.json(getMockRestaurant(req.params.id));
});

// Reviews endpoints using in-memory storage
app.get('/api/reviews/:restaurantId', async (req, res) => {
  try {
    console.log(`Fetching reviews for restaurant ID: ${req.params.restaurantId}`);
    const restaurantReviews = reviews.filter(review => review.restaurantId === req.params.restaurantId);
    console.log(`Found ${restaurantReviews.length} reviews`);
    res.json(restaurantReviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reviews', async (req, res) => {
  try {
    console.log('Creating new review:', req.body);
    const newReview = {
      id: Date.now().toString(),
      restaurantId: req.body.restaurantId,
      userId: req.body.userId,
      userName: req.body.userName,
      rating: req.body.rating,
      comment: req.body.comment,
      createdAt: new Date().toISOString()
    };
    
    reviews.push(newReview);
    console.log('Review created successfully:', newReview);
    res.json(newReview);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/reviews/:id', async (req, res) => {
  try {
    console.log(`Updating review ID: ${req.params.id}`, req.body);
    const index = reviews.findIndex(review => review.id === req.params.id);
    if (index === -1) {
      console.log('Review not found');
      return res.status(404).json({ error: 'Review not found' });
    }
    
    reviews[index] = {
      ...reviews[index],
      rating: req.body.rating,
      comment: req.body.comment,
      updatedAt: new Date().toISOString()
    };
    
    console.log('Review updated successfully:', reviews[index]);
    res.json(reviews[index]);
  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/reviews/:id', async (req, res) => {
  try {
    console.log(`Deleting review ID: ${req.params.id}`);
    const index = reviews.findIndex(review => review.id === req.params.id);
    if (index === -1) {
      console.log('Review not found');
      return res.status(404).json({ error: 'Review not found' });
    }
    
    const deletedReview = reviews[index];
    reviews.splice(index, 1);
    console.log('Review deleted successfully:', deletedReview);
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all reviews by a user (for My Reviews page)
app.get('/api/users/:userId/reviews', async (req, res) => {
  try {
    console.log(`Fetching reviews for user ID: ${req.params.userId}`);
    const userReviews = reviews.filter(review => review.userId === req.params.userId);
    console.log(`Found ${userReviews.length} reviews for user`);
    res.json(userReviews);
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  if (!hasValidYelpKey) {
    console.log('Using mock data for restaurants (no valid Yelp API key provided)');
  }
  console.log('Using in-memory storage for reviews');
});