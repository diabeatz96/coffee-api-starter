# ☕ The All-Nighter Express - Starter Files

Welcome! These are your starter files for building a Coffee Shop REST API with database integration.

## 🎯 Your Mission

Build a complete REST API that allows users to:
- View the coffee shop menu
- Place orders
- Track order status
- Manage the menu (admin features)

## 🚀 Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Test your API:**
   Open `http://localhost:3000` in your browser

## 📝 What You Need to Build

### Phase 1: Basic GET Endpoints (First 30 minutes)
- [ ] GET `/api/drinks` - Return all drinks
- [ ] GET `/api/drinks/:id` - Return single drink by ID

**Test in browser:** Visit `http://localhost:3000/api/drinks`

### Phase 2: Create Orders (Next 20 minutes)
- [ ] POST `/api/orders` - Create new order
- [ ] GET `/api/orders` - Return all orders

**Test with the frontend:** Fill out the order form on the homepage

### Phase 3: Update & Delete (Next 20 minutes)
- [ ] PUT `/api/orders/:id/status` - Update order status
- [ ] DELETE `/api/orders/:id` - Cancel/delete order

### Phase 4: Challenges (If time permits)
- [ ] POST `/api/drinks` - Add new drinks to menu
- [ ] DELETE `/api/drinks/:id` - Remove drinks
- [ ] Add filtering: `/api/drinks?category=latte`

## 💡 Key Concepts to Remember

### Always use try/catch blocks:
```javascript
app.get('/api/drinks', async (req, res) => {
  try {
    await db.read();
    // Your code here
    res.json({ success: true, data: yourData });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error message' });
  }
});
```

### Remember to write to database:
```javascript
db.data.orders.push(newOrder);
await db.write();  // Don't forget this!
```

### HTTP Status Codes:
- `200` - Success (default)
- `201` - Created (use for POST)
- `400` - Bad Request (validation failed)
- `404` - Not Found
- `500` - Server Error

## 🧪 Testing Your API

### Using the Frontend:
Just use the web interface at `http://localhost:3000`

### Using Postman/Thunder Client:

**Create an order:**
```
POST http://localhost:3000/api/orders
Content-Type: application/json

{
  "customerName": "Your Name",
  "drinkId": 1,
  "size": "large",
  "specialInstructions": "Extra shot!"
}
```

## 📁 Files Provided

- `server.js` - Your backend (has TODOs for you to complete)
- `package.json` - Dependencies already configured
- `public/index.html` - Frontend interface (already working!)
- `public/app.js` - Frontend JavaScript (already working!)
- `public/styles.css` - Styling (already working!)

**Note:** The frontend is complete! You only need to build the backend endpoints.

## 🆘 Need Help?

### Common Issues:

**"req.body is undefined"**
→ Make sure you added `app.use(express.json())` middleware

**"Database changes disappear"**
→ Did you call `await db.write()` after modifying data?

**"Cannot GET /api/drinks"**
→ Check that your route is defined correctly

**"Port 3000 already in use"**
→ Stop the old server or change the PORT number

## 🎓 Learning Checklist

By the end of this project, you should understand:
- [ ] How to connect Express to a database
- [ ] The relationship between HTTP methods and CRUD operations
- [ ] How to handle errors in async functions
- [ ] How to validate user input
- [ ] How to test APIs with a frontend

## 🏆 Success Criteria

Your API is complete when:
1. Users can view the menu in their browser
2. Users can place orders through the form
3. Orders appear in the "Recent Orders" section
4. Data persists after restarting the server
5. Errors are handled gracefully

**Good luck! ☕ Let's build something awesome!**
