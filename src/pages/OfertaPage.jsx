import { Helmet } from 'react-helmet-async';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Pricing from '../components/Pricing';
import CTA from '../components/CTA';
import Breadcrumbs from '../components/Breadcrumbs';
import Footer from '../components/Footer';

const OfertaPage = () => {
  return (
    <>
      <Helmet>
        <title>Oferta i wycena systemu rezerwacji | BroSystems</title>
        <meta
          name="description"
          content="Pakiet Start iCal od 130 zł/msc (do 5 pokoi) oraz indywidualna wycena pełnego systemu rezerwacji, Channel Managera API i stron WWW dla obiektów noclegowych."
        />
        <link rel="canonical" href="https://brosystems.pl/oferta" />
      </Helmet>
      <TopBar />
      <Navbar />
      <main style={{ paddingTop: '112px' }}>
        <div className="container" style={{ paddingTop: '1.25rem' }}>
          <Breadcrumbs paths={[{ name: 'Strona Główna', url: '/' }, { name: 'Oferta i wycena', url: '/oferta' }]} />
        </div>
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default OfertaPage;
