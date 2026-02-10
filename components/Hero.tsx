'use client';

import React from 'react';
import { Mail, Linkedin, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';

/**
 * Hero Component - High-Contrast Light Executive Portfolio
 * Enhanced with premium Framer Motion animations
 */
export function Hero() {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.5, ease: [0.19, 1, 0.22, 1] },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      x: [0, 10, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#F9F8F6] text-[#34271E] overflow-hidden selection:bg-[#34271E] selection:text-white">

      {/* Background Decorative Elements - Subtle Warm Glows */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#34271e]/5 blur-[120px] rounded-full"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-5%] left-[-5%] w-[500px] h-[500px] bg-[#d6ccc2]/20 blur-[100px] rounded-full"
      />

      <div className="max-w-7xl w-full px-8 py-20 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">

        {/* Left Column: Content (6/12) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-12"
        >

          <div className="space-y-6">
            {/* Status Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#34271e]/30 bg-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34271e] opacity-30"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34271e]"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#34271e] font-bold">Available for Strategic Consulting</span>
            </motion.div>

            {/* Typography Section */}
            <div className="space-y-2">
              <motion.h1 variants={itemVariants} className="text-7xl md:text-8xl lg:text-[100px] font-extralight tracking-tighter leading-[0.9] text-[#34271E]">
                DEMI  <br />
                <span className="text-[#34271e]/40 italic font-serif">ELVIRE RUDOLPH</span>
              </motion.h1>
              <motion.h2 variants={itemVariants} className="text-lg md:text-xl font-medium text-[#34271e]/80 tracking-[0.15em] uppercase pt-4">
                Head of Digital Marketing <span className="mx-2 text-[#34271e]/40">|</span> Real Estate Europe
              </motion.h2>
            </div>

            <motion.p variants={itemVariants} className="text-xl text-[#1a140f] font-light leading-relaxed max-w-lg border-l-2 border-[#34271e] pl-6 italic">
              "Architecting high-performance digital ecosystems for the world's most prestigious property portfolios."
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 pt-4">

            {/* CALL NOW */}
            <motion.a
              href="tel:+971522734530"
              whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-10 py-4 bg-[#34271e] text-white text-sm font-semibold tracking-widest uppercase transition-all duration-500 hover:bg-[#1a140f] overflow-hidden inline-flex items-center justify-center"
            >
              <span className="relative z-10 flex items-center gap-2">
                Call Now
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </motion.a>


            {/* WHATSAPP MESSAGE */}
            <motion.a
              href="https://wa.me/971522734530"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, backgroundColor: "#34271e", color: "#ffffff" }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 border-2 border-[#34271e] text-[#34271e] text-sm font-bold tracking-widest uppercase transition-all duration-500 inline-flex items-center justify-center"
            >
              Direct Message
            </motion.a>

          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className="flex gap-5 pt-4">
            {[
              {
                icon: Linkedin,
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/yourusername' 
              },
              {
                icon: Mail,
                label: 'Email',
                href: 'mailto:demi@deenpropertiesuae.com' 
              },
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                href: 'https://wa.me/971522734530' 
              },
              {
                icon: Instagram,
                label: 'Instagram',
                href: 'https://instagram.com/yourusername' 
              }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-[#34271e]/20 bg-white text-[#34271e] transition-all duration-500 hover:border-[#34271e] hover:bg-[#34271e] hover:text-white hover:shadow-lg group"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4 transition-transform group-hover:scale-110" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Portrait */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 relative group lg:h-[80vh] flex items-center justify-center"
        >
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="relative w-full aspect-[4/5] lg:h-full max-h-[700px] rounded-2xl overflow-hidden border border-[#34271e]/10 shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]"
          >
            <Image
              src="/demi.jpg"
              alt="Demi Elvire Rudolph Portrait"
              fill
              className="object-cover object-center transition-all duration-1000 ease-in-out scale-105 group-hover:scale-110"
              priority
            />

            {/* Floating Info Tag */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute bottom-8 left-8 z-20 p-5 backdrop-blur-xl bg-white/95 border border-[#34271e]/10 rounded-xl shadow-2xl max-w-[220px] transition-all duration-500 group-hover:translate-y-[-10px]"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#34271e] mb-1 font-black">Expertise</p>
              <p className="text-xs font-semibold text-[#1a140f] leading-tight">Luxury Market Penetration & Global Growth Strategy</p>
            </motion.div>
          </motion.div>

          {/* Decorative Back Frame */}
          <motion.div
            animate={{
              rotate: [0, 2, 0],
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -z-10 -right-4 -bottom-4 w-full h-full border-2 border-[#34271e]/20 rounded-2xl"
          />
        </motion.div>

      </div>

      {/* Vertical Side Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute right-8 bottom-12 hidden lg:flex flex-col items-center gap-4"
      >
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="[writing-mode:vertical-lr] text-[10px] uppercase tracking-[0.5em] text-[#34271e] font-black"
        >
          Scroll to explore
        </motion.span>
        <motion.div
          animate={{ height: [0, 48, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[2px] bg-gradient-to-b from-[#34271e] to-transparent"
        />
      </motion.div>
    </section>
  );
}