# Blog Platform with Comments

A human-centered full-stack blogging platform built with React, Node.js, Express, and MongoDB.

## Features

- User authentication (register, login, profile management)
- Create, edit, and delete blog posts
- Auto-save drafts
- Comment system with edit/delete functionality
- Clean, accessible, and responsive design

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)

## Setup Instructions

### Backend

1. Navigate to the backend folder:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file (already created) and update:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blog-platform
   JWT_SECRET=your_jwt_secret_key_change_in_production
   ```

4. Start MongoDB on your system

5. Run the backend:
   ```
   npm start
   ```

### Frontend

1. Navigate to the frontend folder:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the frontend:
   ```
   npm run dev
   ```

4. Open http://localhost:5173 in your browser

## Project Structure

```
blog-platform/
├── backend/
│   ├── models/         # User, Post, Comment models
│   ├── routes/         # API routes
│   ├── controllers/    # Request handlers
│   ├── middleware/      # Auth middleware
│   └── server.js       # Express server
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, PostCard, CommentSection
    │   ├── pages/       # Home, Login, Register, Post, CreatePost, Profile
    │   ├── context/     # Auth context
    │   ├── hooks/       # Custom hooks
    │   └── utils/       # API utility
    └── App.jsx
```
