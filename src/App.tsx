import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { FaqReviewsPage } from './pages/FaqReviewsPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';

export default function App() {
  const [discordModalOpen, setDiscordModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <Layout
        discordModalOpen={discordModalOpen}
        onOpenDiscord={() => setDiscordModalOpen(true)}
        onCloseDiscord={() => setDiscordModalOpen(false)}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
          <Route path="/faq-reviews" element={<FaqReviewsPage />} />
          <Route
            path="/contact"
            element={<ContactPage onOpenDiscord={() => setDiscordModalOpen(true)} />}
          />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
