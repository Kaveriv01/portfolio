// src/components/SectionReveal.jsx
import { motion, useReducedMotion } from 'framer-motion';

export default function SectionReveal({ children, showTopRule = false }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.03 }}
      transition={{
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      {showTopRule && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="h-[2px] w-full bg-gradient-to-r from-[#F05A16] via-[#F05A16]/35 to-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
}
