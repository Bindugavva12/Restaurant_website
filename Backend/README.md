# Restaurant Website Backend

A complete Node.js + Express + MongoDB backend for a restaurant website with user authentication, table reservations, and online food ordering.

## Features

- **User Authentication**: JWT-based signup/login
- **Table Reservations**: Authenticated users can book tables
- **Online Ordering**: Cart functionality with order management
- **User Profile**: View personal reservations and orders
- **Admin Routes**: Manage users, reservations, and orders

## Setup Instructions

### 1. Install Dependencies
```bash
cd Backend
npm install
```

### 2. Environment Setup
Update the `.env` file with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant
JWT_SECRET=your_secure_jwt_secret_here
```

### 3. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if MongoDB is installed as service)
net start MongoDB

# Or start manually
mongod
```

### 4. Run the Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /signup` - User registration
- `POST /login` - User login

### Reservations
- `POST /reserve` - Create table reservation (auth required)
- `GET /my-reservations` - Get user's reservations (auth required)
- `GET /all` - Get all reservations (admin)
- `PATCH /:id/status` - Update reservation status (admin)

### Orders
- `POST /order` - Place food order (auth required)
- `GET /my-orders` - Get user's orders (auth required)
- `GET /all` - Get all orders (admin)
- `PATCH /:id/status` - Update order status (admin)

### Users
- `GET /users/profile` - Get user profile with reservations and orders (auth required)
- `GET /users/all` - Get all users (admin)

## Authentication

Include JWT token in request headers:
```
Authorization: Bearer <your_jwt_token>
```

## Database Models

### User
- username, email, password
- Timestamps

### Reservation
- userId, name, email, phone, date, time, guests, message, status
- Timestamps

### Order
- userId, items[], totalPrice, deliveryAddress, phone, status
- Timestamps

## CORS Configuration

The server is configured to accept requests from the frontend running on different ports.

## Error Handling

All endpoints include proper error handling with meaningful error messages and appropriate HTTP status codes.