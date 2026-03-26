import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import portraitImage from "@/assets/manifesto/Diego.jpg";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

export default function Manifesto() {
  const ref = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const updateIsDesktop = () => setIsDesktop(mediaQuery.matches);

    updateIsDesktop();
    mediaQuery.addEventListener("change", updateIsDesktop);

    return () => mediaQuery.removeEventListener("change", updateIsDesktop);
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-arena-black">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[70vh]">
        <div className="relative overflow-hidden min-h-[420px] md:min-h-[70vh]">
          <motion.div
            style={isDesktop ? { y: imgY } : undefined}
            className="absolute inset-0 lg:inset-y-[-2%]"
          >
            <img
              src={portraitImage}
              alt="Barbero con estilo"
              className="w-full h-full object-cover object-center md:object-[center_20%] lg:object-center"
              style={{ filter: "contrast(1.15) brightness(0.85)" }}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-arena-black/80 md:to-arena-black pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-arena-black via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-stadium-grass/8 blur-3xl pointer-events-none" />
        </div>

        <div className="relative flex flex-col justify-center px-10 md:px-16 py-20 bg-arena-black">
          <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-stadium-grass/30" />

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <span className="text-stadium-grass font-body text-xs uppercase tracking-[0.35em] mb-6 block">
              — El Manifiesto
            </span>

            <h2
              className="font-display italic text-4xl md:text-5xl lg:text-6xl font-black text-championship-white leading-tight"
              style={{ textShadow: "3px 3px 0px rgba(73,255,0,0.12)" }}
            >
              Cada corte<br />es el partido<br />más importante.
            </h2>

            <p className="mt-8 text-tactical-grey font-body text-lg leading-relaxed max-w-sm">
              En Línea de 3 no hacemos cortes. Ejecutamos tácticas de precisión.
              Cada línea trazada, cada detalle, es la diferencia entre un jugador
              y una leyenda.
            </p>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-10 h-px bg-stadium-grass"
            />

            <a
              href="#reservar"
              className="inline-block mt-10 px-8 py-3 border border-[hsl(152_56%_28%)] bg-[hsl(152_56%_28%_/_0.10)] text-white font-body text-sm uppercase tracking-widest hover:bg-[hsl(152_56%_28%_/_0.90)] transition-colors duration-300"
            >
              Reservar Turno
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
