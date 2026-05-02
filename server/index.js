import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enhanced CORS configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Mock environmental data for different cities
const cityData = {
  'Delhi': {
    city: 'Delhi, IN',
    temperature: 36,
    feelsLike: 39,
    humidity: 38,
    windSpeed: 3.09,
    windDirection: 70,
    pressure: 997,
    airQuality: 'Moderate',
    airQualityIndex: 3,
    maxTemp: 36,
    minTemp: 36,
    pm25: 85,
    no2: 12
  },
  'Mumbai': {
    city: 'Mumbai, IN',
    temperature: 32,
    feelsLike: 35,
    humidity: 72,
    windSpeed: 5.2,
    windDirection: 180,
    pressure: 1002,
    airQuality: 'Moderate',
    airQualityIndex: 2,
    maxTemp: 33,
    minTemp: 28,
    pm25: 58,
    no2: 8
  },
  'Bangalore': {
    city: 'Bangalore, IN',
    temperature: 28,
    feelsLike: 30,
    humidity: 62,
    windSpeed: 2.8,
    windDirection: 45,
    pressure: 1010,
    airQuality: 'Good',
    airQualityIndex: 1,
    maxTemp: 29,
    minTemp: 22,
    pm25: 35,
    no2: 5
  },
  'Kolkata': {
    city: 'Kolkata, IN',
    temperature: 35,
    feelsLike: 38,
    humidity: 68,
    windSpeed: 4.1,
    windDirection: 120,
    pressure: 1008,
    airQuality: 'Moderate',
    airQualityIndex: 3,
    maxTemp: 36,
    minTemp: 28,
    pm25: 72,
    no2: 14
  },
  'Chennai': {
    city: 'Chennai, IN',
    temperature: 34,
    feelsLike: 37,
    humidity: 75,
    windSpeed: 6.3,
    windDirection: 200,
    pressure: 1012,
    airQuality: 'Moderate',
    airQualityIndex: 2,
    maxTemp: 35,
    minTemp: 28,
    pm25: 62,
    no2: 10
  }
};

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'EcoMonitor API Server',
    version: '1.0.0',
    endpoints: {
      'GET /api/health': 'Check server status',
      'GET /api/cities': 'Get list of available cities',
      'GET /api/city/:cityName': 'Get weather and air quality data for a specific city',
      'GET /api/all-data': 'Get all city data'
    },
    availableCities: Object.keys(cityData)
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

app.get('/api/city/:cityName', (req, res) => {
  try {
    const city = req.params.cityName;
    const normalizedCity = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    
    console.log(`Fetching data for city: ${city} (normalized: ${normalizedCity})`);
    
    const data = cityData[normalizedCity];
    
    if (data) {
      console.log(`✓ Found data for ${normalizedCity}`);
      res.json(data);
    } else {
      console.log(`✗ City not found: ${normalizedCity}. Available cities: ${Object.keys(cityData).join(', ')}`);
      res.status(404).json({ error: `City not found: ${city}. Available cities: ${Object.keys(cityData).join(', ')}` });
    }
  } catch (error) {
    console.error('Error in /api/city/:cityName', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/cities', (req, res) => {
  try {
    console.log('Fetching available cities');
    res.json(Object.keys(cityData));
  } catch (error) {
    console.error('Error in /api/cities', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/all-data', (req, res) => {
  try {
    console.log('Fetching all data');
    res.json(cityData);
  } catch (error) {
    console.error('Error in /api/all-data', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Error handling for undefined routes
app.use((req, res) => {
  console.log(`404 - Route not found: ${req.method} ${req.path}`);
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
