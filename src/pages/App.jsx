import { lazy } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "../components/layout/Layout.jsx";
import Home from "./Home.jsx";

// Cada página interna só é baixada quando alguém entra nela
const Models3D = lazy(() => import("./Models.jsx"));
const Websites = lazy(() => import("./Websites.jsx"));
const TailorMade = lazy(() => import("./Tailorsite.jsx"));
const NotFound = lazy(() => import("./NotFound.jsx"));

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/modelos-3d" element={<Models3D />} />
          <Route path="/sites" element={<Websites />} />
          <Route path="/sistemas-gestao" element={<TailorMade />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
