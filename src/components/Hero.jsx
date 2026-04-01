import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
      id="hero"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-primary-container/8 blur-[120px]" 
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/8 blur-[100px]" 
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(138,235,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(138,235,255,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Eyebrow badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant/15 mb-8"
          >
            <Sparkles size={14} className="text-primary-container" />
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              AI-Powered Enterprise Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[1.05] mb-6"
          >
            <span className="text-on-surface">Orchestrate your </span>
            <br className="hidden sm:block" />
            <span className="text-on-surface">entire enterprise </span>
            <br className="hidden sm:block" />
            <span className="gradient-text tracking-tighter">workflow with AI</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mb-10"
          >
            Scalable infrastructure designed for the world's most demanding
            datasets. AI that learns, adapts, and executes at the speed of light.
          </motion.p>

          {/* CTA buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#cta"
              className="gradient-btn px-8 py-4 rounded-xl text-base font-semibold flex items-center gap-2 group shadow-lg shadow-primary-container/10"
            >
              Start Free Trial
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl text-base font-medium text-on-surface-variant border border-outline-variant/20 hover:border-primary/40 hover:text-primary transition-all duration-300 backdrop-blur-sm"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-outline-variant/10 w-full max-w-lg"
          >
            {[
              { value: '5K+', label: 'Companies' },
              { value: '99.9%', label: 'Uptime' },
              { value: '10M+', label: 'API Calls/Day' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs text-on-surface-variant mt-1 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
