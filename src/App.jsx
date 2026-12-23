import { useEffect } from "react";
import { Routes, Route, useParams, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Experts from "./components/Experts.jsx";
import Courses from "./components/Courses.jsx";
import Features from "./components/Features.jsx";
import Journey from "./components/Journey.jsx";
import Tech from "./components/Tech.jsx";
import Eligibility from "./components/Eligibility.jsx";
import Accreditation from "./components/Accreditation.jsx";
import Testimonial from "./components/Testimonial.jsx";
import Faq from "./components/Faq.jsx";
import { Contact } from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingButtons from "./components/Floatingbuttons.jsx";
import OfferPopup from "./components/Offerpopup.jsx";
import StickyBanner from "./components/Stickybanner.jsx";
import CourseDetail from "./components/Coursedetail.jsx";

// Scrolls to #section after navigation, or to the top on a new page
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(
        () => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }),
        80
      );
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <Experts />
      <Courses />
      <Features />
      <Journey />
      <Tech />
      <Eligibility />
      <Accreditation />
      <Testimonial />
      <Faq />
      <Contact />
      <StickyBanner />
      {/* OfferPopup now lives in App so it survives route changes */}
    </>
  );
}

// CourseDetail expects a `slug` prop, so read it from the URL here
function CoursePage() {
  const { slug } = useParams();
  return <CourseDetail slug={slug} />;
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses/:slug" element={<CoursePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />

      {/* Rendered once, no key. It watches the route itself and re-opens on every change. */}
      <OfferPopup />
    </>
  );
}