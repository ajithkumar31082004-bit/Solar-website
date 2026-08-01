import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from '@/context/ThemeContext'
import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ProtectedRoute from '@/components/layout/ProtectedRoute'

// Lazy loaded pages
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const Products = lazy(() => import('@/pages/Products'))
const ProductDetail = lazy(() => import('@/pages/ProductDetail'))
const Projects = lazy(() => import('@/pages/Projects'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const Contact = lazy(() => import('@/pages/Contact'))
const Login = lazy(() => import('@/pages/Login'))
const Register = lazy(() => import('@/pages/Register'))
const EMICalculator = lazy(() => import('@/pages/EMICalculator'))
const SavingsCalculator = lazy(() => import('@/pages/SavingsCalculator'))
const AIRecommendation = lazy(() => import('@/pages/AIRecommendation'))
const RooftopConfigurator = lazy(() => import('@/pages/RooftopConfigurator'))
const CustomerDashboard = lazy(() => import('@/pages/dashboard/CustomerDashboard'))
const AdminDashboard = lazy(() => import('@/pages/dashboard/AdminDashboard'))
const Analytics = lazy(() => import('@/pages/dashboard/Analytics'))
const Installations = lazy(() => import('@/pages/dashboard/Installations'))
const Invoices = lazy(() => import('@/pages/dashboard/Invoices'))
const Payments = lazy(() => import('@/pages/dashboard/Payments'))
const ServiceRequests = lazy(() => import('@/pages/dashboard/ServiceRequests'))
const AdminProducts = lazy(() => import('@/pages/dashboard/AdminProducts'))
const AdminCustomers = lazy(() => import('@/pages/dashboard/AdminCustomers'))
const AdminTechnicians = lazy(() => import('@/pages/dashboard/AdminTechnicians'))
const Reports = lazy(() => import('@/pages/dashboard/Reports'))

// Layout wrapper that conditionally renders Navbar/Footer
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation()
  const dashboardRoutes = ['/dashboard', '/admin']
  const authRoutes = ['/login', '/register']
  const isDashboard = dashboardRoutes.some(r => location.pathname.startsWith(r))
  const isAuth = authRoutes.some(r => location.pathname.startsWith(r))

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      {!isDashboard && !isAuth && <Navbar />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </main>
      {!isDashboard && !isAuth && <Footer />}
      <ChatbotWidget />
    </div>
  )
}

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <AppLayout>
              <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:slug" element={<ProductDetail />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/emi-calculator" element={<EMICalculator />} />
                  <Route path="/savings-calculator" element={<SavingsCalculator />} />
                  <Route path="/ai-recommendation" element={<AIRecommendation />} />
                  <Route path="/configurator" element={<RooftopConfigurator />} />

                  {/* Auth Routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Customer Dashboard */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute role="customer">
                      <CustomerDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/dashboard/installations" element={
                    <ProtectedRoute role="customer">
                      <Installations />
                    </ProtectedRoute>
                  } />
                  <Route path="/dashboard/invoices" element={
                    <ProtectedRoute role="customer">
                      <Invoices />
                    </ProtectedRoute>
                  } />
                  <Route path="/dashboard/payments" element={
                    <ProtectedRoute role="customer">
                      <Payments />
                    </ProtectedRoute>
                  } />
                  <Route path="/dashboard/service-requests" element={
                    <ProtectedRoute role="customer">
                      <ServiceRequests />
                    </ProtectedRoute>
                  } />

                  {/* Admin Dashboard */}
                  <Route path="/admin" element={
                    <ProtectedRoute role="admin">
                      <AdminDashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/analytics" element={
                    <ProtectedRoute role="admin">
                      <Analytics />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/products" element={
                    <ProtectedRoute role="admin">
                      <AdminProducts />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/customers" element={
                    <ProtectedRoute role="admin">
                      <AdminCustomers />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/technicians" element={
                    <ProtectedRoute role="admin">
                      <AdminTechnicians />
                    </ProtectedRoute>
                  } />
                  <Route path="/admin/reports" element={
                    <ProtectedRoute role="admin">
                      <Reports />
                    </ProtectedRoute>
                  } />
                </Routes>
              </Suspense>
            </AppLayout>
          </BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'toast-solar',
              duration: 4000,
            }}
          />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
