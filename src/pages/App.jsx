import { lazy, Suspense, useEffect } from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import Home from "./Home.jsx";

const Models3D = lazy(() => import("./Models.jsx"));
const Websites = lazy(() => import("./Websites.jsx"));
const TailorMade = lazy(() => import("./Tailorsite.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function PageFallback() {
  return (
    <div
      className="min-h-screen bg-black flex items-center justify-center"
      aria-busy="true"
      aria-label="Carregando página"
    >
      <div className="w-8 h-8 rounded-full border-2 border-purple-500/30 border-t-cyan-400 animate-spin" />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <ScrollToTop />
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/modelos-3d" element={<Models3D />} />
              <Route path="/sites" element={<Websites />} />
              <Route path="/sistemas-gestao" element={<TailorMade />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </HashRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
