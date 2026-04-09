import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const terminalMessages = [
  "INICIANDO_PROTOCOLO...",
  "BYPASS_EGO_DETECTADO...",
  "CARGANDO_NODO_COMPETITIVO...",
  "AUTENTICANDO_ACCESO...",
];

export function TerminalLoader({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    if (messageIndex < terminalMessages.length) {
      const timer = setTimeout(() => {
        setMessageIndex((prev) => prev + 1);
      }, 600); // 600ms per message
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [messageIndex, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center font-mono text-toxic p-4"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      >
        <div className="w-full max-w-2xl">
          {terminalMessages.map((msg, i) => (
            <motion.div
              key={msg}
              className="mb-2 text-sm md:text-base glitch-text-shadow"
              initial={{ opacity: 0, x: -20 }}
              animate={i <= messageIndex ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {i < messageIndex ? `[OK] ${msg}` : i === messageIndex ? `> ${msg}` : ""}
            </motion.div>
          ))}
          {messageIndex >= terminalMessages.length && (
            <motion.div
              className="mt-8 text-xl md:text-3xl font-bold font-heading uppercase text-primary animate-glitch-jerk"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              BIENVENIDO A TABOO
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
