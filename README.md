# Rentify — MERN Stack Product Rental Website

Rentify is a beginner-friendly full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application where users can browse products, choose rental duration, manage a shopping cart, register/log in, and place simulated rental orders.

---

## What Rentify Does

- Users can **register** a new account and **log in** securely (passwords hashed with `bcryptjs` and sessions protected with **JWT**).
- Users can **browse products** stored in MongoDB and **filter by category** (`Cameras`, `Gaming Consoles`, `Laptops`, `Electronics`, `Other`).
- Users can open a **Product Details** page, pick the **rental duration (days)** and **quantity**, and see the calculated price live.
- Users can manage a **Cart** saved in `localStorage` (stays intact after refreshing the page).
- Logged-in users can complete a **simulated Checkout** (no real payment card needed), save orders in MongoDB, view an **Order Confirmation** page, and inspect past orders on **My Orders**.

**Rental Calculation Formula:**

```text
Total Price = Daily Price × Rental Days × Quantity
```

---

## Technologies Used

**Frontend (`Rentify/frontend`)**
- React.js 18
- Vite
- React Router DOM
- Plain HTML/JSX, CSS, and JavaScript
- `localStorage` for persisting the cart and login token

**Backend (`Rentify/backend`)**
- Node.js
- Express.js
- Mongoose (MongoDB ODM)
- `bcryptjs` (password hashing)
- `jsonwebtoken` (JWT authentication)
- `cors` (Cross-Origin Resource Sharing)
- `dotenv` (environment variables)

**Database**
- MongoDB Atlas (cloud database)

---

## Project Folder Structure

```text
Rentify/
├── frontend/
│   ├── public/
│   │   └── images/                # 10 local SVG product images
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # Login/logout state
│   │   │   └── CartContext.jsx    # Cart state + localStorage
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ProductDetailsPage.jsx
│   │   │   ├── CartPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── OrderConfirmationPage.jsx
│   │   │   └── MyOrdersPage.jsx
│   │   ├── services/
│   │   │   └── api.js             # Functions that call the backend API
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── authMiddleware.js      # Verifies JWT token
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── seed/
│   │   └── seedProducts.js        # Inserts 10 sample products into MongoDB
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── vercel.json
│
├── .gitignore
└── README.md
```

---

## Backend API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | Health check (`Rentify API is running`) |
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Log in and receive a JWT token |
| GET | `/api/products` | Public | Get all products (supports `?category=Cameras`) |
| GET | `/api/products/:id` | Public | Get one product by its MongoDB `_id` |
| POST | `/api/orders` | Protected | Create a new rental order (requires JWT) |
| GET | `/api/orders/my-orders` | Protected | Get orders belonging to the logged-in user |

---

## Step 1: Install Node.js

1. Download the **LTS** version of Node.js from [https://nodejs.org](https://nodejs.org).
2. Run the installer with the default settings.
3. Open a terminal and verify both Node.js and npm are installed (can be run from any directory):

```bash
node -v
npm -v
```

---

## Step 2: Set Up MongoDB Atlas

1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Click **Build a Database** and choose the **M0 Free** shared tier.
3. Select a region close to you and create the cluster.
4. Under **Security → Database Access**, click **Add New Database User**:
   - Choose a username (example: `rentify_admin`).
   - Set a strong password and save it somewhere safe (avoid special symbols like `@` or `/` in the password, or URL-encode them).
   - Give it **Read and write to any database** permission.
5. Under **Security → Network Access**, click **Add IP Address**:
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) for easy testing and Vercel deployment.
6. Go back to **Deployment → Database**, click **Connect → Drivers**, and copy your connection string. It looks like:

```text
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/rentify?retryWrites=true&w=majority
```

Replace `<username>` and `<password>` with your database user's credentials, and make sure `/rentify` is included before the `?`.

---

## Step 3: Configure Environment Variables

### Backend `.env`

In the `Rentify/backend` folder, copy `.env.example` to a new file named `.env`:

- Windows PowerShell (run inside `Rentify/backend`):
  ```powershell
  Copy-Item .env.example .env
  ```
- macOS / Linux (run inside `Rentify/backend`):
  ```bash
  cp .env.example .env
  ```

Open `Rentify/backend/.env` and fill in your real values:

```env
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/rentify?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret_string
CLIENT_URL=http://localhost:5173
```

> Never commit your `.env` file to GitHub. It is already listed in `.gitignore`.

### Frontend `.env` (optional for local development)

For local development, Vite automatically proxies `/api` requests to `http://localhost:5000`, so you do not need a frontend `.env` file locally. When deploying to production (Vercel), set `VITE_API_URL` in Vercel's environment variables to your deployed backend URL ending in `/api`.

---

## Step 4: Install Dependencies & Seed Sample Products

### Install Backend Dependencies

Run inside `Rentify/backend`:

```bash
cd Rentify/backend
npm install
```

### Seed the 10 Sample Products into MongoDB

After configuring `Rentify/backend/.env`, run inside `Rentify/backend`:

```bash
npm run seed
```

You should see:

```text
MongoDB connected: ...
Successfully seeded 10 products.
```

*(Note: running `npm run seed` again resets the `products` collection to the 10 sample products.)*

### Install Frontend Dependencies

Open a second terminal and run inside `Rentify/frontend`:

```bash
cd Rentify/frontend
npm install
```

---

## Step 5: Run the Project Locally

Use **two separate terminals**:

### Terminal 1 — Backend

Run inside `Rentify/backend`:

```bash
cd Rentify/backend
npm run dev
```

The backend runs on `http://localhost:5000`. Visit `http://localhost:5000` in your browser and you should see:

```json
{ "message": "Rentify API is running" }
```

### Terminal 2 — Frontend

Run inside `Rentify/frontend`:

```bash
cd Rentify/frontend
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Step 6: How to Test the Website

### Test Registration and Login
1. Click **Register** in the top navigation bar.
2. Fill in a name, email, and password (at least 6 characters), then click **Register**.
3. You are automatically logged in and redirected to **Products**. Your name appears in the navbar.
4. Click **Logout**, then click **Login** and sign back in with the same email and password.

### Test Products & Categories
1. Click **Products** in the navbar.
2. Verify all 10 sample products appear with images and daily prices.
3. Click category buttons (`Cameras`, `Gaming Consoles`, `Laptops`, `Electronics`, `Other`) to filter products.
4. Click **View Details** on any product, change rental days and quantity, and confirm the live total matches `Daily Price × Rental Days × Quantity`.

### Test the Shopping Cart
1. Click **Add to Cart** from a product card or Product Details page.
2. Open **Cart** in the navbar.
3. Change rental days and quantity — confirm subtotals and the total price update immediately.
4. Refresh the browser page (`F5`) — confirm your cart items are still there (saved in `localStorage`).
5. Test removing an item with the **Remove** button.

### Test Checkout & My Orders
1. With at least one item in your cart, click **Proceed to Checkout**.
2. If logged out, you will be redirected to **Login**, and then brought back to **Checkout** after logging in.
3. Fill in your phone number and address (name and email are pre-filled).
4. Click **Place Rental Order**.
5. Confirm you are redirected to **Order Confirmation** showing your order ID, products, rental duration, and total.
6. Click **View My Orders** (or **My Orders** in the navbar) and verify the saved order appears even after refreshing.

---

## Step 7: Push to GitHub

1. Create a new empty repository on [https://github.com](https://github.com) named `Rentify`.
2. Open a terminal inside the root `Rentify` folder and run:

```bash
cd Rentify
git init
git add .
git commit -m "Initial commit: Rentify MERN Stack rental app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Rentify.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

Verify on GitHub that neither `node_modules/` nor `.env` was uploaded (`.gitignore` excludes them).

---

## Step 8: Deploy on Vercel

Because `Rentify` contains two apps (`backend` and `frontend`), deploy them as **two separate Vercel projects** from the same GitHub repository. Both folders already include a `vercel.json` file.

### 1. Deploy the Backend First
1. Log in to [https://vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your `Rentify` GitHub repository.
3. Set **Root Directory** to `backend`.
4. Add these **Environment Variables** in Vercel:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
   - `CLIENT_URL` = temporarily `*` (you will update this to your frontend Vercel URL next)
5. Click **Deploy**.
6. Copy the deployed backend URL, for example: `https://rentify-api.vercel.app`.

### 2. Deploy the Frontend
1. In Vercel, click **Add New → Project** and import the same `Rentify` repository again.
2. Set **Root Directory** to `frontend`.
3. Confirm the build settings (Vercel auto-detects Vite):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add this **Environment Variable**:
   - `VITE_API_URL` = `https://rentify-api.vercel.app/api` *(replace with your real backend URL + `/api`)*
5. Click **Deploy** and copy your frontend URL (e.g., `https://rentify-web.vercel.app`).

### 3. Lock Down Backend CORS
1. Go back to your **backend** project on Vercel → **Settings → Environment Variables**.
2. Update `CLIENT_URL` to your exact frontend URL (e.g., `https://rentify-web.vercel.app`).
3. Redeploy the backend project so the new `CLIENT_URL` takes effect.

---

## Production Build Check

To verify the frontend builds cleanly for production, run inside `Rentify/frontend`:

```bash
npm run build
```

This outputs the compiled site to `Rentify/frontend/dist/`.
