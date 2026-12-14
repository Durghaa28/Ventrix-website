import { useCallback, useState } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import Chatbot from './components/Chatbot.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Careers from './pages/Careers.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Privacy from './pages/Privacy.jsx';
import AdminLogin from './admin/AdminLogin.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import Overview from './admin/Overview.jsx';
import Applications from './admin/Applications.jsx';
import Enquiries from './admin/Enquiries.jsx';
import Jobs from './admin/Jobs.jsx';
import Portfolio from './admin/Portfolio.jsx';
import Waitlist from './admin/Waitlist.jsx';
import Content from './admin/Content.jsx';

const INTRO_KEY = 'ventrix_intro_seen';

// Layout for all public pages: navbar, page content, footer and floating buttons
function PublicLayout() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <Chatbot />
    </>
  );
}

function App() {
  // The logo loading screen is shown once per browser session
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_KEY) !== 'yes';
    } catch (error) {
      return false;
    }
  });

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, 'yes');
    } catch (error) {
      // storage blocked: the screen simply shows again next time
    }
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <LoadingScreen onFinish={finishIntro} />}
      <ScrollToTop />
      <Routes>
        {/* Public website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin demo (no navbar/footer/chatbot) */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />}>
          <Route index element={<Overview />} />
          <Route path="applications" element={<Applications />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="waitlist" element={<Waitlist />} />
          <Route path="content" element={<Content />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
