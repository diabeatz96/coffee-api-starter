import express from 'express';
import { JSONFilePreset } from 'lowdb/node';

const app = express();
app.use(express.static('public'));
app.use(express.json());

// TODO: Add middleware for parsing JSON
// app.use(express.json());

// TODO: Add middleware for serving static files from 'public' directory
// app.use(express.static('public'));

// Initialize database with default data
const defaultData = {
  drinks: [
    {
      id: 1,
      name: "The Procrastinator",
      description: "Triple shot espresso for those late-night coding sessions",
      price: 5.50,
      category: "espresso",
      caffeine: "extreme",
      studyModeRating: 5
    },
    {
      id: 2,
      name: "Midterm Mocha",
      description: "Chocolate and coffee to fuel your exam prep",
      price: 4.75,
      category: "mocha",
      caffeine: "high",
      studyModeRating: 4
    },
    {
      id: 3,
      name: "Group Project Latte",
      description: "Smooth vanilla latte - pairs well with teamwork",
      price: 4.25,
      category: "latte",
      caffeine: "medium",
      studyModeRating: 3
    },
    {
      id: 4,
      name: "Study Break Smoothie",
      description: "Fruit smoothie - caffeine-free brain fuel",
      price: 5.25,
      category: "smoothie",
      caffeine: "none",
      studyModeRating: 2
    }
  ],
  orders: []
};

// TODO: Connect to database
// const db = await JSONFilePreset('database.json', defaultData);

// ===== DRINKS ENDPOINTS =====

// TODO: GET all drinks
// Endpoint: GET /api/drinks
// Should return all drinks from database
// BONUS: Add filtering by category using query params

// TODO: GET single drink by ID
// Endpoint: GET /api/drinks/:id
// Should return one drink or 404 if not found

// TODO: POST new drink (Challenge)
// Endpoint: POST /api/drinks
// Should create new drink and save to database

// TODO: DELETE drink (Challenge)
// Endpoint: DELETE /api/drinks/:id
// Should remove drink from database

// ===== ORDERS ENDPOINTS =====

// TODO: GET all orders
// Endpoint: GET /api/orders
// Should return all orders from database

// TODO: POST new order
// Endpoint: POST /api/orders
// Should create new order and save to database
// Required fields: customerName, drinkId
// Optional fields: size, specialInstructions

// TODO: PUT update order status (Challenge)
// Endpoint: PUT /api/orders/:id/status
// Should update order status (pending, preparing, ready, completed)

// TODO: DELETE order (Challenge)
// Endpoint: DELETE /api/orders/:id
// Should remove order from database

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`☕ Coffee shop server running on port ${PORT}`);
  console.log(`🌐 Open http://localhost:${PORT} to test your API`);
});
