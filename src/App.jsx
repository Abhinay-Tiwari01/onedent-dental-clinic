import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';
import ScrollToTop from './components/common/ScrollToTop/ScrollToTop';
import WhatsAppFAB from './components/common/WhatsAppFAB/WhatsAppFAB';
import AppRoutes from './routes/AppRoutes';
import { useScrollToTop } from './hooks/useScroll';
import { useServiceWorker } from './hooks/useServiceWorker';
import './styles/global.css';
import './components/common/WhatsAppFAB/WhatsAppFAB.css';
// import './components/common/LanguageSwitcher/LanguageSwitcher.css';

const App = () => {
  useScrollToTop();
  const { needRefresh, updateServiceWorker } = useServiceWorker();

  return (
    <LanguageProvider>
      <div className="app-layout">
        <Header />
        <main className="main-content">
          <AppRoutes />
        </main>
        <Footer />
        <ScrollToTop />
        <WhatsAppFAB />

        {needRefresh && (
          <div className="pwa-update-toast">
            <span>New version available!</span>
            <button onClick={updateServiceWorker}>Update Now</button>
          </div>
        )}
      </div>
    </LanguageProvider>
  );
};

export default App;