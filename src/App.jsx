import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Home             from './pages/Home'
import CoursesPage      from './pages/CoursesPage'
import CertificationsPage from './pages/CertificationsPage'
import PlacementsPage   from './pages/PlacementsPage'
import CorporatePage    from './pages/CorporatePage'
import AboutPage        from './pages/AboutPage'
import ContactPage      from './pages/ContactPage'
import LoginPage        from './pages/LoginPage'
import SignupPage       from './pages/SignupPage'
import GetStartedPage   from './pages/GetStartedPage'

// Routes that should hide the shared Navbar & Footer
const AUTH_ROUTES = ['/login', '/signup', '/get-started']

export default function App() {
  const { pathname } = useLocation()
  const isAuthRoute  = AUTH_ROUTES.includes(pathname)

  return (
    <>
      {!isAuthRoute && <Navbar />}
      <main>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/courses"        element={<CoursesPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/placements"     element={<PlacementsPage />} />
          <Route path="/corporate"      element={<CorporatePage />} />
          <Route path="/about"          element={<AboutPage />} />
          <Route path="/contact"        element={<ContactPage />} />
          <Route path="/login"          element={<LoginPage />} />
          <Route path="/signup"         element={<SignupPage />} />
          <Route path="/get-started"    element={<GetStartedPage />} />
          {/* Catch-all */}
          <Route path="*"               element={<Home />} />
        </Routes>
      </main>
      {!isAuthRoute && <Footer />}
    </>
  )
}
