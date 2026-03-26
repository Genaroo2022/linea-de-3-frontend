import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchServices } from "@/lib/api";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import messiImage from "@/assets/images/services/MESSI.jpg";
import cr7Image from "@/assets/images/services/CR7.png";

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative border border-border/50 p-6 hover:border-stadium-grass/40 transition-all duration-500 focus-within:ring-2 focus-within:ring-stadium-grass"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-display text-xl text-championship-white group-hover:text-stadium-grass transition-colors duration-300">
            {service.name}
          </h3>
          {service.description && (
            <p className="mt-2 text-sm text-tactical-grey font-body leading-relaxed">
              {service.description}
            </p>
          )}
          {service.duration && (
            <span className="inline-block mt-3 text-xs text-tactical-grey/70 font-body uppercase tracking-wider">
              {service.duration} min
            </span>
          )}
        </div>
        <div className="text-right ml-6">
          <span className="text-2xl font-display font-bold text-stadium-grass">
            ${service.price}
          </span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-0 h-px bg-stadium-grass group-hover:w-full transition-all duration-700" />
    </motion.div>
  );
}

function LateralImage({ src, alt, gradientDir, delay, imageClassName = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay }}
      viewport={{ once: true }}
      className="group relative overflow-hidden w-full h-full min-h-[320px]"
    >
      <img
        src={src}
        alt={alt}
        className={`grayscale-hover w-full h-full object-cover ${imageClassName}`.trim()}
      />
      <div className={`absolute inset-0 ${gradientDir} pointer-events-none`} />
    </motion.div>
  );
}

export default function Services() {
  const { data, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  const services = Array.isArray(data) ? data : data?.services || data?.data || [];

  return (
    <section id="servicios" className="relative py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-0 min-h-[700px]">
        <div className="hidden lg:block overflow-hidden">
          <LateralImage
            src={messiImage}
            alt="Messi"
            gradientDir="bg-gradient-to-r from-transparent via-pitch-graphite/35 to-pitch-graphite/70"
            delay={0.2}
          />
        </div>

        <div className="relative z-10 px-6 md:px-12 py-12 flex flex-col justify-center bg-pitch-graphite">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Scissors className="w-6 h-6 text-stadium-grass mx-auto mb-4" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-championship-white">
              La Formación
            </h2>
            <p className="mt-3 text-tactical-grey font-body text-lg">Nuestros servicios</p>
          </motion.div>

          <div className="space-y-4">
            {isLoading
              ? Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <div key={i} className="border border-border/50 p-6">
                      <div className="flex justify-between">
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-6 w-40 bg-muted" />
                          <Skeleton className="h-4 w-64 bg-muted" />
                        </div>
                        <Skeleton className="h-8 w-16 bg-muted" />
                      </div>
                    </div>
                  ))
              : services.map((service, i) => (
                  <ServiceCard key={service.id || i} service={service} index={i} />
                ))}
          </div>
        </div>

        <div className="hidden lg:block overflow-hidden">
          <LateralImage
            src={cr7Image}
            alt="Cristiano Ronaldo"
            gradientDir="bg-gradient-to-l from-transparent via-pitch-graphite/35 to-pitch-graphite/70"
            delay={0.4}
            imageClassName="grayscale-hover-boost object-[72%_center] xl:object-[78%_center]"
          />
        </div>
      </div>

      <div className="flex lg:hidden gap-3 mt-8 px-6 sm:px-8 h-48 sm:h-56 md:h-64">
        <div className="flex-1 overflow-hidden">
          <LateralImage src={messiImage} alt="Messi" gradientDir="" delay={0} />
        </div>
        <div className="flex-1 overflow-hidden">
          <LateralImage
            src={cr7Image}
            alt="Cristiano Ronaldo"
            gradientDir=""
            delay={0.1}
            imageClassName="grayscale-hover-boost object-[64%_center] sm:object-[68%_center] md:object-[72%_center]"
          />
        </div>
      </div>
    </section>
  );
}

