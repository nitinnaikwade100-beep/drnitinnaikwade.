import { Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { routes, notFoundRoute, metaForPath } from './routes';
import { Navbar, Footer, MobileBottomBar, WhatsAppFloat } from './components/layout';

function ScrollAndMeta() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = metaForPath(location.pathname);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [location.pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollAndMeta />
      <Navbar />
      <main className="grow">
        <Suspense fallback={<div className="py-24 text-center text-muted">Loading…</div>}>
          <Routes>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<route.component />} />
            ))}
            <Route path="*" element={<notFoundRoute.component />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
    </div>
  );
}
