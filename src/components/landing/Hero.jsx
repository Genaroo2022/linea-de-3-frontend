import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMG = "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&q=80&auto=format&fit=crop";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Ken Burns BG */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Estadio de fútbol"
          className="w-full h-full object-cover animate-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-arena-black/80 via-arena-black/50 to-pitch-graphite" />
      </div>

      {/* Sideline rules */}
      <div className="absolute top-0 left-6 w-px h-full bg-stadium-grass/10" />
      <div className="absolute top-0 right-6 w-px h-full bg-stadium-grass/10" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center"
        >
          {/* Logo */}
          <h1
            className="font-display italic text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-championship-white leading-none"
            style={{
              textShadow: "4px 4px 0px rgba(73, 255, 0, 0.2), 8px 8px 0px rgba(73, 255, 0, 0.08)",
            }}
          >
            Línea de 3
          </h1>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-4 text-sm md:text-base font-body font-light text-championship-white/80 uppercase tracking-widest"
          >
            Barber Shop
          </motion.p>
        </motion.div>

        {/* CTA */}
        <motion.a
          href="#reservar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 px-8 py-3 border border-[hsl(152_56%_28%)] bg-[hsl(152_56%_28%_/_0.10)] text-white font-body text-sm uppercase tracking-widest hover:bg-[hsl(152_56%_28%_/_0.90)] transition-colors duration-300"
        >
          Reservar Turno
        </motion.a>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-championship-white/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

