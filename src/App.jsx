import { Suspense, lazy, useEffect } from 'react'
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import IntroCurtain from './components/IntroCurtain'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Services from './pages/Services'
import Work from './pages/Work'
import { SITE } from './config/site'

const Admin = lazy(() => import('./pages/Admin'))

const ROUTE_TITLES = {
  '/': `${SITE.name} — ${SITE.tagline}`,
  '/services': `Services — ${SITE.name}`,
  '/pricing': `Pricing — ${SITE.name}`,
  '/work': `Work & Portfolio — ${SITE.name}`,
  '/about': `About — ${SITE.name}`,
  '/contact': `Contact — ${SITE.name}`,
  '/admin': `Admin Dashboard — ${SITE.name}`,
}

function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1"
    >
      {children}
    </motion.main>
  )
}

function AdminLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-[#F2A64A]" />
    </div>
  )
}

function AppLayout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.title = ROUTE_TITLES[location.pathname] || ROUTE_TITLES['/']
  }, [location.pathname])

  const handleExitComplete = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#14243A] text-[#F7F5EF]">
      {!isAdminRoute && <IntroCurtain />}
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageShell>
                <Home />
              </PageShell>
            }
          />
          <Route
            path="/services"
            element={
              <PageShell>
                <Services />
              </PageShell>
            }
          />
          <Route
            path="/pricing"
            element={
              <PageShell>
                <Pricing />
              </PageShell>
            }
          />
          <Route
            path="/work"
            element={
              <PageShell>
                <Work />
              </PageShell>
            }
          />
          <Route
            path="/about"
            element={
              <PageShell>
                <About />
              </PageShell>
            }
          />
          <Route
            path="/contact"
            element={
              <PageShell>
                <Contact />
              </PageShell>
            }
          />
          <Route
            path="/admin"
            element={
              <PageShell>
                <Suspense fallback={<AdminLoader />}>
                  <Admin />
                </Suspense>
              </PageShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      {!isAdminRoute && <FloatingWhatsApp />}
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppLayout />
      </HashRouter>
    </MotionConfig>
  )
}
