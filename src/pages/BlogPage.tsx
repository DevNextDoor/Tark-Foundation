import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, PenLine, Rss } from 'lucide-react';

export const BlogPage = () => {
  return (
    <div className="min-h-screen bg-tark-navy flex flex-col overflow-hidden relative">

      {/* Background glow blobs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-tark-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-tark-blue/10 rounded-full blur-3xl pointer-events-none" />

      {/* Gold top rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-tark-gold to-transparent opacity-60" />

      {/* Back link */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-32">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-tark-gold hover:text-yellow-400 transition-colors text-sm font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </a>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-2xl mx-auto">

          {/* Animated icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center mb-10"
          >
            <div className="relative w-24 h-24">
              {/* Pulsing ring */}
              <span className="absolute inset-0 rounded-full border border-tark-gold/30 animate-ping opacity-30" />
              <span className="absolute inset-2 rounded-full border border-tark-gold/20 animate-ping opacity-20 animation-delay-300" />
              <div className="absolute inset-0 rounded-full bg-tark-gold/10 border border-tark-gold/30 flex items-center justify-center">
                <PenLine className="w-9 h-9 text-tark-gold" />
              </div>
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full border border-tark-gold/30 bg-tark-gold/10 mb-6"
          >
            <Rss className="w-3.5 h-3.5 text-tark-gold" />
            <span className="text-tark-gold text-[11px] font-bold uppercase tracking-[0.2em]">
              Coming Soon
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-serif text-white text-5xl md:text-6xl leading-tight mb-4"
          >
            The TARK <span className="italic text-tark-gold">Blog</span>
          </motion.h1>

          {/* Gold rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-14 h-[3px] bg-tark-gold rounded-full mx-auto mb-6"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-gray-300 font-light text-base md:text-lg leading-relaxed mb-10"
          >
            Insights on debate, diplomacy, critical thinking, and youth leadership.
            Our writers are sharpening their arguments — check back soon.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <a
              href="/programs"
              className="inline-flex items-center gap-2 bg-tark-gold text-tark-navy px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-yellow-400 transition-all duration-300 shadow-lg shadow-tark-gold/20"
            >
              Explore Our Programs
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative grid line */}
      <div className="relative z-10 border-t border-white/10 mt-16">
        <div className="container mx-auto px-6 md:px-12 py-6 flex items-center justify-center">
          <p className="text-white/30 text-xs uppercase tracking-widest font-medium">
            TARK Foundation · Perspectives & Insights
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
