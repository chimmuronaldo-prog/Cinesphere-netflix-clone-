import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/useApp';

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[90] flex flex-col gap-2 max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-[#8500FF]/55 bg-[#100818]/95 px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-[0_12px_36px_rgba(133,0,255,0.35)] backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-[#C285FF] shrink-0" />
            <span>{toast.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
