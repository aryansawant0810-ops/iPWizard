'use client';

import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import Hero3D from '@/components/Hero3D';
import { Layers, Zap, Shield } from 'lucide-react';

const navVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 1.2, ease: "easeOut", delay: 0.2 }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.6
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 3D Background */}
      <Hero3D />

      {/* Content Wrapper */}
      <div className="relative z-10">
        
        {/* Header */}
        <motion.header 
          variants={navVariants}
          initial="hidden"
          animate="visible"
          className="fixed top-0 left-0 w-full h-24 px-6 sm:px-12 flex justify-between items-center z-50 pointer-events-auto"
        >
          <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-white to-[#00d2ff] bg-clip-text text-transparent">
            ELEGANCE
          </div>
          
          <nav className="hidden md:flex space-x-12 text-sm uppercase tracking-widest text-white/60 font-medium">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>

          <button className="bg-white/5 backdrop-blur-[12px] border border-[#00d2ff]/30 px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold shadow-[0_0_30px_rgba(0,210,255,0.3)] text-[#00d2ff] transition-all">
            Get Started
          </button>
        </motion.header>

        {/* Hero Section */}
        <section className="h-screen pt-48 flex flex-col justify-start items-start text-left px-6 sm:px-12 max-w-7xl mx-auto pointer-events-none">
          <div className="max-w-4xl">
            <motion.h1 
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="font-serif text-[60px] sm:text-[120px] leading-[0.9] font-light tracking-tight mb-8 drop-shadow-2xl text-white"
            >
              Digital <br className="md:hidden" />
              <span className="italic text-[#00d2ff]">
                Elegance.
              </span>
            </motion.h1>
            
            <motion.p 
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-lg text-white/50 max-w-md leading-relaxed pointer-events-auto"
            >
              Experience the pinnacle of web craftsmanship. A dark luxury aesthetic powered by cutting-edge 3D rendering.
            </motion.p>
          </div>
        </section>

        {/* Features Below Fold */}
        <section id="features" className="min-h-screen px-6 py-24 sm:px-12 max-w-7xl mx-auto flex flex-col justify-center relative">
          <div className="mb-16 text-center sm:text-left">
            <h2 className="font-serif text-4xl sm:text-5xl text-white">
              Uncompromising <span className="italic text-white/50">Quality</span>
            </h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Card 1 */}
            <motion.div variants={cardVariants} className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-8 rounded-2xl group hover:bg-white/10 transition-all duration-500">
              <div className="w-8 h-8 rounded-lg bg-[#00d2ff]/20 flex items-center justify-center mb-4 text-[#00d2ff]">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-2 text-white">Glassmorphism</h3>
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Frosted glass aesthetics achieved through precise backdrop filters, creating infinite depth and sophisticated layering.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={cardVariants} className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-8 rounded-2xl group hover:bg-white/10 transition-all duration-500">
              <div className="w-8 h-8 rounded-lg bg-[#00d2ff]/20 flex items-center justify-center mb-4 text-[#00d2ff]">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-2 text-white">WebGL Performance</h3>
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Utilizing React Three Fiber for a flawless 60 FPS rendering cycle out-of-the-box, ensuring butter-smooth interactivity.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={cardVariants} className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-8 rounded-2xl group hover:bg-white/10 transition-all duration-500">
              <div className="w-8 h-8 rounded-lg bg-[#00d2ff]/20 flex items-center justify-center mb-4 text-[#00d2ff]">
                <Shield className="w-4 h-4" />
              </div>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-2 text-white">Elite Standards</h3>
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Crafted using principles from premium visual designs, where typography, color, and spacing coalesce into a flawless experience.
              </p>
            </motion.div>
          </motion.div>
          
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </section>
        
      </div>
    </main>
  );
}
