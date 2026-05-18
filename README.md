# Travel & Tourism Management System

A premium, full-stack MERN application designed for seamless tour package browsing, booking, and comprehensive travel management. The platform features a sophisticated, modern user interface built with advanced styling techniques like glassmorphism and smooth animations, backed by a robust and secure RESTful API.

## Core Features

- **Advanced Search Interface:** Features a sophisticated autocomplete search system that provides live destination recommendations for an intuitive user experience.
- **Extensive Package Catalog:** Browse and manage a diverse array of global and local tour packages with rich, detailed descriptions and pricing.
- **Secure User Authentication:** Robust login and registration system secured with JSON Web Tokens (JWT) and password hashing via Bcrypt.
- **Premium UI/UX:** A highly responsive design incorporating glassmorphism aesthetics, dynamic hover states, and smooth page transitions powered by Framer Motion.
- **Interactive Notifications:** Real-time, elegant feedback and toast notifications using React Hot Toast.

## Technology Stack

### Frontend
- **React (Vite):** Fast and modern frontend library for building user interfaces.
- **React Router:** For seamless, client-side routing.
- **Framer Motion:** For advanced, declarative animations and gesture controls.
- **React Hot Toast:** For beautiful, lightweight notifications.
- **Custom CSS:** Implementing modern design trends like glassmorphism.

### Backend
- **Node.js & Express:** Scalable and robust backend server architecture.
- **MongoDB & Mongoose:** NoSQL database for flexible and efficient data modeling.
- **JSON Web Tokens (JWT):** For secure, stateless user authentication and authorization.
- **Bcryptjs:** For strong password encryption.
- **CORS & Dotenv:** For environment configuration and secure cross-origin resource sharing.

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd travel-tourism-system
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file in the `backend` directory and configure the following environment variables:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret_key
     ```
   - Seed the database (optional, if a seed script exists):
     ```bash
     node seed.js 
     ```
   - Start the backend development server:
     ```bash
     npm run dev
     ```

3. **Frontend Setup:**
   Open a new terminal window/tab:
   ```bash
   cd travel-tourism-system/frontend
   npm install
   ```
   - Start the frontend development server:
     ```bash
     npm run dev
     ```

4. **Access the Application:**
   Open your browser and navigate to the local URL provided by Vite (typically `http://localhost:5173`).

## Project Structure

```
travel-tourism-system/
├── backend/
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express API routes
│   ├── controllers/      # Route logic and handlers
│   ├── server.js         # Entry point for the backend
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── pages/        # Main application views
    │   ├── context/      # React Context for state management
    │   ├── App.jsx       # Main React component
    │   └── main.jsx      # Vite entry point
    ├── vite.config.js
    └── package.json
```

## Future Enhancements
- Integration of a payment gateway (e.g., Stripe) for live bookings.
- Implementing an Admin Dashboard for managing users, packages, and bookings.
- Adding a review and rating system for tour packages.
