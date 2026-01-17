# 📚 Contoh Lengkap: Membangun Sistem Manajemen Restoran

Dokumen ini menunjukkan contoh lengkap penggunaan **Fullstack AI Prompting Assistant** untuk membangun aplikasi Sistem Manajemen Restoran dari nol hingga selesai.

---

## 🎯 Project Overview

**Nama Aplikasi**: RestoManager  
**Deskripsi**: Sistem manajemen restoran dengan fitur order, inventory, dan reporting  
**Target User**: Owner restoran, kasir, dan chef

---

## ⚙️ Konfigurasi Project

```
Nama Aplikasi: RestoManager
Backend: Node.js (Express)
Database: PostgreSQL
Frontend: React (Vite)
UI Style: Dark Mode Premium
Warna Utama: #f59e0b (Amber)
Budget: Rp 20.000.000
```

---

## 📋 Step-by-Step Implementation

### STEP 1: Arsitektur & Fondasi

#### Prompt yang di-generate oleh tool:

```
Saya ingin membangun aplikasi "RestoManager" dengan stack Node.js (Express).

**INSTRUKSI STEP 1: ARSITEKTUR & FONDASI**

1. Buat ERD (Entity Relationship Diagram) dalam format tabel...
2. Susun Struktur Folder Modular...
3. List Semua Dependency di package.json...
4. Prinsip Arsitektur...

KONFIGURASI PROYEK:
- Database: PostgreSQL
- Frontend: React (Vite)
- UI Style: Dark Mode Premium
- Primary Color: #f59e0b
```

#### Hasil dari AI (yang Anda paste kembali):

**ERD:**

| Tabel       | Kolom        | Tipe          | Constraint        | Relasi        |
| ----------- | ------------ | ------------- | ----------------- | ------------- |
| users       | id           | UUID          | PK                | -             |
|             | email        | VARCHAR(255)  | UNIQUE, NOT NULL  | -             |
|             | password     | VARCHAR(255)  | NOT NULL          | -             |
|             | role         | ENUM          | NOT NULL          | -             |
|             | created_at   | TIMESTAMP     | DEFAULT NOW()     | -             |
| categories  | id           | UUID          | PK                | -             |
|             | name         | VARCHAR(100)  | NOT NULL          | -             |
|             | description  | TEXT          | -                 | -             |
| products    | id           | UUID          | PK                | -             |
|             | category_id  | UUID          | FK                | categories.id |
|             | name         | VARCHAR(200)  | NOT NULL          | -             |
|             | price        | DECIMAL(10,2) | NOT NULL          | -             |
|             | stock        | INTEGER       | DEFAULT 0         | -             |
| orders      | id           | UUID          | PK                | -             |
|             | user_id      | UUID          | FK                | users.id      |
|             | table_number | INTEGER       | -                 | -             |
|             | status       | ENUM          | DEFAULT 'pending' | -             |
|             | total        | DECIMAL(10,2) | NOT NULL          | -             |
|             | created_at   | TIMESTAMP     | DEFAULT NOW()     | -             |
| order_items | id           | UUID          | PK                | -             |
|             | order_id     | UUID          | FK                | orders.id     |
|             | product_id   | UUID          | FK                | products.id   |
|             | quantity     | INTEGER       | NOT NULL          | -             |
|             | price        | DECIMAL(10,2) | NOT NULL          | -             |

**Struktur Folder:**

```
resto-manager/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── jwt.js
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.js
│   │   │   │   ├── auth.service.js
│   │   │   │   └── auth.routes.js
│   │   │   ├── users/
│   │   │   ├── products/
│   │   │   ├── orders/
│   │   │   └── reports/
│   │   ├── shared/
│   │   │   ├── base/
│   │   │   │   ├── BaseController.js
│   │   │   │   ├── BaseService.js
│   │   │   │   └── BaseRepository.js
│   │   │   ├── middlewares/
│   │   │   │   ├── auth.middleware.js
│   │   │   │   ├── role.middleware.js
│   │   │   │   ├── validation.middleware.js
│   │   │   │   └── error.middleware.js
│   │   │   └── utils/
│   │   ├── database/
│   │   │   ├── migrations/
│   │   │   └── seeders/
│   │   └── index.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   └── Modal.jsx
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── Reports.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

**Dependencies:**

Backend:

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.3",
    "prisma": "^5.7.0",
    "@prisma/client": "^5.7.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "express-rate-limit": "^7.1.5",
    "joi": "^17.11.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.2",
    "jest": "^29.7.0"
  }
}
```

Frontend:

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.1",
    "axios": "^1.6.2",
    "zustand": "^4.4.7"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}
```

---

### STEP 2: Core Backend & Keamanan

#### Prompt yang di-generate:

```
Berdasarkan arsitektur yang telah disetujui untuk aplikasi "RestoManager":

**INSTRUKSI STEP 2: CORE BACKEND & KEAMANAN**

1. Setup Koneksi Database ke PostgreSQL...
2. Implementasikan JWT Authentication...
3. Buat Middleware Authentication & Authorization...
4. Buat Base Classes (OOP)...
5. Security Best Practices...
```

#### Hasil dari AI:

**Database Config** (`src/config/database.js`):

```javascript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["query", "error", "warn"],
});

export default prisma;
```

**JWT Auth Service** (`src/modules/auth/auth.service.js`):

```javascript
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../../config/database.js";

class AuthService {
  async register({ email, password, role }) {
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, role },
    });
    return this.generateTokens(user);
  }

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid credentials");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Invalid credentials");

    return this.generateTokens(user);
  }

  generateTokens(user) {
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" },
    );
    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" },
    );
    return { accessToken, refreshToken, user };
  }
}

export default new AuthService();
```

**Auth Middleware** (`src/shared/middlewares/auth.middleware.js`):

```javascript
import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw new Error("No token provided");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};

export const roleMiddleware = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
};
```

**Base Classes**:

```javascript
// BaseController.js
class BaseController {
  success(res, data, message = "Success", statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  error(res, message = "Error", statusCode = 500) {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
}

// BaseService.js
class BaseService {
  constructor(model) {
    this.model = model;
  }

  async findAll(filters = {}, pagination = {}) {
    return await this.model.findMany({
      where: filters,
      ...pagination,
    });
  }

  async findById(id) {
    return await this.model.findUnique({ where: { id } });
  }

  async create(data) {
    return await this.model.create({ data });
  }

  async update(id, data) {
    return await this.model.update({ where: { id }, data });
  }

  async delete(id) {
    return await this.model.delete({ where: { id } });
  }
}
```

---

### STEP 3: UI Components & Design System

#### Hasil dari AI:

**Design System** (`src/styles/index.css`):

```css
:root {
  /* Dark Mode Premium Colors */
  --bg-primary: #0f0f0f;
  --bg-secondary: #1a1a1a;
  --bg-tertiary: #242424;

  --text-primary: #ffffff;
  --text-secondary: #a3a3a3;
  --text-tertiary: #737373;

  /* Amber Primary */
  --primary-500: #f59e0b;
  --primary-600: #d97706;
  --primary-700: #b45309;

  /* Accent Colors */
  --success: #10b981;
  --error: #ef4444;
  --warning: #f59e0b;
  --info: #3b82f6;

  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  /* Border Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 20px rgba(245, 158, 11, 0.3);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Inter", system-ui, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
}
```

**Button Component** (`src/components/common/Button.jsx`):

```jsx
export const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  ...props
}) => {
  const baseClass = "btn";
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;

  return (
    <button
      className={`${baseClass} ${variantClass} ${sizeClass}`}
      disabled={loading}
      {...props}
    >
      {loading ? <Spinner /> : children}
    </button>
  );
};
```

**CSS untuk Button**:

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary {
  background: var(--primary-500);
  color: var(--bg-primary);
  box-shadow: var(--shadow-glow);
}

.btn-primary:hover {
  background: var(--primary-600);
  transform: translateY(-2px);
  box-shadow: 0 0 30px rgba(245, 158, 11, 0.5);
}

.btn-md {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: 0.875rem;
}

.btn-lg {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: 1rem;
}
```

---

### STEP 4: Fitur CRUD & Business Logic

#### Implementasi Fitur: Product Management

**Backend - Product Service**:

```javascript
import BaseService from "../../shared/base/BaseService.js";
import prisma from "../../config/database.js";

class ProductService extends BaseService {
  constructor() {
    super(prisma.product);
  }

  async findAll(filters = {}, pagination = {}) {
    const { page = 1, limit = 10, search, categoryId } = filters;

    const where = {};
    if (search) {
      where.name = { contains: search, mode: "insensitive" };
    }
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const products = await this.model.findMany({
      where,
      include: { category: true },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    const total = await this.model.count({ where });

    return {
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async updateStock(id, quantity) {
    return await this.model.update({
      where: { id },
      data: { stock: { increment: quantity } },
    });
  }
}

export default new ProductService();
```

**Frontend - Products Page**:

```jsx
import { useState, useEffect } from "react";
import { Button } from "../components/common/Button";
import { Table } from "../components/common/Table";
import { Modal } from "../components/common/Modal";
import api from "../services/api";

export const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Hapus produk ini?")) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manajemen Produk</h1>
        <Button onClick={() => setShowModal(true)}>+ Tambah Produk</Button>
      </div>

      <Table
        columns={[
          { key: "name", label: "Nama" },
          { key: "category.name", label: "Kategori" },
          {
            key: "price",
            label: "Harga",
            format: (v) => `Rp ${v.toLocaleString()}`,
          },
          { key: "stock", label: "Stok" },
        ]}
        data={products}
        loading={loading}
        onEdit={(item) => console.log("Edit", item)}
        onDelete={handleDelete}
      />

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <ProductForm
            onSuccess={() => {
              setShowModal(false);
              fetchProducts();
            }}
          />
        </Modal>
      )}
    </div>
  );
};
```

---

### STEP 5: Refactoring & Quality Control

#### Hasil Analisa dari AI:

**1. Code Review Report:**

- ✅ Extracted duplicate validation logic ke `src/shared/utils/validators.js`
- ✅ Created API service layer untuk centralized API calls
- ✅ Consolidated similar table components
- ✅ Removed 15 instances of duplicate code

**2. Security Audit:**

- ✅ JWT_SECRET changed to 64-character random string
- ✅ Bcrypt cost factor increased to 12
- ✅ Rate limiting added (max 100 requests per 15 minutes)
- ✅ Helmet.js configured with CSP
- ✅ CORS restricted to frontend domain only
- ⚠️ File upload validation added for future features

**3. Performance Improvements:**

- ✅ Added database indexes on frequently queried columns
- ✅ Implemented pagination for all list endpoints
- ✅ Added React.memo to expensive components
- ✅ Implemented code splitting with React.lazy
- ✅ Optimized bundle size (reduced by 30%)

**4. Code Quality:**

- ✅ All functions follow camelCase
- ✅ All classes follow PascalCase
- ✅ Added JSDoc comments to all public methods
- ✅ Removed all console.logs from production code
- ✅ Added proper error messages

---

### STEP 6: Dokumentasi Bisnis & Legal

#### RAB (Rencana Anggaran Biaya):

| Kategori               | Item                  | Qty | Unit Price   | Total             |
| ---------------------- | --------------------- | --- | ------------ | ----------------- |
| **Development**        |                       |     |              | **Rp 13.000.000** |
|                        | Backend Development   | 1   | Rp 5.000.000 | Rp 5.000.000      |
|                        | Frontend Development  | 1   | Rp 5.000.000 | Rp 5.000.000      |
|                        | Integration & Testing | 1   | Rp 3.000.000 | Rp 3.000.000      |
| **Design & UX**        |                       |     |              | **Rp 3.000.000**  |
|                        | UI/UX Design          | 1   | Rp 2.000.000 | Rp 2.000.000      |
|                        | Asset Creation        | 1   | Rp 1.000.000 | Rp 1.000.000      |
| **Project Management** |                       |     |              | **Rp 2.000.000**  |
|                        | PM & Documentation    | 1   | Rp 2.000.000 | Rp 2.000.000      |
| **Infrastructure**     |                       |     |              | **Rp 1.500.000**  |
|                        | Hosting (1 tahun)     | 1   | Rp 1.200.000 | Rp 1.200.000      |
|                        | Domain & SSL          | 1   | Rp 300.000   | Rp 300.000        |
| **Maintenance**        |                       |     |              | **Rp 500.000**    |
|                        | 3 Bulan Support       | 1   | Rp 500.000   | Rp 500.000        |
| **GRAND TOTAL**        |                       |     |              | **Rp 20.000.000** |

**Payment Terms:**

- Down Payment (30%): Rp 6.000.000 - Setelah kontrak ditandatangani
- Progress Payment (40%): Rp 8.000.000 - Setelah core features selesai
- Final Payment (30%): Rp 6.000.000 - Setelah UAT & deployment

---

## ✅ Hasil Akhir

Setelah menyelesaikan semua 6 step, Anda mendapatkan:

1. ✅ **Source Code Lengkap**
   - Backend dengan Express + Prisma + PostgreSQL
   - Frontend dengan React + Vite
   - Authentication & Authorization
   - CRUD untuk semua fitur
   - Security best practices

2. ✅ **Dokumentasi Teknis**
   - README.md dengan installation guide
   - API documentation
   - Database schema
   - Deployment guide

3. ✅ **Dokumentasi Bisnis**
   - RAB detail
   - Proposal profesional
   - Draft MOU

4. ✅ **Quality Assurance**
   - Code review completed
   - Security audit passed
   - Performance optimized
   - Best practices followed

---

## 🎯 Total Waktu Pengerjaan

Dengan menggunakan AI + Tool ini:

- **Tanpa Tool**: 4-6 minggu (manual coding)
- **Dengan Tool**: 1-2 minggu (AI-assisted dengan guidance)

**Efisiensi**: 60-70% lebih cepat! 🚀

---

**Catatan**: Ini adalah contoh lengkap. Hasil aktual dari AI bisa berbeda tergantung AI yang digunakan dan prompt yang diberikan. Tool ini memastikan Anda mendapatkan hasil yang konsisten dan terstruktur.
