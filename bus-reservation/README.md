# 🚌 BusYatra - MERN Stack Bus Reservation System

A full-stack bus reservation application built with MongoDB, Express.js, React.js, and Node.js.

## 📁 Project Structure

```
bus-reservation/
├── backend/          # Express.js + MongoDB API
│   ├── controllers/  # Business logic
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API endpoints
│   ├── middleware/   # Auth middleware
│   └── server.js     # Entry point
└── frontend/         # React.js application
    └── src/
        ├── pages/    # All page components
        ├── components/ # Reusable components
        └── context/  # React Context (Auth)
```

## ✨ Features

- **Authentication**: Register, Login, JWT-based auth
- **Bus Search**: Search by city, destination, date
- **Interactive Seat Map**: Visual seat selection with booked/available states
- **Multi-Passenger Booking**: Add details for each passenger
- **Booking Management**: View, track, and cancel bookings
- **PNR System**: Unique booking reference for each ticket
- **Responsive Design**: Works on mobile and desktop

## 🚀 Setup Instructions

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on http://localhost:3000 and proxy API requests to http://localhost:5000.

## 🔑 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (protected)

### Buses
- `GET /api/buses/search?from=&to=&date=` - Search buses
- `GET /api/buses` - Get all buses
- `GET /api/buses/:id` - Get bus by ID
- `GET /api/buses/seed` - Seed sample bus data (dev)

### Bookings
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings/my` - Get my bookings (protected)
- `PUT /api/bookings/cancel/:id` - Cancel booking (protected)
- `GET /api/bookings/all` - All bookings (admin only)

## 🌱 Seed Sample Data

After starting the backend, visit:
```
http://localhost:5000/api/buses/seed
```
This loads 5 sample buses across popular Karnataka routes.

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Pure CSS with CSS Variables |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Notifications | react-hot-toast |

## 📱 Pages

1. **Home** (`/`) - Landing page with search
2. **Search** (`/search`) - Bus search results
3. **Bus Detail** (`/bus/:id`) - Individual bus info
4. **Login** (`/login`) - User login
5. **Register** (`/register`) - New account
6. **Booking** (`/book/:id`) - 3-step booking flow
7. **Confirmation** (`/booking-confirm/:id`) - Booking success
8. **My Bookings** (`/my-bookings`) - Booking history

## 📦 Deployment

- **Backend**: Deploy to Render, Railway, or any Node.js host
- **Frontend**: Deploy to Vercel or Netlify
- **Database**: MongoDB Atlas (free tier available)
