import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Megaphone, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { eventBannerData } from '../data/eventBanner';
import { primaryPrograms } from '../data/programs';

export const EventBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const navigate = useNavigate();

  // Auto-minimize after configured duration (if greater than 0)
  useEffect(() => {
    const delay = eventBannerData.autoMinimizeDelayMs ?? 8000;
    if (delay > 0) {
      const timer = setTimeout(() => {
        setIsMinimized(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNavigateToEvent = () => {
    setIsMinimized(true);

    // If an external or direct URL is provided, open it
    if (eventBannerData.linkUrl) {
      if (eventBannerData.linkUrl.startsWith('http://') || eventBannerData.linkUrl.startsWith('https://')) {
        window.open(eventBannerData.linkUrl, '_blank', 'noopener,noreferrer');
      } else {
        navigate(eventBannerData.linkUrl);
      }
      return;
    }

    // Default: navigate to /programs and open the configured or active program modal
    const activeProgram = primaryPrograms.find((p) => p.isActive);
    const programId = eventBannerData.targetProgramId || activeProgram?.id || primaryPrograms[0]?.id;
    if (!programId) return;
    navigate('/programs', { state: { openProgramId: programId } });
    setTimeout(() => {
      const program = document.getElementById(programId);
      if (program) {
        program.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 600);
  };

  // If disabled in data file or dismissed by user, do not render
  if (!eventBannerData.enabled || !isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence mode="wait">
        {!isMinimized ? (
          <motion.div
            key="expanded-card"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
            className="bg-tark-navy rounded-2xl shadow-2xl overflow-hidden w-[calc(100vw-2rem)] sm:w-80 border border-white/10"
          >
            {/* Elegant Gold Accent Top Bar */}
            <div className="h-1.5 bg-gradient-to-r from-tark-gold to-yellow-400 w-full" />

            <div className="p-5 sm:p-6 relative">
              {/* Dismiss / Close Button */}
              <button
                onClick={() => setIsVisible(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-1.5 rounded-full"
                aria-label="Close notification"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Event Badge */}
              <div className="flex items-center gap-2 mb-3">
                <Megaphone className="w-4 h-4 text-tark-gold" />
                <span className="text-tark-gold text-[10px] font-bold uppercase tracking-widest">
                  {eventBannerData.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-serif text-white mb-2 leading-tight">
                {eventBannerData.title}
              </h3>

              {/* Description */}
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                {eventBannerData.description}
              </p>

              {/* Call to Action Button */}
              <button
                onClick={handleNavigateToEvent}
                className="w-full group flex items-center justify-center gap-2 bg-tark-gold hover:bg-yellow-500 text-tark-navy px-4 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
              >
                {eventBannerData.buttonText}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="minimized-fab"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMinimized(false)}
            className="bg-tark-navy text-tark-gold p-4 rounded-full shadow-2xl border border-white/10 hover:border-tark-gold/50 transition-colors relative"
            aria-label="View Ongoing Event"
          >
            {/* Pulse indicator when minimized */}
            <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tark-gold opacity-60"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-tark-gold border-2 border-tark-navy"></span>
            </span>
            <Calendar className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EventBanner;