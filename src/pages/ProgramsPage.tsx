import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ArrowLeft, HelpCircle, ExternalLink } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '@studio-freight/react-lenis';
import { primaryPrograms } from '../data/programs';

export const ProgramsPage = () => {
  const location = useLocation();
  const lenis = useLenis();
  const [activeModal, setActiveModal] = useState<(typeof primaryPrograms)[number] | null>(null);
  const [highlightedProgramId, setHighlightedProgramId] = useState<string | null>(null);

  const orderedPrograms = [...primaryPrograms].sort(
    (a, b) => Number(Boolean(b.isActive)) - Number(Boolean(a.isActive))
  );

  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = 'unset';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = 'unset';
      lenis?.start();
    };
  }, [activeModal, lenis]);

  useEffect(() => {
    const programId = location.state?.openProgramId;
    if (programId) {
      const selectedProgram = primaryPrograms.find((program) => program.id === programId);
      if (selectedProgram) {
        setHighlightedProgramId(programId);
        setActiveModal(selectedProgram);
        setTimeout(() => {
          const element = document.getElementById(programId);
          element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 250);
      }
    }
  }, [location.state?.openProgramId]);

  return (
    <section className="min-h-screen bg-tark-navy text-white py-16 px-6 md:px-12 relative overflow-x-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-tark-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Top Navigation Row */}
        <div className="mb-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-tark-gold hover:text-yellow-500 transition-colors text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </a>
        </div>

        {/* Header Intro */}
        <div className="max-w-2xl mb-20">
          <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Nurturing Thinkers & <br />
            <span className="text-tark-gold italic font-medium">Rational Leaders</span>
          </h1>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {orderedPrograms.map((program, idx) => {
            const IconComponent = program.icon || HelpCircle;
            return (
              <motion.div
                key={program.id}
                id={program.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => {
                  setHighlightedProgramId(program.id);
                  setActiveModal(program);
                }}
                className={`group cursor-pointer bg-[#0f1e36] hover:bg-[#132542] rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between shadow-xl relative overflow-hidden ${
                  highlightedProgramId === program.id
                    ? 'border-tark-gold/60 ring-2 ring-tark-gold/25'
                    : program.isActive
                      ? 'border-tark-gold/40 hover:border-tark-gold/60'
                      : 'border-white/5 hover:border-tark-gold/30'
                }`}
              >
                <div>
                  {/* Media Mask */}
                  <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 border border-white/5 relative bg-tark-navy">
                    <div className="absolute inset-0 bg-tark-navy/30 group-hover:bg-transparent transition-colors duration-300 z-10" />
                    <img
                      src={program.image}
                      alt={program.title}
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        program.isActive
                          ? 'grayscale-0 group-hover:scale-102'
                          : 'grayscale group-hover:grayscale-0 group-hover:scale-102'
                      }`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-block bg-tark-gold/5 border border-tark-gold/30 text-tark-gold text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                      {program.badge}
                    </span>
                    {program.isActive && (
                      <span className="inline-flex items-center gap-1.5 bg-tark-gold/15 border border-tark-gold/40 text-tark-gold text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-tark-gold animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-white group-hover:text-tark-gold transition-colors mb-3">
                    {program.title}
                  </h3>

                  <p className="text-white/60 text-sm font-light leading-relaxed mb-6">
                    {program.description}
                  </p>
                </div>

                <div>
                  {/* Action Button: Form Link (Card Level) */}
                  {program.status && program.formUrl ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevents layout from opening popup modal simultaneously
                        window.open(program.formUrl, '_blank', 'noopener,noreferrer');
                      }}
                      className="w-full mb-6 bg-tark-gold hover:bg-yellow-500 text-tark-navy font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform active:scale-[0.98]"
                    >
                      {program.buttonText}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <div className="w-full mb-6 bg-white/5 text-white/40 font-medium py-3 px-4 rounded-xl text-xs text-center border border-white/5 cursor-not-allowed">
                      {program.buttonText}
                    </div>
                  )}

                  {/* Micro Action Bar */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-tark-gold transition-colors">
                      Learn More / Details
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-tark-gold group-hover:text-tark-navy text-white transition-all">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Details Modal Popup Window */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative w-full max-w-4xl max-h-[85vh] bg-[#0b1b3d] border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl z-10"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 md:p-10 space-y-8 pb-24"
              >

                {/* Header Context Banner */}
                <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-tark-gold text-[10px] font-bold uppercase tracking-widest">
                        {activeModal?.badge}
                      </span>
                      {activeModal?.isActive && (
                        <span className="inline-flex items-center gap-1.5 bg-tark-gold/15 border border-tark-gold/40 text-tark-gold text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-tark-gold animate-pulse" />
                          Active
                        </span>
                      )}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif text-white">
                      {activeModal?.title}
                    </h2>
                    {activeModal?.details?.tagline && (
                      <p className="text-tark-gold/90 text-sm md:text-base font-serif italic mt-1.5">
                        {activeModal.details.tagline}
                      </p>
                    )}
                  </div>

                  {/* Action Button: Form Link (Popup Window Level) */}
                  {activeModal?.status && activeModal?.formUrl ? (
                    <button
                      onClick={() => window.open(activeModal.formUrl, '_blank', 'noopener,noreferrer')}
                      className="inline-flex items-center justify-center gap-2 bg-tark-gold hover:bg-yellow-500 text-tark-navy font-bold px-6 py-3.5 rounded-xl text-sm transition-all shadow-lg transform active:scale-95 whitespace-nowrap self-start md:self-center"
                    >
                      Fill Participation Form
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="inline-flex items-center justify-center gap-2 bg-white/5 text-white/40 font-medium px-6 py-3.5 rounded-xl text-sm border border-white/5 cursor-not-allowed whitespace-nowrap self-start md:self-center">
                      {activeModal?.buttonText}
                    </div>
                  )}
                </div>

                {/* Detailed Overview */}
                <div className="space-y-3">
                  <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">Program Overview</h4>
                  <p className="text-white/80 text-sm md:text-base font-light leading-relaxed">
                    {activeModal?.details?.overview}
                  </p>
                </div>

                {/* Central Theme (Optional) */}
                {activeModal?.details?.centralTheme && (
                  <div className="bg-tark-gold/5 border border-tark-gold/25 rounded-2xl p-5 md:p-6 space-y-2.5">
                    <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">
                      Central Theme
                    </h4>
                    <p className="text-white font-serif text-base md:text-lg leading-snug">
                      {activeModal.details.centralTheme.title}
                    </p>
                    <p className="text-white/75 text-sm font-light leading-relaxed">
                      {activeModal.details.centralTheme.description}
                    </p>
                  </div>
                )}

                {/* Adaptive Grid Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                  {activeModal?.details?.sectionOneItems && (
                    <div className="space-y-4">
                      <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">
                        {activeModal?.details?.sectionOneTitle || 'Key Parameters'}
                      </h4>
                      <ul className="space-y-3">
                        {activeModal.details.sectionOneItems.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-white/70 font-light leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-tark-gold mt-1.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeModal?.details?.sectionTwoTags && (
                    <div className="space-y-4">
                      <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">
                        {activeModal?.details?.sectionTwoTitle || 'Classifications'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeModal.details.sectionTwoTags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white/90 font-medium tracking-wide shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Edition Timeline (Optional) */}
                {activeModal?.details?.timelineItems && (
                  <div className="space-y-4 pt-2">
                    <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">
                      {activeModal.details.timelineTitle || 'Timeline'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeModal.details.timelineItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-1"
                        >
                          <span className="text-tark-gold text-xs font-bold uppercase tracking-wider block">
                            {item.date}
                          </span>
                          <p className="text-white/90 text-sm font-medium">
                            {item.event}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Vision (Optional) */}
                {activeModal?.details?.vision && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-tark-gold text-xs font-bold uppercase tracking-widest">
                      The Vision
                    </h4>
                    <p className="text-white/80 text-sm md:text-base font-light leading-relaxed">
                      {activeModal.details.vision}
                    </p>
                  </div>
                )}

                {/* Bottom Impact Frame */}
                {activeModal?.details?.footerText && (
                  <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 md:p-6 text-center mt-4">
                    <p className="text-white/60 text-xs md:text-sm font-light italic leading-relaxed">
                      {activeModal.details.footerText}
                    </p>
                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};