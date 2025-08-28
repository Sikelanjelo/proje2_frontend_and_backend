# Airbnb Clone - API Contracts & Integration Guide

## Overview
This document outlines the API contracts and integration plan for converting the current frontend-only Airbnb clone into a full-stack application.

## Current Mock Data Sources
All data is currently mocked in `/app/frontend/src/data/mockData.js`:
- Categories for search filters
- Destinations for inspiration section  
- Listings (homes/properties)
- Experiences
- Services
- User profiles, trips, messages, wishlists

## API Endpoints to Implement

### 1. Authentication & Users
```
POST /api/auth/register - User registration
POST /api/auth/login - User login  
POST /api/auth/logout - User logout
GET /api/auth/me - Get current user profile
PUT /api/auth/me - Update user profile
POST /api/auth/verify-email - Verify email address
POST /api/auth/verify-phone - Verify phone number
```

### 2. Listings (Properties)
```
GET /api/listings - Get all listings with filtering/search
GET /api/listings/:id - Get specific listing details
POST /api/listings - Create new listing (hosts)
PUT /api/listings/:id - Update listing (hosts)
DELETE /api/listings/:id - Delete listing (hosts)
GET /api/listings/search?location=&checkin=&checkout=&guests= - Search listings
```

### 3. Bookings & Reservations
```
GET /api/bookings - Get user's bookings/trips
POST /api/bookings - Create new booking
GET /api/bookings/:id - Get booking details
PUT /api/bookings/:id - Update booking (cancellation, etc.)
GET /api/host/bookings - Get host's incoming bookings
```

### 4. Reviews & Ratings
```
GET /api/listings/:id/reviews - Get reviews for a listing
POST /api/bookings/:id/review - Submit review after stay
GET /api/users/:id/reviews - Get reviews for user (host/guest)
```

### 5. Messages
```
GET /api/messages - Get user's conversations
GET /api/messages/:conversationId - Get messages in conversation
POST /api/messages - Send new message
```

### 6. Wishlists
```
GET /api/wishlists - Get user's wishlists
POST /api/wishlists - Create new wishlist
PUT /api/wishlists/:id - Update wishlist
DELETE /api/wishlists/:id - Delete wishlist
POST /api/wishlists/:id/listings - Add listing to wishlist
DELETE /api/wishlists/:id/listings/:listingId - Remove from wishlist
```

### 7. Experiences & Services  
```
GET /api/experiences - Get experiences with filtering
GET /api/experiences/:id - Get experience details
GET /api/services - Get services with filtering  
GET /api/services/:id - Get service details
```

## Data Models

### User
```javascript
{
  id, firstName, lastName, email, phone, bio, location,
  avatar, verified: {email, phone, identity},
  isHost, createdAt, stats: {trips, reviews, rating}
}
```

### Listing
```javascript
{
  id, title, description, type, location, 
  images[], price, guests, bedrooms, bathrooms,
  amenities[], host: {User}, rating, reviewCount,
  availability[], rules[], coordinates
}
```

### Booking  
```javascript
{
  id, listing: {Listing}, guest: {User}, 
  checkIn, checkOut, guests: {adults, children, infants},
  totalPrice, status, createdAt
}
```

### Message
```javascript
{
  id, conversationId, sender: {User}, text,
  attachments[], timestamp, booking?: {Booking}
}
```

### Wishlist
```javascript
{
  id, name, user: {User}, listings: [{Listing}],
  isPublic, collaborators: [{User}], createdAt
}
```

## Frontend Integration Plan

### Phase 1: Replace Mock Data Calls
1. Create API service layer in `/app/frontend/src/services/`
2. Replace hardcoded data in components with API calls
3. Add loading states and error handling
4. Implement authentication context

### Phase 2: Real-time Features
1. WebSocket integration for messages
2. Real-time booking notifications
3. Live availability updates

### Phase 3: Advanced Features  
1. Payment integration (Stripe)
2. Image upload for listings
3. Geolocation and maps
4. Email notifications
5. Calendar integration

## Environment Variables Needed
```
REACT_APP_BACKEND_URL (already configured)
REACT_APP_STRIPE_PUBLIC_KEY 
REACT_APP_GOOGLE_MAPS_API_KEY
REACT_APP_CLOUDINARY_CLOUD_NAME
```

## Backend Dependencies to Add
```
stripe - Payment processing
multer - File uploads  
nodemailer - Email notifications
socket.io - Real-time messaging
bcryptjs - Password hashing
jsonwebtoken - JWT authentication
mongoose - MongoDB ODM
```

This contract ensures smooth transition from mock data to a fully functional backend while maintaining the existing UI/UX.