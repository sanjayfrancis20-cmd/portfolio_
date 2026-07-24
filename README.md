# Content Management System (CMS) & Developer Portfolio Integration

A production-ready Content Management System (CMS) designed to manage all content dynamically for a developer portfolio web application. 

This repository connects a **React (CRA) Portfolio Frontend** with an **Express.js API Backend** and a **Next.js Admin Panel**, orchestrated seamlessly using **Docker Compose** and **SQLite/Prisma**.

---

## 🏛 Architecture Overview

The system utilizes a modern three-tier decoupled architecture:

```mermaid
graph TD
    A[Public Portfolio Frontend<br/>React / CRA on Port 3000] -->|Fetches Layout Content / POST Messages| B(CMS Backend API<br/>Express.js on Port 5000)
    C[Admin Panel Dashboard<br/>Next.js / Redux Toolkit on Port 3001] -->|Full CRUD Operations / Authentication| B
    B -->|SQL Queries| D[(SQLite DB<br/>via Prisma ORM)]
```

1. **Public Portfolio Frontend (React / CRA)**: A responsive single-page application that consumes contents dynamically through the API layer. It features advanced rendering of rich markdown documents including mathematical notation (LaTeX via KaTeX) and task matrix logs.
2. **Admin Dashboard (Next.js 14)**: A highly interactive administration panel styled with modern dark glassmorphic themes. Uses **Redux Toolkit** to synchronize and manage states across layouts, resume blocks, feedback messages, and rich math documents.
3. **CMS Backend API (Express.js & Prisma)**: A RESTful API built on Express providing robust routing middleware, JWT-based administrator authorization, user directory inbox log files, and rich text database models.
4. **Database (SQLite)**: A zero-config SQLite datastore managed elegantly using Prisma ORM migrations, schemas, and seeding.

---

## 🛠 Technology Choices & Rationale

- **Frontend & Admin Shell**: Built with Next.js (Admin) and React (Portfolio) for high responsiveness. Using **Redux Toolkit** in the Admin panel allows seamless, centralized state synchronization across forms, previews, and listing tables.
- **Backend & Database**: Express.js is a lightweight, reliable Node framework. Pairing it with SQLite and Prisma provides a type-safe database access layer without requiring separate server configurations, keeping setup overhead minimal.
- **Rich Content Parsers (`marked` & `katex`)**: Selected to ensure high performance and compliance when rendering inline math equations ($E=mc^2$) or full LaTeX displays, nested roadmaps, and Markdown tech tables.
- **Infrastructure**: Standardized with Docker Compose to resolve "it works on my machine" issues, guaranteeing absolute parity between local development and container deployments.

---

## 📋 Assumptions

- **Admin Account Creation**: Administrators are seeded directly into the SQLite database. Creating new admins is restricted to direct database access or migrations to keep the API surface secure.
- **Dynamic Content Cache**: Portfolio updates are checked on-demand in React hooks; caching is handled locally on the client-side to minimize redundant network queries.
- **Docker Compose Networking**: Assumes ports `3000`, `3001`, and `5000` are free on the host machine.

---

## 🔑 Seeding & Evaluation Credentials

To log into the Admin Dashboard (`http://localhost:3001`), use the following seeded credentials:

- **Username**: `admin`
- **Password**: `admin123`

---

## 🚀 How to Run the Project

### Option A: Standard Local Run (No Docker)

#### 1. Setup the Backend API
1. Navigate to the backend folder:
   ```bash
   cd cms-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the Prisma SQLite database and seed initial layouts:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run seed
   ```
4. Start the server (runs on port 5000):
   ```bash
   npm run dev
   ```

#### 2. Setup the Admin Panel
1. Navigate to the admin dashboard:
   ```bash
   cd ../cms-admin
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js dev server (runs on port 3001):
   ```bash
   npm run dev
   ```

#### 3. Setup the Public Portfolio
1. Navigate to the portfolio project:
   ```bash
   cd ../portfolio-main
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the React app (runs on port 3000):
   ```bash
   npm start
   ```

---

### Option B: Orchestrated Run (Docker Compose)

Spin up the entire three-tier application stack with a single command from the project root directory:

```bash
docker-compose up --build
```

Docker Compose will automatically:
1. Boot the SQLite/Prisma environment and run migrations.
2. Initialize and seed the default administrator credentials and layouts.
3. Start the Express API server on `http://localhost:5000`.
4. Launch the Admin panel on `http://localhost:3001`.
5. Launch the Public portfolio site on `http://localhost:3000`.

---

## 📈 Verification Plan

### Manual Test Flows
- **Authentication**: Visit `http://localhost:3001` and verify login/logout with `admin`/`admin123`.
- **Bio Editing**: In the Admin Dashboard, modify the profile name or description. Reload `http://localhost:3000` to confirm immediate dynamic update.
- **Projects CRUD**: Add or delete projects under the Projects tab in Admin, and confirm matching portfolio updates.
- **Rich Documents rendering**: Navigate to the `Docs` page on `http://localhost:3000` and review the rendered mathematical notation and comparison matrices.
- **Contact Submissions**: Submit an inquiry on the Contact form. Verify that the message instantly arrives in the Admin's "User Messages" tab.

---

## 🌐 Production Deployment Guide

Since this is a monorepo containing three distinct layers, you should deploy them as separate projects on their respective hosting platforms.

### 1. Backend API Deployment (`cms-backend`)

#### Option A: Deploy on Render or Railway (Recommended for SQLite)
*Render and Railway support persistent volumes, which keeps your SQLite database intact without code changes.*
1. Create a new service on **Render.com** (Web Service) or **Railway.app**.
2. Connect your GitHub repository.
3. Configure the following:
   - **Root Directory**: `cms-backend`
   - **Build Command**: `npm install && npx prisma db push && node seed.js`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `PORT`: `5000`
     - `JWT_SECRET`: (Generate a secure random string)
     - `DATABASE_URL`: `file:./prisma/dev.db`
4. Set up a **Persistent Disk/Volume** mounted to `/app/prisma` (size: 1GB is more than enough) to make sure database changes survive restarts.

#### Option B: Deploy on Vercel (Requires Postgres)
*If you prefer to host the backend on Vercel Serverless, you must switch to a hosted PostgreSQL instance (e.g. Neon.tech).*
1. Edit `cms-backend/prisma/schema.prisma` to set `provider = "postgresql"`.
2. Connect your repository to Vercel and import the project.
3. Set the **Root Directory** to `cms-backend`.
4. Add the following **Environment Variables**:
   - `DATABASE_URL`: (Your Postgres connection string)
   - `JWT_SECRET`: (Generate a secure random string)
5. Vercel will automatically read `vercel.json` and deploy it as a Serverless function.

---

### 2. CMS Admin Panel Deployment (`cms-admin`)

1. Connect your repository to **Vercel** and import it.
2. Select **Next.js** as the framework preset.
3. Configure the **Root Directory** to `cms-admin`.
4. Add the following **Environment Variable**:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend-service-url.com/api` (Point to your deployed backend API url).
5. Click **Deploy**.

---

### 3. Portfolio Frontend Deployment (`portfolio-main`)

1. Connect your repository to **Vercel** and import it.
2. Select **Create React App** as the framework preset.
3. Configure the **Root Directory** to `portfolio-main`.
4. Add the following **Environment Variable**:
   - `REACT_APP_API_URL`: `https://your-backend-service-url.com/api` (Point to your deployed backend API url).
5. Click **Deploy**.

