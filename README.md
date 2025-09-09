# Nike E-commerce Store

A modern, full-stack e-commerce application built with Next.js 15, featuring Nike products with a beautiful, responsive design.

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Neon PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: Better Auth
- **State Management**: Zustand
- **Linting**: ESLint

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- A Neon PostgreSQL database (sign up at [neon.tech](https://neon.tech))
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd nike-ecomm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="your_neon_database_connection_string"
   
   # Better Auth
   BETTER_AUTH_SECRET="your_random_secret_key_here"
   
   # Optional: Google OAuth (if you want social login)
   GOOGLE_CLIENT_ID="your_google_client_id"
   GOOGLE_CLIENT_SECRET="your_google_client_secret"
   ```

4. **Set up the database**
   ```bash
   # Generate migration files
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed the database with Nike products
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── api/products/          # API routes for products
│   ├── page.tsx              # Homepage
│   └── layout.tsx            # Root layout
├── components/
│   ├── ProductCard.tsx       # Individual product card
│   └── ProductGrid.tsx       # Product grid layout
├── hooks/
│   └── useProducts.ts        # Custom hook for product data
├── lib/
│   ├── auth.ts              # Better Auth configuration
│   ├── db/
│   │   ├── index.ts         # Database connection
│   │   ├── schema.ts        # Database schema
│   │   └── seed.ts          # Database seeding script
│   └── store/
│       └── products.ts      # Zustand store for products
└── ...
```

## 🗄️ Database Schema

The application uses two main tables:

### Products Table
- `id` - Primary key
- `name` - Product name
- `description` - Product description
- `price` - Product price (decimal)
- `image` - Product image URL
- `category` - Product category
- `brand` - Product brand (defaults to 'Nike')
- `createdAt` - Creation timestamp
- `updatedAt` - Update timestamp

### Users Table
- `id` - Primary key
- `email` - User email (unique)
- `name` - User name
- `createdAt` - Creation timestamp
- `updatedAt` - Update timestamp

## 🎯 Features

- ✅ Responsive design with Tailwind CSS
- ✅ Product catalog with Nike items
- ✅ Database integration with Drizzle ORM
- ✅ State management with Zustand
- ✅ TypeScript for type safety
- ✅ Modern Next.js 15 App Router
- ✅ Authentication ready (Better Auth)
- ✅ Database seeding with sample Nike products

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema changes to database
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run db:seed` - Seed database with sample data

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This Next.js app can be deployed on any platform that supports Node.js:
- Netlify
- Railway
- Render
- AWS
- Google Cloud

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Database Connection Issues
- Ensure your `DATABASE_URL` is correct
- Check that your Neon database is active
- Verify network connectivity

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run lint`

### Environment Variables
- Ensure `.env.local` exists and has correct values
- Restart development server after changing env vars

For more help, please open an issue on GitHub.
