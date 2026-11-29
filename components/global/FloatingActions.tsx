"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/config/site";

export default function FloatingActions() {
  const reduceMotion = useReducedMotion();
  const p = siteConfig.phone.replace(/[^\d+]/g, "");
  const w = `https://wa.me/${siteConfig.whatsapp}?text=Hi%20Raybuild%20Group,%20I%20am%20interested%20in%20your%20services.%20Please%20contact%20me.`;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[1440px] justify-between px-4 sm:px-6">
      <motion.a
        href={`tel:${p}`}
        aria-label="Call Raybuild"
        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.06 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-700/30 ring-1 ring-white/25 transition-colors hover:bg-green-500"
      >
        <Phone size={20} aria-hidden="true" />
      </motion.a>
      <motion.a
        href={w}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Raybuild"
        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.06 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/30 ring-1 ring-white/25 transition-colors hover:bg-[#20bd5a]"
      >
        <WhatsAppIcon size={24} />
      </motion.a>
    </div>
  );
}
