# EcoMonitor - Smart City Environmental Dashboard

A full-stack environmental monitoring dashboard built with React, Node.js/Express, and modern web technologies. Monitor air quality, weather conditions, and environmental metrics for multiple cities in real-time.

## Features

- 🌍 **Multi-City Monitoring**: Track environmental data for multiple cities
- 🌡️ **Real-time Weather Data**: Temperature, humidity, wind speed, and pressure monitoring
- 💨 **Air Quality Index**: Monitor PM2.5 and NO2 levels with visual indicators
- 📊 **Interactive Dashboard**: Beautiful, responsive UI with glassmorphism design
- 🔍 **City Search**: Quickly search and switch between cities
- 📱 **Mobile Responsive**: Fully optimized for all screen sizes
- ⚡ **Fast Performance**: Built with Vite for rapid development and builds

## Project Structure

```
capstone-project/
├── server/              # Node.js/Express backend
│   ├── index.js        # Main server file with API routes
│   └── package.json    # Server dependencies
├── client/             # React frontend with Vite
│   ├── src/
│   │   ├── components/ # Reusable React components
│   │   ├── styles/     # Component CSS files
│   │   ├── App.jsx     # Main App component
│   │   ├── main.jsx    # React entry point
│   │   └── index.css   # Global styles
│   ├── index.html      # HTML template
│   └── package.json    # Client dependencies
└── package.json        # Root package.json
```

## Technologies Used

### Frontend
- **React 18.2**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with animations and gradients

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **CORS**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Root Dependencies
```bash
npm install
```

### Step 2: Install Server Dependencies
```bash
cd server
npm install
cd ..
```

### Step 3: Install Client Dependencies
```bash
cd client
npm install
cd ..
```

## Running the Application

### Development Mode (Both Server & Client)
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:5173`

### Run Server Only
```bash
npm run server
```

### Run Client Only
```bash
cd client
npm run dev
```

### Build for Production
```bash
npm run build
```

## API Endpoints

### Base URL: `http://localhost:5000/api`

- `GET /health` - Server health check
- `GET /cities` - Get list of available cities
- `GET /city/:cityName` - Get environmental data for a specific city
- `GET /all-data` - Get data for all cities

### Example Response
```json
{
  "city": "Delhi, IN",
  "temperature": 36,
  "feelsLike": 39,
  "humidity": 38,
  "windSpeed": 3.09,
  "windDirection": 70,
  "pressure": 997,
  "airQuality": "Moderate",
  "airQualityIndex": 3,
  "maxTemp": 36,
  "minTemp": 36,
  "pm25": 85,
  "no2": 12
}
```

## Available Cities

The dashboard currently includes data for:
- Delhi
- Mumbai
- Bangalore
- Kolkata
- Chennai

## Features Breakdown

### Dashboard Components

1. **City Header**
   - Displays current city and location
   - Current temperature and air quality

2. **Weather Metrics**
   - Temperature (current, feels like, min/max)
   - Humidity levels
   - Wind speed and direction
   - Atmospheric pressure

3. **Air Quality Indicators**
   - Color-coded quality badge (Good/Moderate/Poor)
   - PM2.5 particulate matter forecast
   - NO2 (Nitrogen Dioxide) levels
   - Visual progress bars for pollutants

4. **City Selector**
   - Quick-access buttons for all cities
   - Active city highlighting
   - One-click city switching

5. **Search Functionality**
   - Search for cities by name
   - Real-time data fetching
   - Error handling and validation

## Color Scheme

- **Good**: Green gradient (#00d84d - #4ade80)
- **Moderate**: Orange gradient (#ff6b00 - #ff9500)
- **Poor**: Red gradient (#ff0000 - #dc2626)
- **Primary**: Cyan (#00d4ff)
- **Secondary**: Purple (#7b2ff7)

## Responsive Design

The application is fully responsive with breakpoints for:
- **Desktop**: Full dashboard layout (1400px+)
- **Tablet**: Optimized grid layout (768px - 1399px)
- **Mobile**: Single column layout (< 768px)

## Customization

### Adding New Cities
Edit `server/index.js` and add city data to the `cityData` object:

```javascript
const cityData = {
  'YourCity': {
    city: 'YourCity, Country',
    temperature: 25,
    feelsLike: 26,
    humidity: 50,
    windSpeed: 3.5,
    windDirection: 90,
    pressure: 1010,
    airQuality: 'Good',
    airQualityIndex: 1,
    maxTemp: 28,
    minTemp: 20,
    pm25: 30,
    no2: 5
  }
}
```

### Styling
All CSS files are organized by component in the `src/styles/` directory. Modify the global styles in `src/index.css` or component-specific styles in their respective CSS files.

## Future Enhancements

- 📡 Integration with real weather APIs
- 📈 Historical data and trends
- 🗺️ Map view with city locations
- 🔔 Alert system for poor air quality
- 📊 Advanced analytics and reporting
- 🌐 Multi-language support
- 🔐 User authentication
- 💾 Data persistence with database

## Environment Variables

Create a `.env` file in the server directory:

```
PORT=5000
NODE_ENV=development
```

## Troubleshooting

### Port Already in Use
If port 5000 or 5173 is already in use:
```bash
# Change server port in .env
PORT=5001

# Change client port in vite.config.js
server: {
  port: 5174
}
```

### CORS Issues
Ensure the server CORS is properly configured in `server/index.js`:
```javascript
app.use(cors());
```

### Module Not Found
If you get module errors, reinstall dependencies:
```bash
rm -rf node_modules client/node_modules server/node_modules
npm install
cd server && npm install
cd ../client && npm install
```

## License

MIT License - Feel free to use this project for learning and commercial purposes.

## Support

For issues or questions, please create an issue in the repository or contact the development team.

---

Built with ❤️ for environmental monitoring and awareness
