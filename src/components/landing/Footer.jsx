import React from "react";
import { motion } from "framer-motion";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";

const FOOTER_BG = "bg-[hsl(152_56%_22%)]";
const FOOTER_TEXT = "text-white";
const FOOTER_MUTED = "text-white/70";
const FOOTER_ICON = "text-white/60";
const FOOTER_BORDER = "border-white/10";
const MAP_SRC = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13135.245247949415!2d-58.4497563!3d-34.6037345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccb5c3d2f41d7%3A0x3b1db4c0b8a6f2b9!2sPalermo%2C%20CABA!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar";

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`${FOOTER_ICON} transition-colors hover:text-white`}
    >
      {children}
    </a>
  );
}

function FooterInfoItem({ icon: Icon, children }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${FOOTER_ICON}`} />
      <div className={`text-sm font-body ${FOOTER_MUTED}`}>{children}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contacto" className={`${FOOTER_BG} py-20`}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-12 md:grid-cols-3"
        >
          <div>
            <h3 className={`font-display italic text-2xl font-bold ${FOOTER_TEXT}`} style={{ textShadow: "2px 2px 0px rgba(73, 255, 0, 0.15)" }}>
              Línea de 3
            </h3>
            <p className={`mt-3 text-sm leading-relaxed font-body ${FOOTER_MUTED}`}>
              Más que una barbería, una experiencia. Cuidado personal masculino con la presencia y el detalle que definen el estilo.
            </p>
            <div className="mt-6 flex gap-4">
              <SocialLink href="#" label="Instagram">
                <Instagram className="h-5 w-5" />
              </SocialLink>
              <SocialLink href="tel:+540000000000" label="Teléfono">
                <Phone className="h-5 w-5" />
              </SocialLink>
            </div>
          </div>

          <div className="space-y-4">
            <FooterInfoItem icon={MapPin}>
              <p>Av. Santa Fe 1234, Ciudad Autónoma de Buenos Aires, Argentina</p>
            </FooterInfoItem>
            <FooterInfoItem icon={Clock}>
              <p>Lunes a Viernes: 9:00 – 20:00</p>
              <p>Sábados: 9:00 – 14:00</p>
              <p>Domingos: Cerrado</p>
            </FooterInfoItem>
          </div>

          <div className={`overflow-hidden rounded-sm border ${FOOTER_BORDER}`}>
            <iframe
              title="Ubicación Línea de 3"
              src={MAP_SRC}
              width="100%"
              height="200"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        <div className={`mt-16 border-t pt-6 text-center ${FOOTER_BORDER}`}>
          <p className="text-xs font-body text-white/40">
            © {new Date().getFullYear()} Línea de 3. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

