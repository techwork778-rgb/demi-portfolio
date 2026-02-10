'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Premium Counter Component
 */
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  // Extract number and suffix (e.g., "10M+" -> 10, "M+")
  const numericPart = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 40,
    stiffness: 80,
  });
  
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      // Small delay to let the card animation finish first
      setTimeout(() => motionValue.set(numericPart), 200);
    }
  }, [isInView, numericPart, motionValue]);

  const displayValue = useTransform(springValue, (latest) => 
    Math.round(latest).toLocaleString() + suffix
  );

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}

export function About() {
  const stats = [
    { number: '7+', label: 'Years Experience' },
    { number: '50+', label: 'Global Campaigns' },
    { number: '10M+', label: 'Growth Generated' },
    { number: '5', label: 'Countries Managed' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#000] text-white py-32 overflow-hidden">
      
      {/* Background Depth Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#34271E]/10 rounded-full blur-[150px] pointer-events-none" 
      />
      
      <div className="max-w-7xl w-full px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Left Column - Narrative Content */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-12"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="h-px bg-[#34271E]" 
                />
                <span className="text-xs uppercase tracking-[0.4em] text-[#d6ccc2]/40 font-medium">My Impact</span>
              </div>
              
              <h2 className="text-6xl lg:text-8xl font-extralight tracking-tighter leading-none text-[#f5ebe0]">
                Defining <br />
                <motion.span 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-[#34271E] italic"
                >
                  Excellence.
                </motion.span>
              </h2>
            </div>

            <div className="space-y-8 max-w-xl">
              <p className="text-2xl text-[#d6ccc2]/80 font-light leading-snug">
                I architect digital ecosystems for elite European property brands, turning market potential into dominant presence.
              </p>

              <div className="space-y-6 text-[#d6ccc2]/40 font-light leading-relaxed text-lg border-l border-[#34271E] pl-8">
                <p>
                  Specializing in the luxury real estate sector, my methodology bridges the gap between high-end branding and aggressive performance marketing. 
                </p>
                <p>
                  Every campaign is a synthesis of data-driven intelligence and aesthetic precision, ensuring that "luxury" is not just a label, but a measurable result in ROI.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 lg:gap-8 relative">
            <div className="absolute inset-0 bg-[#34271E]/10 blur-3xl rounded-full scale-75 pointer-events-none" />

            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                viewport={{ once: true }}
                className={`
                  group relative p-10 lg:p-12 rounded-3xl border border-[#34271E]/20 
                  bg-gradient-to-br from-[#34271E]/20 to-transparent 
                  backdrop-blur-2xl transition-all duration-700 ease-out
                  hover:-translate-y-2 hover:border-[#d6ccc2]/30 hover:bg-[#34271E]/30
                  ${index % 2 !== 0 ? 'lg:translate-y-12' : ''}
                `}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_0%,_rgba(214,204,194,0.05),transparent_70%)] rounded-3xl" />
                
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#34271E] group-hover:bg-[#d6ccc2] transition-colors duration-500" 
                />

                <div className="relative z-10 space-y-4">
                  <span className="block text-5xl lg:text-6xl font-extralight tracking-tighter text-[#f5ebe0] group-hover:scale-105 transition-transform duration-500 origin-left">
                    <Counter value={stat.number} />
                  </span>
                  
                  <div className="space-y-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "2rem" }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.7 }}
                      className="h-[1px] bg-[#34271E] group-hover:bg-[#d6ccc2]/50" 
                    />
                    <p className="text-[10px] lg:text-xs text-[#d6ccc2]/40 font-semibold tracking-[0.25em] uppercase group-hover:text-[#d6ccc2]/80 transition-colors duration-500">
                      {stat.label}
                    </p>
                  </div>
                </div>

                <div className="absolute -inset-px rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Aesthetic Border Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#34271E]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#34271E]/50 to-transparent" />
    </section>
  );
}