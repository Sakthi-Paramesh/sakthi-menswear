# Sakthi Mens Wear 🛍️

A complete, modern full-stack e-commerce application tailored for premium men's streetwear. 

---

## 💻 Languages & Tech Stack

This project is built using a modern JavaScript/TypeScript stack:

### Frontend (Client-Side)
* **React.js**: The core library used to build the user interface.
* **TypeScript (.tsx)**: Used for writing strict, bug-free, and scalable React components.
* **Material-UI (MUI v5)**: The component library used for buttons, grids, forms, and the overall premium styling.
* **CSS**: For custom styling and micro-animations.

### Backend (Server-Side)
* **Node.js**: The runtime environment executing the backend server.
* **Express.js**: The framework used to create the REST API endpoints (`/api/newsletter` and `/api/checkout`).
* **JavaScript (.js)**: Used to write the backend server logic.

### Database
* **MySQL**: The relational database used to permanently store newsletter subscribers and checkout orders.

---

## 🚀 How to Run Locally

Follow these steps to run the complete full-stack application on your own computer:

### 1. Prerequisites
* **Node.js**: Ensure Node is installed on your computer.
* **MySQL Server**: You must have MySQL running locally (via XAMPP, MySQL Workbench, etc.).
* **MySQL Credentials**: By default, the backend expects the following credentials to log into your database:
  * **Username**: `root`
  * **Password**: `sakthi123`
  * **Host**: `localhost`

### 2. Install Dependencies
You need to install the packages for both the frontend and the backend.

Open your terminal in the main project folder and run:
```bash
npm install
```

Then, go into the `server` folder and install the backend packages:
```bash
cd server
npm install
cd ..
```

### 3. Start the Application
To run the project, ensure your MySQL server is turned on, then run this single command from the main project folder:
```bash
npm start
```
*This command uses a package called `concurrently` to automatically start both your Node.js backend (on Port 5000) and your React frontend (on Port 3000) at the exact same time.*

*When the backend starts, it will magically connect to your MySQL and automatically create the `sakthi_menswear` database and all required tables for you!*

---

## 🌍 How to Deploy (Going Live)

If you want to put this website on the real internet for customers, you will need to host the Frontend, the Backend, and the Database separately.

### 1. Deploy the Database
You cannot use your local MySQL for a live website. You need a cloud database.
* **Providers**: PlanetScale, AWS RDS, DigitalOcean Managed Databases, or Aiven.
* **Action**: Create a cloud MySQL database. Take the connection string they give you and update `server/index.js` with your new live host, user, and password.

### 2. Deploy the Backend (Node.js)
Your backend needs a server that runs Node.js continuously.
* **Providers**: Render, Heroku, or DigitalOcean App Platform.
* **Action**: Upload your `server` folder to one of these services. They will give you a live URL (e.g., `https://sakthi-backend.onrender.com`).
* **Crucial Step**: In your frontend React code (`CartPage.tsx` and `Footer.tsx`), change the `fetch` URLs from `http://localhost:5000` to your new live backend URL.

### 3. Deploy the Frontend (React)
React apps compile down to static HTML/JS/CSS files, making them very easy and cheap (usually free) to host.
* **Providers**: Vercel, Netlify, or GitHub Pages.
* **Action**: Run `npm run build` to create a production-ready `build` folder. Upload that folder (or connect your GitHub repository) to Vercel or Netlify. They will instantly give you a live website link!

---

## 🗄️ Database Schema Details

When running, the application creates a database named `sakthi_menswear` containing two main systems:

**1. Newsletter System**
* `newsletter_subscribers`: Stores emails and signup dates.

**2. Order & Checkout System**
* `orders`: Stores the customer's Full Name, Mobile Number, Shipping Address, and Total Price.
* `order_items`: Stores the specific items bought in that order (Tracksuit, Hoodie, size, quantity).
