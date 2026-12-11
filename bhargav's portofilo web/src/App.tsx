import { lazy, Suspense, useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientCanvas } from './components/AmbientCanvas';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
);
const FeaturedPage = lazy(() =>
  import('./pages/FeaturedPage').then((m) => ({ default: m.FeaturedPage })),
);

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    html.style.scrollBehavior = prevBehavior;
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-zinc-400 font-mono text-sm">
      <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin mb-3" />
      <span>Loading portfolio...</span>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black relative">
        <ScrollProgress />
        <AmbientCanvas />
        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/featured" element={<FeaturedPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
