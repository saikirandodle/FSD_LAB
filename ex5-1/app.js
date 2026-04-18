const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const restaurants = [
  {
    id: 'r1',
    name: 'Spice House',
    description: 'North Indian & Indo-Chinese favorites',
    image: '/images/r1.jpg',
    menu: [
      { id: 'r1-m1', name: 'Butter Chicken', price: 220 },
      { id: 'r1-m2', name: 'Paneer Tikka', price: 160 },
      { id: 'r1-m3', name: 'Veg Fried Rice', price: 120 }
    ]
  },
  {
    id: 'r2',
    name: 'Green Bowl',
    description: 'Healthy salads & bowls',
    image: '/images/r2.jpg',
    menu: [
      { id: 'r2-m1', name: 'Quinoa Salad', price: 180 },
      { id: 'r2-m2', name: 'Grilled Veg Bowl', price: 200 },
      { id: 'r2-m3', name: 'Smoothie', price: 110 }
    ]
  },
  {
    id: 'r3',
    name: 'Pizza Planet',
    description: 'Classic pizzas and sides',
    image: '/images/r3.jpg',
    menu: [
      { id: 'r3-m1', name: 'Margherita', price: 190 },
      { id: 'r3-m2', name: 'Chicken BBQ', price: 250 },
      { id: 'r3-m3', name: 'Garlic Bread', price: 80 }
    ]
  }
];

app.get('/api/restaurants', (req, res) => {
  const simplified = restaurants.map(r => ({ id: r.id, name: r.name, description: r.description, image: r.image }));
  res.json(simplified);
});

app.get('/api/restaurants/:id', (req, res) => {
  const r = restaurants.find(x => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'Restaurant not found' });
  res.json(r);
});

app.post('/api/order', (req, res) => {
  const order = req.body;
  if (!order || !order.restaurantId || !Array.isArray(order.items) || !order.items.length) {
    return res.status(400).json({ error: 'Invalid order payload' });
  }
  const restaurant = restaurants.find(r => r.id === order.restaurantId);
  if (!restaurant) return res.status(400).json({ error: 'Restaurant not found' });

  let total = 0;
  const detailedItems = order.items.map(it => {
    const menuItem = restaurant.menu.find(m => m.id === it.menuId);
    const qty = parseInt(it.qty, 10) || 1;
    const price = menuItem ? menuItem.price : 0;
    const lineTotal = price * qty;
    total += lineTotal;
    return { menuId: it.menuId, name: menuItem ? menuItem.name : 'Unknown Item', qty, unitPrice: price, lineTotal };
  });

  const serverOrder = {
    orderId: 'ORD' + Date.now(),
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    customerName: order.name || 'Guest',
    phone: order.phone || '',
    address: order.address || '',
    items: detailedItems,
    total,
    placedAt: new Date().toISOString()
  };

  console.log('New order received:');
  console.log(JSON.stringify(serverOrder, null, 2));
  res.json({ success: true, order: serverOrder });
});

app.get('*', (req, res) => { res.sendFile(path.join(__dirname, 'public', 'index.html')); });

app.listen(PORT, () => { console.log(`Food delivery demo running at http://localhost:${PORT}`); });
