# Lab Test Appointment

A TypeScript React app with role-separated areas for Admin and Client.

**Developed by:** Raminder Jangao - Fullstack Developer

## Features
- **Admin Panel**: Dashboard, appointment management, category management, and post management
- **Client Portal**: Home, book appointments, view appointments, browse categories and posts
- **Authentication**: Client registration and login system with admin access
- **Category Management**: Create and manage test categories with photos
- **Post Management**: Create posts and announcements for clients
- **Appointment Booking**: Full CRUD operations for appointments
- **Responsive Design**: Fully responsive, works on all devices
- **LocalStorage**: All data persists automatically

## Getting Started

### Local Development

1. Install dependencies
```bash
npm install
```

2. Start development server
```bash
npm run dev
```

3. Open the App
- Visit `http://localhost:5173`
- Register as a client or login with admin credentials

### Admin Credentials
- **Email**: `admin@gmail.com`
- **Password**: `admin123`

## Project Structure
```
src/
  components/
    Accordion.tsx
    Footer.tsx
    ProtectedRoute.tsx
    AuthAwareHome.tsx
  context/
    AuthContext.tsx
    CategoryContext.tsx
    PostContext.tsx
    AppointmentContext.tsx
  layouts/
    AdminLayout.tsx
    ClientLayout.tsx
  pages/
    PublicHome.tsx
    Login.tsx
    Register.tsx
  roles/
    admin/
      Dashboard.tsx
      Appointments.tsx
      CategoryManagement.tsx
      PostManagement.tsx
    client/
      Home.tsx
      BookAppointment.tsx
      MyAppointments.tsx
  routes/
    AppRoutes.tsx
  App.tsx
  main.tsx
  index.css
```

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI (if not already installed)
```bash
npm install -g vercel
```

2. Login to Vercel
```bash
vercel login
```

3. Deploy
```bash
vercel
```

4. For production deployment
```bash
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Vite settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Click "Deploy"

### Vercel Configuration

The project includes `vercel.json` with:
- ✅ SPA routing support (all routes redirect to index.html)
- ✅ Asset caching for optimal performance
- ✅ Build and deployment settings

### Build Process

```bash
npm run build
```

This will:
- Type-check the TypeScript code
- Build optimized production assets
- Output to `dist/` directory

### Preview Production Build

```bash
npm run preview
```

## Developer

**Raminder Jangao** - Fullstack Developer

## Technology Stack

- **Frontend**: React 18.2.0 + TypeScript
- **Routing**: React Router DOM 6.28.0
- **Build Tool**: Vite 5.4.10
- **Deployment**: Vercel

## Notes
- All data is stored in localStorage for demo purposes
- Replace localStorage with real backend API for production
- Update authentication to use secure token-based auth
- Add proper error handling and loading states
