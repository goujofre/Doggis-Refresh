import { motion } from 'motion/react';

export function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-2 font-display">
        ¡Tú eliges el <br />
        <span className="text-doggis-red relative">
          mejor bajón!
          <svg
            className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-4 md:h-6"
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
          >
            <path
              d="M0,10 Q50,20 100,10"
              fill="transparent"
              stroke="#E31C1A"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>
    </motion.div>
  );
}
