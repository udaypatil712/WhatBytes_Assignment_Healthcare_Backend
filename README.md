<<<<<<< HEAD
# WhatBytes_Assignment_Healthcare_Backend
=======
# Healthcare Backend API

## Project Overview

This project is a backend system for a healthcare application where users can register, log in, and manage patients and doctors. It also supports assigning doctors to patients securely.

---

## Features

- User Authentication (JWT-based)
- Patient Management (CRUD operations)
- Doctor Management (CRUD operations)
- Patient-Doctor Mapping
- Secure APIs with authentication
- User-specific data access

---

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## Authentication

Authentication is implemented using JWT stored in HTTP-only cookies.  
Only authenticated users can access protected routes.

---

## API Endpoints

### Auth APIs

- POST /api/auth/register
- POST /api/auth/login

### Patient APIs

- POST /api/patients
- GET /api/patients
- GET /api/patients/:id
- PUT /api/patients/:id
- DELETE /api/patients/:id

### Doctor APIs

- POST /api/doctors
- GET /api/doctors
- GET /api/doctors/:id
- PUT /api/doctors/:id
- DELETE /api/doctors/:id

### Mapping APIs

- POST /api/mappings
- GET /api/mappings
- GET /api/mappings/:id // patientId
- DELETE /api/mappings/:id // doctorId

---

## Environment Variables

Create a `.env` file in the root directory and add the following:

PORT=3003
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

## Setup Instructions

```bash

cd Backend
npm install
npm run dev
```
>>>>>>> 307a750 (Initial commit - Healthcare Backend API)
