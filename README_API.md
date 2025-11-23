# Hidden Gems API Documentation

This project includes a comprehensive fake REST API built with JSON Server for easy development and testing.

## 🚀 Getting Started

### Installation
```bash
# Install required dependencies
npm install json-server concurrently --save-dev

# Start the API server only
npm run api

# Start both API and React app together
npm run dev
```

### API Base URL
```
http://localhost:3001
```

## 📊 API Endpoints

### Regions
- `GET /regions` - Get all regions
- `GET /regions/:id` - Get region by ID
- `GET /regions?route=/north-india` - Get region by route

### Places
- `GET /places` - Get all places
- `GET /places/:id` - Get place by ID
- `GET /places?regionId=north` - Get places by region
- `GET /places?category=Historical Monument` - Get places by category
- `GET /places?name_like=Taj` - Search places by name
- `GET /places?_sort=rating&_order=desc&_limit=5` - Get top rated places

### Popular Destinations
- `GET /popularDestinations` - Get all popular destinations
- `GET /popularDestinations?region=north` - Get by region

### Reviews
- `GET /reviews` - Get all reviews
- `GET /reviews?placeId=1` - Get reviews for a place
- `POST /reviews` - Add new review
- `PUT /reviews/:id` - Update review
- `DELETE /reviews/:id` - Delete review

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `GET /users?email=user@example.com` - Get user by email
- `POST /users` - Register new user

### Feedback
- `GET /feedback` - Get all feedback
- `POST /feedback` - Submit feedback
- `PATCH /feedback/:id` - Update feedback status

### Travel Tips
- `GET /travelTips` - Get all travel tips
- `GET /travelTips?category=general` - Get tips by category

### Stats
- `GET /stats` - Get website statistics

## 💻 Usage Examples

### Using the API Service

```javascript
import api from './services/api';

// Get all regions
const regions = await api.regions.getAll();

// Get places for North India
const northPlaces = await api.places.getByRegion('north');

// Get a place with its reviews
const placeWithReviews = await api.utils.getPlaceWithReviews(1);

// Search for destinations
const searchResults = await api.utils.globalSearch('taj mahal');

// Submit feedback
await api.feedback.submit({
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'Great website!',
  message: 'Love the detailed information!'
});
```

### Direct Fetch Examples

```javascript
// Get all regions
const regions = await fetch('http://localhost:3001/regions')
  .then(res => res.json());

// Get places by region
const places = await fetch('http://localhost:3001/places?regionId=north')
  .then(res => res.json());

// Add a new review
const newReview = await fetch('http://localhost:3001/reviews', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    placeId: 1,
    userId: 1,
    rating: 5,
    comment: 'Amazing place!',
    date: '2024-03-20',
    helpful: 0
  })
}).then(res => res.json());
```

## 🔧 Available API Methods

### Regions API
- `regionsAPI.getAll()`
- `regionsAPI.getById(id)`
- `regionsAPI.getByRoute(route)`

### Places API
- `placesAPI.getAll()`
- `placesAPI.getById(id)`
- `placesAPI.getByRegion(regionId)`
- `placesAPI.getByCategory(category)`
- `placesAPI.search(query)`
- `placesAPI.getTopRated(limit)`

### Reviews API
- `reviewsAPI.getAll()`
- `reviewsAPI.getByPlace(placeId)`
- `reviewsAPI.add(reviewData)`
- `reviewsAPI.update(id, reviewData)`
- `reviewsAPI.delete(id)`

### Users API
- `usersAPI.register(userData)`
- `usersAPI.login(email, password)`
- `usersAPI.getById(id)`
- `usersAPI.update(id, userData)`

### Utility Functions
- `apiUtils.getRegionWithPlaces(regionId)`
- `apiUtils.getPlaceWithReviews(placeId)`
- `apiUtils.globalSearch(query)`
- `apiUtils.getDashboardData()`

## 📝 Data Structure Examples

### Region Object
```json
{
  "id": "north",
  "name": "North India",
  "description": "Experience the grandeur of Mughal architecture...",
  "states": ["Punjab", "Haryana", "Delhi"],
  "color": "#FF6B6B",
  "image": "./photo/e1.jpeg",
  "route": "/north-india"
}
```

### Place Object
```json
{
  "id": 1,
  "regionId": "north",
  "name": "Taj Mahal, Agra",
  "shortDesc": "Symbol of eternal love...",
  "fullDesc": "The Taj Mahal is an ivory-white marble...",
  "photos": ["./photo/e1.jpeg"],
  "bestTime": "October to March",
  "weather": "Avoid summers due to extreme heat",
  "transportation": {
    "byAir": "Agra Airport (12 km)",
    "byTrain": "Agra Cantt Railway Station",
    "byRoad": "NH-2 connects Delhi to Agra",
    "localTransport": "Auto-rickshaws, taxis"
  },
  "category": "Historical Monument",
  "rating": 4.8,
  "entryFee": "₹50 for Indians",
  "timings": "6:00 AM to 6:30 PM"
}
```

## 🛠️ Development Tips

1. **Start API First**: Always run `npm run api` before starting development
2. **Use the Service Layer**: Import from `./services/api` for consistent error handling
3. **Check Network Tab**: Monitor API calls in browser dev tools
4. **Mock Data**: All data in `db.json` can be modified for testing
5. **CORS**: JSON Server handles CORS automatically for development

## 🔄 Common Operations

### Adding New Data
```javascript
// Add a new place
const newPlace = await api.places.add({
  regionId: 'south',
  name: 'New Destination',
  shortDesc: 'Amazing place to visit',
  // ... other fields
});
```

### Filtering and Sorting
```javascript
// Get places sorted by rating
const topPlaces = await fetch('http://localhost:3001/places?_sort=rating&_order=desc&_limit=10');

// Get reviews with user info
const reviewsWithUsers = await fetch('http://localhost:3001/reviews?_expand=user');
```

This API provides everything you need for your travel website including regions, places, reviews, user management, and more!
