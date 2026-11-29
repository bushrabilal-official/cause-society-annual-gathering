import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { X } from 'lucide-react';
import { EVENT_DATA } from './config/eventData';
import { SmoothScrollProvider } from './motion/SmoothScrollProvider';
import { IntroPreloader } from './components/ui/IntroPreloader';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { EventIntroduction } from './sections/EventIntroduction';
import { WhyAttend } from './sections/WhyAttend';
import { EventHighlights } from './sections/EventHighlights';
import { AttractionsSpotlight } from './sections/AttractionsSpotlight';
import { ActivitiesAndSurprises } from './sections/ActivitiesAndSurprises';
import { AviorVenue } from './sections/AviorVenue';
import { LeadershipMessages } from './sections/LeadershipMessages';
import { MemoriesArchive } from './sections/MemoriesArchive';
import { EventTimeline } from './sections/EventTimeline';
import { FaqSection } from './sections/FaqSection';
import { DiscountRegistration } from './sections/DiscountRegistration';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './sections/Footer';
import { AlumniPage } from './components/invitations/AlumniPage';
import { FacultyInvitationModal } from './components/invitations/FacultyInvitationModal';
import { LeadershipPage } from './components/invitations/LeadershipPage';
import { EDITORIAL_EASE } from './motion/variants';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [alumniPageOpen, setAlumniPageOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#alumni'
  );
  const [leadershipPageOpen, setLeadershipPageOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#leadership'
  );
  const [facultyModalOpen, setFacultyModalOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#alumni') {
        setAlumniPageOpen(true);
      } else if (window.location.hash === '#leadership') {
        setLeadershipPageOpen(true);
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    if (!posterModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPosterModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterModalOpen]);

  const handleOpenAlumniPage = () => {
    window.history.replaceState(null, '', '#alumni');
    setAlumniPageOpen(true);
  };

  const handleCloseAlumniPage = () => {
    setAlumniPageOpen(false);
    if (window.location.hash === '#alumni') {
      window.history.replaceState(null, '', '#hero');
    }
  };

  const handleOpenLeadershipPage = () => {
    window.history.replaceState(null, '', '#leadership');
    setLeadershipPageOpen(true);
  };

  const handleCloseLeadershipPage = () => {
    setLeadershipPageOpen(false);
    if (window.location.hash === '#leadership') {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  };

  const handleRegisterClick = () => {
    window.open(EVENT_DATA.registration.googleFormUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#0b071a] text-[#f8f4ec]">
          {!introDone && <IntroPreloader onComplete={() => setIntroDone(true)} />}

          <ScrollProgressBar />

          <Navbar
            onOpenPosterModal={() => setPosterModalOpen(true)}
            onOpenLeadershipPage={handleOpenLeadershipPage}
          />

          <main>
            {/* 1. Hero (Dark) */}
            <HeroSection
              onOpenPosterModal={() => setPosterModalOpen(true)}
              onRegisterClick={handleRegisterClick}
              onOpenAlumniPage={handleOpenAlumniPage}
              onOpenFacultyCard={() => setFacultyModalOpen(true)}
            />

            {/* 2. Event Introduction (Old Parchment) */}
            <EventIntroduction />

            {/* 3. Why Attend (Dark) */}
            <WhyAttend />

            {/* 4. Event Highlights (Old Parchment) */}
            <EventHighlights />

            {/* 5. Qawali Night & Gorilla Special Attraction (Dark) */}
            <AttractionsSpotlight />

            {/* 6. Activities, Games & Mystery Surprises (Old Parchment) */}
            <ActivitiesAndSurprises />

            {/* 7. AVIOR Marquee Venue (Dark) */}
            <AviorVenue />

            {/* 8. Compact Leadership Preview Strip (Old Parchment -> Opens Dedicated Leadership Page) */}
            <LeadershipMessages onOpenLeadershipPage={handleOpenLeadershipPage} />

            {/* 9. Memories Archive — Photos & Videos Together (Dark) */}
            <MemoriesArchive />

            {/* 10. Event Timeline (Dark) */}
            <EventTimeline />

            {/* 11. Frequently Asked Questions (Old Parchment) */}
            <FaqSection />

            {/* 12. Discount, Pass Tiers & Payment Accounts (Dark) */}
            <DiscountRegistration />

            {/* 13. Final Registration CTA (Single Closing Registration Placement) */}
            <FinalCTA onRegisterClick={handleRegisterClick} />
          </main>

          {/* 14. Campaign Footer */}
          <Footer onOpenLeadershipPage={handleOpenLeadershipPage} />

          {/* Official Event Poster Lightbox Modal */}
          <AnimatePresence>
            {posterModalOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Official Venue Poster"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setPosterModalOpen(false)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070412]/90 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[90vh] max-w-lg overflow-hidden rounded-2xl border border-[#e6b84c]/45 bg-[#0b071a] shadow-2xl"
                >
                  <button
                    type="button"
                    aria-label="Close official poster"
                    onClick={() => setPosterModalOpen(false)}
                    className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#e6b84c]/50 bg-[#070412]/80 text-[#f8f4ec] hover:bg-[#130c2b] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <img
                    src={EVENT_DATA.media.officialPoster}
                    alt="Official Cause Society Annual Gathering × Qawali Evening Venue Poster"
                    className="max-h-[85vh] w-auto object-contain"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Special Dedicated Alumni Homecoming Page */}
          <AnimatePresence>
            {alumniPageOpen && (
              <AlumniPage onClose={handleCloseAlumniPage} />
            )}
          </AnimatePresence>

          {/* Dedicated Official Leadership Messages Page */}
          <AnimatePresence>
            {leadershipPageOpen && (
              <LeadershipPage onClose={handleCloseLeadershipPage} />
            )}
          </AnimatePresence>

          {/* Royal Parchment Faculty Invitation Card Modal */}
          <AnimatePresence>
            {facultyModalOpen && (
              <FacultyInvitationModal
                onClose={() => setFacultyModalOpen(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
