
# Secure Authentication System

A secure user authentication system built using Node.js, Express, SQLite, bcrypt, and JSON Web Tokens (JWT).

## Features

- User registration
- Secure password hashing
- Login authentication
- JWT-based session handling
- Protected routes (middleware)
- Dashboard access after login
- Logout functionality

## Tech Stack

- Node.js
- Express.js
- SQLite
- JWT (jsonwebtoken)
- bcrypt
- HTML, CSS, JavaScript
- Bootstrap

## How to Run

1. Install dependencies
npm install

2. Start the server
node server.js

3. Open in browser
http://localhost:5000


## API Endpoints

- POST `/register` — Create a new user
- POST `/login` — Authenticate user and receive JWT token
- GET `/profile` — Access protected user data (requires token)

---

This project demonstrates backend development, authentication workflows, REST API design, and secure user session handling.
