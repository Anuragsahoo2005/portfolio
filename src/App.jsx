import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Preloader from "./components/Preloader";
import ProfileModal from "./components/ProfileModal";

function App() {
  const [loading, setLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
  // After 2.5 seconds: hide robot, open the profile popup
  const openTimer = setTimeout(() => {
    setLoading(false);
    setShowProfile(true);
  }, 2500);

  // After 6.5 seconds (4 seconds of popup): close it automatically
  const closeTimer = setTimeout(() => {
    setShowProfile(false);
  }, 6500);

  return () => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
  };
}, []);

  const closeProfile = useCallback(() => setShowProfile(false), []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      <Navbar onProfileClick={() => setShowProfile(true)} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
      <WhatsAppButton />

      <AnimatePresence>
        {showProfile && <ProfileModal onClose={closeProfile} />}
      </AnimatePresence>
    </>
  );
}

export default App;