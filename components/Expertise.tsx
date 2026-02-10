'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Zap,
  Building2,
  Target,
  Search,
  Cpu,
  ArrowUpRight,
} from 'lucide-react';

/**
 * Expertise Section - Luxury Real Estate Digital Strategy
 * Theme: Off-White (#F9F8F6) with High-Contrast Espresso (#34271E)
 * Enhanced with Framer Motion for premium cinematic feel.
 */
export function Expertise() {
  const skills = [
    {
      icon: TrendingUp,
      title: 'Performance Marketing',
      description: 'Engineered data-driven acquisition models that maximize yield on high-ticket property portfolios.',
    },
    {
      icon: Zap,
      title: 'Lead Generation Funnels',
      description: 'Bespoke conversion architecture designed to nurture ultra-high-net-worth prospects.',
    },
    {
      icon: Building2,
      title: 'Real Estate Branding',
      description: 'Elevating assets through cinematic storytelling and elite market positioning.',
    },
    {
      icon: Target,
      title: 'Paid Ads Management',
      description: 'Precision targeting across meta-channels with a focus on luxury lifestyle demographics.',
    },
    {
      icon: Search,
      title: 'SEO Strategy',
      description: 'Technical authority and organic visibility strategies for international luxury search intent.',
    },
    {
      icon: Cpu,
      title: 'CRM & Automation',
      description: 'Streamlining elite client journeys through sophisticated automation and CRM integration.',
    },
  ];

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  // Animation variants for individual cards
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#F9F8F6] text-[#34271E] py-32 overflow-hidden selection:bg-[#34271E] selection:text-white">
      
      {/* Background Ambience - Warm Earth Glow */}
      <motion.div 
        animate={{ 
          opacity: [0.02, 0.05, 0.02],
          scale: [1, 1.05, 1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(52,39,30,0.06),transparent_70%)] pointer-events-none" 
      />
      
      <div className="max-w-7xl w-full px-8 z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-24"
        >
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-3">
                <motion.div 
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-[#34271E]" 
                />
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#34271E]/60 font-bold">Specializations</span>
              </div>
              <h2 className="text-6xl lg:text-8xl font-extralight tracking-tighter leading-none text-[#34271E]">
                Core <span className="text-[#34271E]/30 italic font-serif">Expertise</span>
              </h2>
            </motion.div>
            
            <motion.p variants={itemVariants} className="max-w-xs text-[#34271E]/70 font-medium leading-relaxed text-sm lg:text-base border-l-2 border-[#34271E]/20 pl-6 mb-2 italic">
              A comprehensive suite of digital solutions tailored for the European luxury property market.
            </motion.p>
          </div>

          {/* Skills Grid */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#34271E]/10 border border-[#34271E]/10 shadow-2xl"
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ backgroundColor: "#F9F8F6" }}
                  className="group relative p-12 bg-white transition-all duration-700 ease-in-out overflow-hidden cursor-default"
                >
                  {/* Interactive Radial Highlight */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),_rgba(52,39,30,0.03),transparent_60%)] pointer-events-none" />

                  <div className="relative z-10 space-y-8">
                    {/* Icon Container */}
                    <div className="relative">
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="w-14 h-14 flex items-center justify-center rounded-2xl bg-[#F9F8F6] border border-[#34271E]/10 transition-all duration-500 group-hover:border-[#34271E] group-hover:bg-[#34271E] group-hover:shadow-xl"
                      >
                        <Icon className="w-6 h-6 text-[#34271E] transition-all duration-500 group-hover:text-white group-hover:scale-110" />
                      </motion.div>
                      <ArrowUpRight className="absolute -top-1 -right-1 w-4 h-4 text-[#34271E]/20 group-hover:text-[#34271E] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold tracking-tight text-[#34271E]">
                        {skill.title}
                      </h3>
                      <p className="text-[#34271E]/70 font-light leading-relaxed text-sm group-hover:text-[#34271E] transition-colors duration-500">
                        {skill.description}
                      </p>
                    </div>

                    {/* Animated Underline */}
                    <div className="pt-4 overflow-hidden">
                      <div className="h-[2px] w-full bg-[#34271E]/5" />
                      <motion.div 
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.6, ease: "circOut" }}
                        className="h-[2px] w-full bg-[#34271E]" 
                      />
                    </div>
                  </div>

                  {/* Number Overlay */}
                  <span className="absolute bottom-6 right-8 text-9xl font-black text-[#34271E]/[0.03] select-none pointer-events-none transition-all duration-1000 group-hover:text-[#34271E]/[0.07] group-hover:scale-110 group-hover:-rotate-3">
                    0{index + 1}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Aesthetic Side Accents */}
      <motion.div 
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "circOut" }}
        className="absolute top-0 right-[15%] w-px h-full bg-gradient-to-b from-transparent via-[#34271E]/10 to-transparent origin-top" 
      />
      <motion.div 
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
        className="absolute top-0 left-[15%] w-px h-full bg-gradient-to-b from-transparent via-[#34271E]/10 to-transparent origin-top" 
      />
    </section>
  );
}