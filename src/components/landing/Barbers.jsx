import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBarbers } from "@/lib/api";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function BarberCard({ barber, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group relative border border-border/30 bg-card/50 overflow-hidden hover:border-stadium-grass/30 transition-all duration-500"
    >
      {/* Floodlight glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-stadium-grass/0 to-stadium-grass/0 group-hover:from-stadium-grass/5 group-hover:to-transparent transition-all duration-700 pointer-events-none" />

      {/* Avatar */}
      {barber.avatar_url || barber.image_url || barber.photo ? (
        <div className="relative aspect-square overflow-hidden">
          <img
            src={barber.avatar_url || barber.image_url || barber.photo}
            alt={barber.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            style={{ filter: "contrast(1.1)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-arena-black/80 via-transparent to-transparent" />
        </div>
      ) : (
        <div className="aspect-square bg-secondary flex items-center justify-center">
          <span className="text-5xl font-display text-championship-white/20">
            {barber.name?.[0]?.toUpperCase()}
          </span>
        </div>
      )}

      {/* Info */}
      <div className="relative p-5">
        <h3 className="font-display text-xl text-championship-white">
          {barber.name}
        </h3>
        {barber.specialty && (
          <span className="inline-flex items-center gap-1 mt-2 text-xs text-stadium-grass font-body uppercase tracking-wider">
            <Star className="w-3 h-3" />
            {barber.specialty}
          </span>
        )}
        {barber.description && (
          <p className="mt-2 text-sm text-tactical-grey font-body line-clamp-2">
            {barber.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Barbers() {
  const { data, isLoading } = useQuery({
    queryKey: ["barbers"],
    queryFn: fetchBarbers,
  });

  const barbers = Array.isArray(data) ? data : data?.barbers || data?.data || [];

  return (
    <section id="barberos" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-championship-white">
            El Plantel
          </h2>
          <p className="mt-3 text-tactical-grey font-body text-lg">
            Nuestros barberos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array(3)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="border border-border/30 bg-card/50">
                    <Skeleton className="aspect-square w-full bg-muted" />
                    <div className="p-5 space-y-2">
                      <Skeleton className="h-6 w-32 bg-muted" />
                      <Skeleton className="h-4 w-20 bg-muted" />
                    </div>
                  </div>
                ))
            : barbers.map((barber, i) => (
                <BarberCard key={barber.id || i} barber={barber} index={i} />
              ))}
        </div>
      </div>
    </section>
  );
}   