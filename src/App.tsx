import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Portfolio = lazy(() => import('./pages/Portfolio').then((m) => ({ default: m.Portfolio })));
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const Packages = lazy(() => import('./pages/Packages').then((m) => ({ default: m.Packages })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Booking = lazy(() => import('./pages/Booking').then((m) => ({ default: m.Booking })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const PageSkeleton: React.FC = () => (
  <div className="container-studio py-16 flex flex-col gap-6" aria-busy="true" aria-label="Loading page">
    <div className="h-8 w-40 rounded-pill rainbow-shimmer" />
    <div className="h-14 w-3/4 max-w-xl rounded-md rainbow-shimmer" />
    <div className="h-6 w-2/3 max-w-lg rounded-md rainbow-shimmer" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
      <div className="h-64 rounded-lg rainbow-shimmer" />
      <div className="h-64 rounded-lg rainbow-shimmer" />
      <div className="h-64 rounded-lg rainbow-shimmer" />
    </div>
  </div>
);

export function App() {
  return (
    <ErrorBoundary>
      <Layout>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/about" element={<About />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </ErrorBoundary>
  );
}

export default App;
