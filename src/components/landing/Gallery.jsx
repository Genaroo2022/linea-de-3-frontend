import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchGallery } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const PARALLAX_IMG = "https://images.unsplash.com/photo-1605002713581-123e77bcf83d?w=1920&q=80&auto=format&fit=crop";

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const { data, isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: fetchGallery,
  });

  const images = Array.isArray(data) ? data : data?.gallery || data?.images || data?.data || [];

  return (
    <section id="galeria" className="relative py-32 overflow-hidden">
      {/* Parallax BG */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${PARALLAX_IMG})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(8px) brightness(0.4)",
          WebkitBackdropFilter: "blur(8px) brightness(0.4)",
          backgroundColor: "rgba(5,5,5,0.6)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-championship-white">
            Highlight Reel
          </h2>
          <p className="mt-3 text-tactical-grey font-body text-lg">
            Nuestros trabajos
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => (
                  <Skeleton
                    key={i}
                    className="w-full bg-muted break-inside-avoid"
                    style={{ height: `${200 + (i % 3) * 80}px` }}
                  />
                ))
            : images.map((img, i) => {
                const url = img.url || img.image_url || img.photo || img.src;
                if (!url) return null;
                return (
                  <motion.button
                    key={img.id || i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    viewport={{ once: true }}
                    onClick={() => setSelected(url)}
                    className="break-inside-avoid w-full overflow-hidden group cursor-pointer block"
                  >
                    <img
                      src={url}
                      alt={img.caption || img.title || `Trabajo ${i + 1}`}
                      className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </motion.button>
                );
              })}
        </div>
      </div>

      {/* Replay Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-arena-black/95 flex items-center justify-center p-6"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-championship-white/60 hover:text-championship-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selected}
              alt="Galería ampliada"
              className="max-w-full max-h-[90vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}