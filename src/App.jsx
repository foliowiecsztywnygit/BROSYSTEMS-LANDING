import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Routes, Route, Navigate } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import WhyMe from './components/WhyMe';
import SystemProcess from './components/SystemProcess';
import LiveSiteDemo from './components/LiveSiteDemo';
import Portfolio from './components/Portfolio';
import CommissionCalculator from './components/CommissionCalculator';
import Pricing from './components/Pricing';
import SelectedArticles from './components/SelectedArticles';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import NotFound from './pages/NotFound';
import ServicePage from './pages/ServicePage';
import BlogIndex from './pages/BlogIndex';
import OfertaPage from './pages/OfertaPage';
import ThankYou from './pages/ThankYou';
import ScrollToTop from './components/ScrollToTop';

const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const DemoPage = lazy(() => import('./pages/DemoPage'));
const CampaignPage = lazy(() => import('./pages/CampaignPage'));

const Home = () => (
  <>
    <Helmet>
      <title>BroSystems — System rezerwacji i strony dla obiektów noclegowych</title>
      <meta
        name="description"
        content="Przyjmuj rezerwacje ze swojej strony bez oddawania 15–18% portalom. System rezerwacji, kalendarz Booking.com/Airbnb i strony WWW dla pensjonatów i domków w Zakopanem, na Podhalu, w Szczyrku i całej Polsce."
      />
      <link rel="canonical" href="https://brosystems.pl/" />
    </Helmet>
    <TopBar />
    <Navbar />
    <main>
      <Hero />
      <Partners />
      <WhyMe />
      <SystemProcess />
      <LiveSiteDemo />
      <Portfolio />
      <CommissionCalculator />
      <Pricing />
      <SelectedArticles />
      <FAQ />
      <CTA />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <>
      <ScrollToTop />
      <CookieBanner />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oferta" element={<OfertaPage />} />
          <Route path="/strony-dla-pensjonatow" element={<ServicePage pageKey="strony-dla-pensjonatow" />} />
          <Route path="/strony-dla-apartamentow" element={<ServicePage pageKey="strony-dla-apartamentow" />} />
          <Route path="/wdrozenia-hotres" element={<Navigate to="/oferta" replace />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/polityka-prywatnosci" element={<Privacy />} />
          <Route path="/regulamin" element={<Terms />} />
          <Route path="/sukces" element={<ThankYou />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/witaj" element={<CampaignPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
