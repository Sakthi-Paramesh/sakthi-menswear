const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'sakthi123',
};

async function initializeDatabase() {
  try {
    // 1. Connect without database to create it if it doesn't exist
    const connection = await mysql.createConnection(dbConfig);
    await connection.query("CREATE DATABASE IF NOT EXISTS sakthi_menswear;");
    await connection.end();

    // 2. Connect to the specific database
    const pool = mysql.createPool({
      ...dbConfig,
      database: 'sakthi_menswear',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // 3. Create the newsletter_subscribers table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        mobile_number VARCHAR(20) NOT NULL,
        address TEXT NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id VARCHAR(100) NOT NULL,
        product_name VARCHAR(255) NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        selected_size VARCHAR(50),
        selected_color VARCHAR(50),
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      )
    `);

    console.log('Database initialized and connected successfully.');
    return pool;
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

let dbPool;
initializeDatabase().then(pool => {
  dbPool = pool;
});

// Newsletter endpoint
app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  try {
    const [result] = await dbPool.query(
      'INSERT INTO newsletter_subscribers (email) VALUES (?)',
      [email]
    );
    res.status(201).json({ message: 'Successfully subscribed to newsletter!', id: result.insertId });
  } catch (error) {
    // Check if it's a duplicate entry (MySQL error code ER_DUP_ENTRY)
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'This email is already subscribed.' });
    }
    console.error('Database error:', error);
    res.status(500).json({ error: 'An error occurred while subscribing.' });
  }
});


// Checkout endpoint
app.post('/api/checkout', async (req, res) => {
  const { customer_name, mobile_number, address, total_amount, items } = req.body;

  if (!customer_name || !mobile_number || !address || !items || items.length === 0) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const connection = await dbPool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Insert order
    const [orderResult] = await connection.query(
      'INSERT INTO orders (customer_name, mobile_number, address, total_amount) VALUES (?, ?, ?, ?)',
      [customer_name, mobile_number, address, total_amount]
    );
    const orderId = orderResult.insertId;

    // 2. Insert order items
    for (const item of items) {
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price, selected_size, selected_color) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [orderId, item.product.id, item.product.name, item.quantity, item.product.price, item.selectedSize || null, item.selectedColor || null]
      );
    }

    await connection.commit();
    res.status(201).json({ message: 'Order placed successfully!', orderId });
  } catch (error) {
    await connection.rollback();
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'An error occurred during checkout.' });
  } finally {
    connection.release();
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


