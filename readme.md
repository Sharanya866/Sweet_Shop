# 🍬 Sweet Shop Management System

### AI Kata - Incubyte Assignment

The **Sweet Shop Management System** is a full-stack web application built as part of the **Incubyte AI Kata** project.  
It helps manage sweet inventory, handle customer purchases, and track stock levels efficiently.

---

## 🚀 Features

### 👩‍💼 Admin

- Add, update, or delete sweets
- View complete inventory
- Manage stock levels
- Monitor user purchases

### 🧁 Customer

- Register and log in securely
- Browse available sweets
- Search and filter sweets by category
- Purchase sweets (with automatic stock updates)
- View stock availability in real time

---

## 🧩 Tech Stack

| Layer      | Technology Used                                           |
| ---------- | --------------------------------------------------------- |
| Frontend   | React + TypeScript + Vite                                 |
| Styling    | Tailwind CSS + ShadCN UI Components                       |
| Backend    | Supabase (PostgreSQL, Auth, Storage, Functions)           |
| Auth       | Supabase Authentication (Email-based)                     |
| Database   | PostgreSQL (Hosted via Supabase)                          |
| Deployment | Can be run locally via Vite or hosted on Vercel / Netlify |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sharanya866/Sweet_shop.git
cd Sweet_shop
```

2️⃣ Install Dependencies
npm install
3️⃣ Create .env File

In the project root, create a file named .env and add:

VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_public_key

You can find these in your Supabase Project Settings → API section.

4️⃣ Run the Application
npm run dev

Then open http://localhost:8080/
in your browser.
🗄️ Database Schema

The Supabase PostgreSQL database includes these tables:

profiles → stores user details

user_roles → defines roles (admin / user)

sweets → stores sweet details, price, stock, and image

purchases → logs user purchases

RLS (Row-Level Security) is enabled with appropriate policies for user/admin operations.
🧠 Business Logic

When a new user signs up → automatically assigned role user

When admin logs in → gains access to admin panel for CRUD operations

When a user purchases a sweet → stock quantity automatically decreases

If stock = 0 → purchase is restricted
