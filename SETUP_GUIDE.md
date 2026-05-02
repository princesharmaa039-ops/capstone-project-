# EcoMonitor Setup Guide

## Quick Start - Get Running in 5 Minutes

### 1. Install Dependencies

Open the project folder in VS Code terminal and run:

```bash
npm install
cd server
npm install
cd ../client
npm install
cd ..
```

### 2. Start the Application

Run both server and client with one command:

```bash
npm run dev
```

This will:
- Start the backend server on `http://localhost:5000`
- Start the frontend on `http://localhost:5173`
- Open the dashboard in your browser automatically

## Manual Server/Client Start

If you need to run them separately:

### Terminal 1 - Start Backend
```bash
npm run server
```

### Terminal 2 - Start Frontend
```bash
cd client
npm run dev
```

## What You'll See

Once running, visit `http://localhost:5173` in your browser to see:

✅ EcoMonitor Dashboard with:
- Delhi environmental data on load
- Real-time weather metrics
- Air quality indicators
- PM2.5 and NO2 forecasts
- Interactive city selector buttons
- City search functionality

## File Structure Reference

```
capstone project/
├── server/
│   ├── index.js           ← Main API server
│   ├── package.json       ← Server dependencies
│   └── .env.example       ← Environment template
│
├── client/
│   ├── src/
│   │   ├── components/    ← React components
│   │   ├── styles/        ← Component CSS
│   │   ├── App.jsx        ← Main component
│   │   └── index.css      ← Global styles
│   ├── index.html         ← Entry HTML
│   ├── vite.config.js     ← Vite config
│   └── package.json       ← Client dependencies
│
├── README.md              ← Full documentation
├── package.json           ← Root config
└── .gitignore             ← Git ignore rules
```

## Key Features to Try

### 🔍 Search Feature
1. Click the search box at the top
2. Type a city name (Delhi, Mumbai, Bangalore, Kolkata, Chennai)
3. Press Enter or click search button
4. Dashboard updates instantly

### 📍 Quick City Selector
- See buttons below the main card for all available cities
- Click any city button to switch instantly
- Current city is highlighted in cyan

### 📊 Metrics Displayed
- **Temperature**: Current, feels-like, min/max
- **Humidity**: Percentage and optimal status
- **Wind**: Speed and direction
- **Pressure**: Atmospheric pressure
- **Air Quality**: Indexed rating with color coding
- **Pollutants**: PM2.5 and NO2 forecasts with progress bars

## Customizing the Dashboard

### Change Server Port
Edit `server/.env`:
```
PORT=5001
```

### Add New Cities
Edit `server/index.js` and add to `cityData` object:
```javascript
'YourCity': {
  city: 'YourCity, Country',
  temperature: 25,
  // ... other fields
}
```

### Modify Styling
- Global styles: `client/src/index.css`
- Component styles: `client/src/styles/*.css`

## Common Issues & Solutions

### Issue: Port 5173 already in use
**Solution**: Edit `client/vite.config.js`
```javascript
server: {
  port: 5174  // Change to another port
}
```

### Issue: "Cannot find module" errors
**Solution**: Clear and reinstall dependencies
```bash
rm -rf node_modules client/node_modules server/node_modules
npm install && cd server && npm install && cd ../client && npm install && cd ..
```

### Issue: Backend not responding
**Solution**: Verify server is running on port 5000
```bash
npm run server
```
Check terminal for "Server running on http://localhost:5000" message

### Issue: CORS errors in browser console
**Solution**: Ensure server is running and `cors` middleware is enabled in `server/index.js`

## Production Build

To create a production build:

```bash
npm run build
```

This creates an optimized build in `client/dist/` folder

## API Documentation

The backend provides these endpoints:

- `GET /api/health` - Check if server is running
- `GET /api/cities` - List all cities
- `GET /api/city/:cityName` - Get data for specific city
- `GET /api/all-data` - Get data for all cities

Example:
```
http://localhost:5000/api/city/Delhi
```

## Next Steps

1. ✅ Install and run the application
2. 🎨 Customize colors and styling
3. 🌍 Add more cities to `server/index.js`
4. 📊 Connect to real weather API (OpenWeatherMap, WeatherAPI, etc.)
5. 💾 Add database for historical data
6. 🔔 Implement alerts for poor air quality
7. 📱 Deploy to production (Vercel, Heroku, etc.)

## Support & Resources

- Node.js: https://nodejs.org/
- React: https://react.dev/
- Vite: https://vitejs.dev/
- Express: https://expressjs.com/

---

Happy coding! 🚀
