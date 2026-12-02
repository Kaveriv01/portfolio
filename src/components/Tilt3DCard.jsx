// src/components/Tilt3DCard.jsx
import { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  onClick,
  ...motionProps
}) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const [state, setState] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    hovered: false,
  });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const wide = window.innerWidth >= 768;
    setCanTilt(fine && wide);
  }, []);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      glareX: px * 100,
      glareY: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setState((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      hovered: false,
    }));
  };

  return (
    <motion.article
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion || !canTilt
          ? undefined
          : {
              rotateX: state.rotateX,
              rotateY: state.rotateY,
              scale: state.hovered ? 1.012 : 1,
            }
      }
      transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
      style={{
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`gradient-border-card relative ${className}`}
      {...motionProps}
    >
      {glare && !shouldReduceMotion && canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: state.hovered ? 1 : 0,
            background: `radial-gradient(circle at ${state.glareX}% ${state.glareY}%, rgba(139, 92, 246, 0.16), rgba(37, 99, 235, 0.08) 40%, transparent 70%)`,
          }}
        />
      )}
      {children}
    </motion.article>
  );
}
