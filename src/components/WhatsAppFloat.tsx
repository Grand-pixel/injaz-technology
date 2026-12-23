"use client";

import { motion } from "framer-motion";
import { getWhatsAppUrl, COMPANY } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-6 right-6 z-50 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-3 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5D] hover:shadow-xl sm:px-4"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-7 w-7 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 4.25c-6.49 0-11.75 5.26-11.75 11.75 0 2.2.61 4.26 1.67 6.02L4.25 27.75l5.87-1.54A11.7 11.7 0 0 0 16 27.75c6.49 0 11.75-5.26 11.75-11.75S22.49 4.25 16 4.25Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M12.15 10.55c-.29-.64-.6-.65-.88-.66h-.75c-.26 0-.69.1-1.05.49-.36.4-1.38 1.35-1.38 3.3s1.41 3.83 1.61 4.1c.2.26 2.73 4.38 6.75 5.96 3.33 1.3 4.01 1.04 4.73.98.72-.07 2.32-.95 2.65-1.87.33-.92.33-1.71.23-1.87-.1-.17-.36-.27-.76-.47-.39-.2-2.32-1.15-2.68-1.28-.36-.13-.62-.2-.89.2-.26.4-1.02 1.28-1.25 1.54-.23.27-.46.3-.85.1-.4-.2-1.67-.62-3.18-1.97-1.18-1.05-1.97-2.35-2.2-2.75-.23-.39-.02-.61.17-.81.17-.17.39-.46.59-.69.2-.23.26-.4.39-.66.13-.27.06-.5-.03-.7-.1-.2-.86-2.14-1.2-2.93Z"
          fill="currentColor"
        />
      </svg>
      <span className="hidden sm:inline text-sm font-bold tracking-tight pr-0.5">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
