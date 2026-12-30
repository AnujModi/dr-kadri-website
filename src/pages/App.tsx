import { useState, Suspense } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useGoogleAnalytics } from "../hooks/useGoogleAnalytics";
import { usePageExit } from "../hooks/usePageExit";
import { lazyPage } from "../utils/lazyPage";

// Eager load critical components (above-the-fold)
import Home from "./Home";
import NotFound from "./NotFound";
import PageTransition from "../components/PageTransition";
import MobileMenu from "../components/MobileMenu";
import ScrollProgress from "../components/ScrollProgress";
import ScrollToTop from "../components/ScrollToTop";
import Footer from "../components/Footer";
import Img from "../components/Img";
import MobileActionBar from "../components/MobileActionBar";
import TopBar from "../components/TopBar";

// Lazy load non-critical route components
const Contact = lazyPage(() => import("./Contact"));
const About = lazyPage(() => import("./About"));
const PatientInfo = lazyPage(() => import("./PatientInfo"));
const OurTeam = lazyPage(() => import("./OurTeam"));
const DoctorBio = lazyPage(() => import("./DoctorBio"));
const TeamStaff = lazyPage(() => import("./TeamStaff"));
const OfficeTour = lazyPage(() => import("./OfficeTour"));
const PeriodontalDisease = lazyPage(() => import("./PeriodontalDisease"));
const NonSurgicalProcedures = lazyPage(() => import("./NonSurgicalProcedures"));
const SurgicalProcedures = lazyPage(() => import("./SurgicalProcedures"));
const TMJ = lazyPage(() => import("./TMJ"));
const ReferringDoctors = lazyPage(() => import("./ReferringDoctors"));
const Disclaimer = lazyPage(() => import("./Disclaimer"));

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { location, pageKey, leaving } = usePageExit();

  // Track page views with Google Analytics
  useGoogleAnalytics();

  return (
    <div className="min-h-screen bg-cream">
      <ScrollProgress />
      <ScrollToTop />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[90] focus:bg-gray-900 focus:px-4 focus:py-3 focus:text-white">Skip to main content</a>
      <TopBar />

      <nav aria-label="Primary" className="p-4 sm:p-6 2xl:p-8 border-b border-gray-200 flex gap-4 justify-between items-center sticky top-0 bg-[#FDFBF7]/90 backdrop-blur-md z-40">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0 xl:shrink-0">
          {/* Logo Image - Increased size to h-16 */}
          <Img
            zoom={false}
            src="/images/logo.jpeg"
            alt="Carrollton Periodontics home"
            sizes="96px"
            className="h-12 sm:h-16 w-auto object-contain transition-transform group-hover:scale-105"
            priority
          />

          {/* Text Branding Stack */}
          <div className="flex flex-col">
            {/* Line 1: Large & Bold */}
            <span className="text-sm sm:text-2xl xl:text-lg min-[1700px]:text-2xl font-bold tracking-tighter uppercase leading-none">
              Carrollton Periodontics
            </span>

            {/* Line 2: Half Size & Spaced */}
            <span className="text-[9px] sm:text-[12px] font-medium tracking-[0.15em] sm:tracking-[0.3em] uppercase text-gray-600 leading-relaxed">
              & Implant Dentistry
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex flex-1 min-w-0 items-center justify-end gap-4 min-[1700px]:gap-8">
          <Link to="/patient-info" className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest text-gray-600 hover:text-black transition-colors">Patient Information</Link>
          <Link to="/periodontal-disease" className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest text-gray-600 hover:text-black transition-colors">Periodontal Disease</Link>
          <Link to="/non-surgical-procedures" className="flex flex-col items-center text-gray-600 hover:text-black transition-colors">
            <span className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest">Non-Surgical</span>
            <span className="text-[9px] uppercase tracking-widest text-gray-600">Procedures</span>
          </Link>
          <Link to="/surgical-procedures" className="flex flex-col items-center text-gray-600 hover:text-black transition-colors">
            <span className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest">Surgical</span>
            <span className="text-[9px] uppercase tracking-widest text-gray-600">Procedures</span>
          </Link>
          <Link to="/tmj" className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest text-gray-600 hover:text-black transition-colors">TMJ</Link>
          <Link to="/referring-doctors" className="flex flex-col items-center text-gray-600 hover:text-black transition-colors">
            <span className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest">Referring</span>
            <span className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest">Doctors</span>
          </Link>
          <Link to="/contact" className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest text-gray-600 hover:text-black transition-colors">Contact</Link>
          <Link to="/our-team" className="whitespace-nowrap text-xs min-[1700px]:text-sm uppercase tracking-wider min-[1700px]:tracking-widest text-gray-600 hover:text-black transition-colors">Our Team</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          className="xl:hidden shrink-0 min-h-11 text-sm uppercase tracking-widest font-medium"
        >
          Menu —
        </button>
      </nav>

      {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} />}

      <main id="main" data-leaving={leaving}>
        {/* One boundary: the current page stays visible while the next one loads. */}
        <Suspense>
          <Routes location={location} key={pageKey}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/patient-info/:section?" element={<PageTransition><PatientInfo /></PageTransition>} />
            <Route path="/periodontal-disease/:section?" element={<PageTransition><PeriodontalDisease /></PageTransition>} />
            <Route path="/non-surgical-procedures/:section?" element={<PageTransition><NonSurgicalProcedures /></PageTransition>} />
            <Route path="/surgical-procedures/:section?" element={<PageTransition><SurgicalProcedures /></PageTransition>} />
            <Route path="/tmj" element={<PageTransition><TMJ /></PageTransition>} />
            <Route path="/referring-doctors/:section?" element={<PageTransition><ReferringDoctors /></PageTransition>} />
            <Route path="/disclaimer" element={<PageTransition><Disclaimer /></PageTransition>} />
            <Route path="/our-team" element={<PageTransition><OurTeam /></PageTransition>} />
            <Route path="/our-team/staff" element={<PageTransition><TeamStaff /></PageTransition>} />
            <Route path="/our-team/office-tour" element={<PageTransition><OfficeTour /></PageTransition>} />
            <Route path="/our-team/:id" element={<PageTransition><DoctorBio /></PageTransition>} />
            <Route path="/meet-dr-moses" element={<Navigate to="/our-team/dr-moses" replace />} />
            <Route path="/meet-dr-hazeka" element={<Navigate to="/our-team/dr-hazeka" replace />} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}