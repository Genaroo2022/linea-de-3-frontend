import React, { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchServices, fetchBarbers, fetchOccupied, createAppointment } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User, CheckCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format, addDays, startOfDay } from "date-fns";
import { es } from "date-fns/locale";

const TIME_SLOTS = [];
for (let h = 9; h <= 20; h++) {
  TIME_SLOTS.push(`${String(h).padStart(2, "0")}:00`);
  if (h < 20) TIME_SLOTS.push(`${String(h).padStart(2, "0")}:30`);
}

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service_id: "",
    barber_id: "",
    date: "",
    time: "",
  });
  const [success, setSuccess] = useState(false);
  const [showGoal, setShowGoal] = useState(false);

  const { data: servicesData } = useQuery({ queryKey: ["services"], queryFn: fetchServices });
  const { data: barbersData } = useQuery({ queryKey: ["barbers"], queryFn: fetchBarbers });
  const { data: occupiedData } = useQuery({ queryKey: ["occupied"], queryFn: fetchOccupied });

  const services = Array.isArray(servicesData) ? servicesData : servicesData?.services || servicesData?.data || [];
  const barbers = Array.isArray(barbersData) ? barbersData : barbersData?.barbers || barbersData?.data || [];
  const occupied = Array.isArray(occupiedData) ? occupiedData : occupiedData?.occupied || occupiedData?.data || [];

  // Generate next 14 days
  const availableDates = useMemo(() => {
    const dates = [];
    const today = startOfDay(new Date());
    for (let i = 0; i < 14; i++) {
      const d = addDays(today, i);
      dates.push(format(d, "yyyy-MM-dd"));
    }
    return dates;
  }, []);

  // Check if time slot is occupied
  const isOccupied = (date, time, barberId) => {
    return occupied.some(
      (o) =>
        (o.date === date || (o.start && o.start.startsWith(date))) &&
        (o.time === time || (o.start && o.start.includes(time))) &&
        (!barberId || o.barber_id === barberId || o.barberId === barberId)
    );
  };

  const availableTimes = useMemo(() => {
    if (!form.date) return TIME_SLOTS;
    return TIME_SLOTS.filter((t) => !isOccupied(form.date, t, form.barber_id));
  }, [form.date, form.barber_id, occupied]);

  const mutation = useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      setShowGoal(true);
      setTimeout(() => {
        setShowGoal(false);
        setSuccess(true);
      }, 800);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      client_name: form.name,
      client_phone: form.phone,
      service_id: form.service_id,
      barber_id: form.barber_id,
      date: form.date,
      time: form.time,
    });
  };

  const isValid = form.name && form.phone && form.service_id && form.date && form.time;

  return (
    <section id="reservar" className="relative py-32 px-6">
      {/* Goal flash animation */}
      <AnimatePresence>
        {showGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-stadium-grass pointer-events-none animate-goal-flash"
          />
        )}
      </AnimatePresence>

      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-championship-white">
            Tu Turno
          </h2>
          <p className="mt-3 text-tactical-grey font-body text-lg">
            Reservá tu lugar en la cancha
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-16 h-16 text-stadium-grass mx-auto mb-6" />
              <h3 className="font-display text-2xl text-championship-white mb-2">
                ¡GOL! Reserva confirmada
              </h3>
              <p className="text-tactical-grey font-body">
                Te esperamos en la cancha
              </p>
              <Button
                onClick={() => {
                  setSuccess(false);
                  setForm({ name: "", phone: "", service_id: "", barber_id: "", date: "", time: "" });
                }}
                className="mt-8 bg-transparent border border-stadium-grass text-stadium-grass hover:bg-stadium-grass hover:text-arena-black transition-all duration-500"
              >
                Nueva Reserva
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body flex items-center gap-2">
                  <User className="w-3.5 h-3.5" /> Nombre
                </label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Tu nombre"
                  className="bg-secondary/50 border-border/50 text-championship-white placeholder:text-tactical-grey/50 focus:border-stadium-grass"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body">
                  Teléfono
                </label>
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Tu teléfono"
                  className="bg-secondary/50 border-border/50 text-championship-white placeholder:text-tactical-grey/50 focus:border-stadium-grass"
                />
              </div>

              {/* Service */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body">
                  Servicio
                </label>
                <Select value={form.service_id} onValueChange={(v) => setForm({ ...form, service_id: v })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 text-championship-white">
                    <SelectValue placeholder="Elegí un servicio" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {services.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name} — ${s.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Barber */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body">
                  Barbero (opcional)
                </label>
                <Select value={form.barber_id} onValueChange={(v) => setForm({ ...form, barber_id: v })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 text-championship-white">
                    <SelectValue placeholder="Sin preferencia" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {barbers.map((b) => (
                      <SelectItem key={b.id} value={String(b.id)}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5" /> Fecha
                </label>
                <Select value={form.date} onValueChange={(v) => setForm({ ...form, date: v, time: "" })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 text-championship-white">
                    <SelectValue placeholder="Elegí una fecha" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {availableDates.map((d) => (
                      <SelectItem key={d} value={d}>
                        {format(new Date(d + "T12:00:00"), "EEEE d 'de' MMMM", { locale: es })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-tactical-grey font-body flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" /> Hora
                </label>
                <Select value={form.time} onValueChange={(v) => setForm({ ...form, time: v })}>
                  <SelectTrigger className="bg-secondary/50 border-border/50 text-championship-white">
                    <SelectValue placeholder="Elegí una hora" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border max-h-60">
                    {availableTimes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t} hs
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={!isValid || mutation.isPending}
                className="w-full py-6 bg-stadium-grass text-arena-black font-body font-semibold uppercase tracking-wider text-sm hover:bg-stadium-grass/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
              >
                {mutation.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Confirmar Reserva"
                )}
              </Button>

              {mutation.isError && (
                <p className="text-destructive text-sm text-center font-body">
                  Error al reservar. Intentá de nuevo.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
