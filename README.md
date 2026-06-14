# Manga Canvas - Premium Print-on-Demand E-Commerce Store

**Manga Canvas** is a modern, production-ready, fully responsive Print-on-Demand clothing brand website. It is built using the latest React and serverless frameworks, featuring an Apple- and Nike-inspired sleek minimal design, default dark themes, and glowing electric blue accent colors.

## Tech Stack
- **Framework**: Next.js 15 (App Router, Server Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB Atlas (with Mongoose schemas)
- **Auth**: Supabase Authentication (integrated clients)
- **Payments**: Razorpay Payment Gateway (SDK signatures verification)
- **State Store**: Zustand (persist-enabled Cart, Wishlist, recently viewed)
- **Emails**: Resend API
- **Animations**: Framer Motion
- **Charts**: Recharts (Admin analytics modules)

---

## 🔑 Environment Variables Configuration (`.env.local`)

Copy these variables into a `.env.local` file at the root of the project:

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.hash.mongodb.net/mangacanvas?retryWrites=true&w=majority

# Supabase Auth Configuration (Client-side)
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Razorpay Payment Gateway Credentials
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

# Cloudinary Images Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Resend Email Service Key
RESEND_API_KEY=re_your_resend_api_key

# POD Selection: 'printful' | 'qikink' | 'printrove' | 'sandbox'
POD_PROVIDER=sandbox
PRINTFUL_API_KEY=your_printful_api_key
QIKINK_API_KEY=your_qikink_api_key
PRINTROVE_API_KEY=your_printrove_api_key
```

*Note: If these variables are not set, the application automatically triggers its **robust Sandbox Fallback Mode**, allowing developers to test checkouts, mock payments, simulate email dispatches, and access dashboards instantly.*

---

## 🛠️ Setup Guide

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Launch Dev Server**:
   ```bash
   npm run dev
   ```
3. **Access Local Host**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.
4. **Accessing the Admin Portal**:
   - Sign up/Log in using any email containing the word `admin` (e.g. `admin@mangacanvas.com`). The auth client will automatically assign the `admin` role in sandbox mode.
   - Navigate to `/admin` or click **Admin Portal** under the user account menu dropdown.
   - Click the **Seed Mock Catalog** button on the Products Panel to immediately populate your MongoDB database with 8 developer/anime products!

---

## 📑 Database Schema (Mongoose Models)

Located inside `src/lib/models/`:

### 1. Product Model (`Product.ts`)
```typescript
{
  sku: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ['programming', 'ai', 'developer-humor', 'startup', 'minimal-tech'] },
  images: [String],
  sizes: { type: [String], default: ['S', 'M', 'L', 'XL', 'XXL'] },
  colors: { type: [String], default: ['Black', 'White', 'Electric Blue', 'Gray'] },
  inventory: { type: Number, default: 100 },
  isBestseller: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  active: { type: Boolean, default: true }
}
```

### 2. Order Model (`Order.ts`)
```typescript
{
  userId: String,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  shippingAddress: { name, phone, addressLine, city, state, country, pincode },
  items: [{ productId, name, image, quantity, size, color, priceAtPurchase }],
  subtotal: Number,
  discount: Number,
  shippingFee: Number,
  totalAmount: Number,
  paymentMethod: String,
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'] },
  paymentId: String,
  razorpayOrderId: String,
  orderStatus: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] },
  podProvider: String,
  podOrderId: String,
  trackingNumber: String,
  trackingUrl: String
}
```

---

## 🌐 API Documentation

### 1. Products Endpoint (`/api/products`)
- **GET**: Lists active catalog products. Supports category filter (e.g. `?category=programming`).
- **POST**: Creates a new product. Requires administrative privileges.

### 2. Razorpay Order Creation (`/api/checkout/razorpay`)
- **POST**: Receives amount value, triggers the SDK, and issues a Razorpay Order Transaction Session.

### 3. Payment & Webhook Verification (`/api/checkout/verify`)
- **POST**: Validates signature hashes. Creates the order in MongoDB, reduces product stock levels, credits customer loyalty points, triggers the print-on-demand APIs (Qikink/Printful/Printrove), and sends Resend invoice emails.

### 4. Admin Analytics (`/api/admin/analytics`)
- **GET**: Returns overall earnings metrics, product counts, and historical timelines for Recharts graphs.

---

## 🚀 Deployment Guide

### Deploying to Vercel
1. Install Vercel CLI or connect via the Vercel Dashboard (GitHub integration recommended).
2. Configure all Environment Variables in the project settings on Vercel.
3. Build & Deploy:
   ```bash
   vercel --prod
   ```

### Database & Provider Setup
1. **MongoDB Atlas**: Create a free cluster, whitelist connection IP addresses (or allow `0.0.0.0/0` for serverless), and copy the Mongo URL connection string.
2. **Cloudinary**: Create a media library, grab the cloud name, API key, and secret to allow dynamic dashboard product uploads.
3. **Razorpay**: Toggle into live mode inside the Dashboard, configure API keys, and copy the Webhook endpoint targets.
