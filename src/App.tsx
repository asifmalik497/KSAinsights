import React, { Suspense, lazy, Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './i18n';
import { FirebaseProvider } from './contexts/FirebaseContext';
import { DeviceProvider } from './contexts/DeviceContext';
import Layout from './components/Layout';
import { ViewTracker } from './components/ViewTracker';

const Home = lazy(() => import('./pages/Home'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Blog = lazy(() => import('./pages/Blog'));
const Services = lazy(() => import('./pages/Services'));
const ExpatHub = lazy(() => import('./pages/ExpatHub'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Consultancy = lazy(() => import('./pages/Consultancy'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const ContentLab = lazy(() => import('./pages/ContentLab'));
const News = lazy(() => import('./pages/News'));
const Guides = lazy(() => import('./pages/Guides'));
const HigherEducation = lazy(() => import('./pages/HigherEducation'));
const SEODashboard = lazy(() => import('./pages/SEODashboard'));
const AiCertifications = lazy(() => import('./pages/AiCertifications'));

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-paper">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-primary/15 border-t-secondary rounded-full animate-spin" />
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary/60">
        Loading KSA Insights...
      </span>
    </div>
  </div>
);

class RouteErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Route chunk load error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center bg-paper px-4">
          <div className="bg-white p-10 rounded-3xl border border-gray-100 premium-shadow text-center max-w-md">
            <h2 className="text-2xl font-serif font-bold text-primary mb-3">Page Unavailable</h2>
            <p className="text-sm text-gray-500 mb-6">
              A network interruption occurred while loading this page. Please refresh to try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="emerald-gradient text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <FirebaseProvider>
      <DeviceProvider>
        <Router>
          <ViewTracker />
          <Layout>
            <RouteErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/higher-education" element={<HigherEducation />} />
                  <Route path="/certifications/ai-900" element={<AiCertifications />} />
                  <Route path="/ai-certifications" element={<AiCertifications />} />
                  <Route path="/ai-900" element={<AiCertifications />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<Blog />} />
                  <Route path="/news" element={<News />} />
                  <Route path="/guides" element={<Guides />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/expat-hub" element={<ExpatHub />} />
                  <Route path="/expat-calculator" element={<ExpatHub />} />
                  <Route path="/iqama-calculator" element={<ExpatHub />} />
                  <Route path="/exit-reentry-calculator" element={<ExpatHub />} />
                  <Route path="/qiwa-calculator" element={<ExpatHub />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/consultancy" element={<Consultancy />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/content-lab" element={<ContentLab />} />
                  <Route path="/admin/seo" element={<SEODashboard />} />
                  <Route path="/seo-dashboard" element={<SEODashboard />} />
                </Routes>
              </Suspense>
            </RouteErrorBoundary>
          </Layout>
        </Router>
      </DeviceProvider>
    </FirebaseProvider>
  );
}

export default App;
