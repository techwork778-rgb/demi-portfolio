'use client';

import React from 'react';
import { Phone, Mail, MessageCircle, Building2, ArrowUpRight } from 'lucide-react';

/**
 * Contact Section - Ultra-Luxury Executive Layout
 * Updated with Deep Espresso (#34271E) & Warm Earth Palette
 */
export function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Direct',
      description: 'Phone line available during business hours',
      value: '+971 52 273 4530',
      href: 'tel:+971522734530',
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Send detailed inquiries',
      value: 'demi@deenpropertiesuae.com',
      href: 'mailto:demi@deenpropertiesuae.com',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Preferred method for quick responses',
      value: '+971 52 273 4530',
      href: 'https://wa.me/971522734530',
    },
    {
      icon: Building2,
      title: 'D E E N Properties',
      description: 'Company contact number',
      value: '+971 50 885 8144',
      href: 'tel:+971508858144',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white py-24 overflow-hidden">
      
      {/* Background Ambience - Espresso Deep Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(52,39,30,0.15),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl w-full px-8 z-10">
        <div className="space-y-20">
          
          {/* Header Section */}
          <div className="space-y-6 text-center max-w-3xl mx-auto">
            <h2 className="text-5xl lg:text-7xl font-extralight tracking-tighter leading-tight text-[#f5ebe0]">
              Let’s <span className="text-[#34271E] italic font-serif">Connect</span>
            </h2>
            <p className="text-[#d6ccc2]/40 text-lg font-light tracking-wide leading-relaxed">
              Available for strategic consulting and luxury real estate partnerships across the EMEA region.
            </p>
          </div>

          {/* Contact Grid - Espresso Glass */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group relative block p-10 rounded-2xl border border-[#34271E]/30 bg-[#34271E]/10 backdrop-blur-xl transition-all duration-500 ease-out hover:bg-[#34271E]/20 hover:border-[#d6ccc2]/40 hover:-translate-y-2 overflow-hidden"
                >
                  {/* Card Glow Effect - Warm Highlight */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-[radial-gradient(circle_at_top_right,_rgba(214,204,194,0.03),transparent_60%)] pointer-events-none" />
                  
                  <div className="flex flex-col h-full justify-between space-y-8 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#34271E]/40 border border-[#34271E]/50 group-hover:border-[#d6ccc2]/50 transition-colors duration-500">
                        <Icon className="w-5 h-5 text-[#d6ccc2]/60 group-hover:text-white transition-colors" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-[#34271E] group-hover:text-[#d6ccc2] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-sm uppercase tracking-[0.3em] text-[#d6ccc2]/30 font-semibold group-hover:text-[#d6ccc2]/50 transition-colors">
                        {method.title}
                      </h3>
                      <p className="text-[#d6ccc2]/20 font-light text-sm">
                        {method.description}
                      </p>
                      <p className="text-xl lg:text-2xl font-light tracking-tight text-[#f5ebe0] group-hover:text-white transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </div>

                  {/* Aesthetic Espresso Border Accent */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#34271E] via-[#d6ccc2]/20 to-transparent group-hover:w-full transition-all duration-1000" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Aesthetic Accents - Espresso Lines */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex items-center gap-4">
          <div className="w-12 h-px bg-[#34271E]" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#34271E] font-bold">Global Operations</span>
        </div>
      </div>
    </section>
  );
}