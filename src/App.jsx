import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import TopTechLanding from "./pages/TopTechLanding.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<TopTechLanding />} />
        <Route
          path="/services"
          element={<TopTechLanding initialSection="services" />}
        />
        <Route
          path="/about"
          element={<TopTechLanding initialSection="why-us" />}
        />
        <Route
          path="/contact"
          element={<TopTechLanding initialSection="contact" />}
        />

        {/* Real URLs for Smart Solutions & LED Screens */}
        <Route
          path="/solutions/:slug"
          element={<TopTechLanding pageType="solution" />}
        />
        <Route
          path="/led-screen/:slug"
          element={<TopTechLanding pageType="led" />}
        />
        <Route path="/led-screen" element={<TopTechLanding pageType="led" />} />

        <Route path="*" element={<TopTechLanding />} />
      </Routes>
    </>
  );
}
