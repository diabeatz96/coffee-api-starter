// app.js - Frontend JavaScript
const API_URL = 'http://localhost:3000/api';

// Show message to user
function showMessage(text, isError = false) {
  const messageDiv = document.getElementById('message');
  messageDiv.textContent = text;
  messageDiv.className = isError ? 'error' : 'success';
  
  setTimeout(() => {
    messageDiv.textContent = '';
    messageDiv.className = '';
  }, 4000);
}

// Load all drinks and display
async function loadDrinks() {
  try {
    const response = await fetch(`${API_URL}/drinks`);
    const data = await response.json();
    
    if (!response.ok) throw new Error(data.error);
    
    displayDrinks(data.drinks);
    populateDrinkSelect(data.drinks);
  } catch (error) {
    console.error('Error loading drinks:', error);
    showMessage('Failed to load menu: ' + error.message, true);
  }
}

// Display drinks in the menu section
function displayDrinks(drinks) {
  const listDiv = document.getElementById('drinks-list');
  
  if (drinks.length === 0) {
    listDiv.innerHTML = '<p>No drinks available</p>';
    return;
  }
  
  listDiv.innerHTML = drinks.map(drink => `
    <div class="drink-card">
      <h3>${drink.name}</h3>
      <p class="description">${drink.description}</p>
      <div class="drink-details">
        <span class="price">$${drink.price.toFixed(2)}</span>
        <span class="badge">${drink.category}</span>
        <span class="caffeine">${drink.caffeine} caffeine</span>
      </div>
      <div class="study-rating">
        Study Mode: ${drink.studyModeRating}/5
      </div>
    </div>
  `).join('');
}

// Populate drink dropdown
function populateDrinkSelect(drinks) {
  const select = document.getElementById('drink-select');
  const currentValue = select.value;
  
  select.innerHTML = '<option value="">Choose a drink...</option>' +
    drinks.map(drink => 
      `<option value="${drink.id}">${drink.name} - $${drink.price.toFixed(2)}</option>`
    ).join('');
    
  if (currentValue) select.value = currentValue;
}

// Place a new order
async function placeOrder(event) {
  event.preventDefault();
  
  const customerName = document.getElementById('customer-name').value;
  const drinkId = parseInt(document.getElementById('drink-select').value);
  const size = document.getElementById('size-select').value;
  const specialInstructions = document.getElementById('special-instructions').value;
  
  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName,
        drinkId,
        size,
        specialInstructions
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) throw new Error(data.error);
    
    showMessage(data.message);
    document.getElementById('order-form').reset();
    loadOrders(); // Refresh order list
  } catch (error) {
    console.error('Error placing order:', error);
    showMessage('Failed to place order: ' + error.message, true);
  }
}

// Load and display orders
async function loadOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    const data = await response.json();
    
    if (!response.ok) throw new Error(data.error);
    
    displayOrders(data.orders);
  } catch (error) {
    console.error('Error loading orders:', error);
    showMessage('Failed to load orders: ' + error.message, true);
  }
}

// Display orders
function displayOrders(orders) {
  const listDiv = document.getElementById('orders-list');
  
  if (orders.length === 0) {
    listDiv.innerHTML = '<p>No orders yet. Be the first!</p>';
    return;
  }
  
  // Show most recent orders first
  const sortedOrders = [...orders].reverse();
  
  listDiv.innerHTML = sortedOrders.map(order => `
    <div class="order-card status-${order.status}">
      <div class="order-header">
        <strong>${order.customerName}</strong>
        <span class="status-badge">${order.status}</span>
      </div>
      <p>${order.size} ${order.drinkName}</p>
      ${order.specialInstructions ? `<p class="instructions">Note: ${order.specialInstructions}</p>` : ''}
      <div class="order-footer">
        <span>$${order.price.toFixed(2)}</span>
        <span class="time">${new Date(order.timestamp).toLocaleTimeString()}</span>
      </div>
    </div>
  `).join('');
}

// Set up form submission
document.getElementById('order-form').addEventListener('submit', placeOrder);

// Load initial data
loadDrinks();
loadOrders();
