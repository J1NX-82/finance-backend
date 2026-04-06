# Financial Data Processing API

Backend API for managing users, roles, financial records, and dashboard summaries.

## Tech Stack

- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite
- JWT authentication
- Zod validation

## Core Features

### 1) User and Role Management

- User registration and login
- User CRUD (admin-controlled)
- Roles: `VIEWER`, `ANALYST`, `ADMIN`
- User active/inactive status support (`isActive`)

### 2) Financial Records Management

- Create, read, update, delete records
- Record fields include:
  - amount
  - type (`INCOME` or `EXPENSE`)
  - category
  - date
  - notes
- Filtering support by:
  - type
  - category
  - startDate / endDate
- Pagination support (`page`, `limit`)

### 3) Dashboard Summary APIs

- Total income
- Total expense
- Net balance
- Category-wise totals
- Recent activity
- Monthly trends

### 4) Access Control

- Route-level auth + role checks via middleware
- Role behavior:
  - `VIEWER`: dashboard read access
  - `ANALYST`: records read + dashboard access
  - `ADMIN`: full user and record management

### 5) Validation and Error Handling

- Request validation with Zod schemas
- Standardized error responses with appropriate status codes
- Guards against invalid IDs, payloads, and unauthorized access

### 6) Data Persistence

- SQLite database using Prisma
- Schema defined in `prisma/schema.prisma`

## Project Structure

```text
src/
  app.ts
  server.ts
  config/
  controllers/
  middlewares/
  routes/
  schemas/
  utils/
prisma/
  schema.prisma
```

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20+ recommended)
- npm

### Environment Variables

Create a `.env` file in project root:

```env
PORT=5000
DATABASE_URL="file:./dev.db"
JWT_SECRET="replace_with_a_secure_secret"
```

### Install and Run (Development)

```bash
npm install
npx prisma generate
npm run db:push
npm run dev
```

Server default URL:

- `http://localhost:5000`

Health endpoint:

- `GET /health`

## Build and Start (Production-style)

```bash
npm run build
npm start
```

## API Overview

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Users (Protected)

- `GET /api/users` (`ADMIN`)
- `GET /api/users/:id` (`ADMIN`, `ANALYST`, `VIEWER` with controller-level checks)
- `POST /api/users` (`ADMIN`)
- `PUT /api/users/:id` (`ADMIN`)
- `DELETE /api/users/:id` (`ADMIN`)

### Records (Protected)

- `GET /api/records` (`ADMIN`, `ANALYST`)
- `GET /api/records/:id` (`ADMIN`, `ANALYST`)
- `POST /api/records` (`ADMIN`)
- `PUT /api/records/:id` (`ADMIN`)
- `DELETE /api/records/:id` (`ADMIN`)

### Dashboard (Protected)

- `GET /api/dashboard/summary`
- `GET /api/dashboard/categories`
- `GET /api/dashboard/recent`
- `GET /api/dashboard/trends`

## Quick Testing Flow (Postman/Insomnia)

1. Register/login and copy JWT token.
2. Send token in header:
   - `Authorization: Bearer <token>`
3. Test role-based behavior:
   - Viewer cannot create/update/delete records
   - Analyst can read records and dashboard
   - Admin has full access

## Notes on AI Usage

AI tools were used only to accelerate development workflow (boilerplate speed, iteration speed, and validation support).  
Core architecture, business logic, role/access design, and implementation decisions were independently thought through and authored as part of this project.

