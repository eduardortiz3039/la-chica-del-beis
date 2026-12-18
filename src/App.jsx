import { useEffect } from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header.jsx";
import Flash from "./components/Flash.jsx";
import RouteSweep from "./components/RouteSweep.jsx";
import GameHud from "./components/GameHud.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Noticias from "./pages/Noticias.jsx";
import Articulo from "./pages/Articulo.jsx";
import QuienEs from "./pages/QuienEs.jsx";
import Contacto from "./pages/Contacto.jsx";

const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -14 },
};

function PageWrap({ children }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return (
    <motion.div
      className="page-fade"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <a className="skip-link" href="#contenido-principal">Saltar al contenido</a>
      <Header />
      <main id="contenido-principal">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrap><Home /></PageWrap>} />
            <Route path="/noticias" element={<PageWrap><Noticias /></PageWrap>} />
            <Route path="/noticias/:id" element={<PageWrap><Articulo /></PageWrap>} />
            <Route path="/quien-es" element={<PageWrap><QuienEs /></PageWrap>} />
            <Route path="/contacto" element={<PageWrap><Contacto /></PageWrap>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <RouteSweep />
      <Flash />
      <GameHud />
    </>
  );
}
