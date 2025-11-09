'use client';

import { motion } from 'framer-motion';
import { FaBitcoin } from 'react-icons/fa';

export default function Preloader() {
  return (
    <div className="absolute top-0 w-full flex flex-col items-center justify-center h-full bg-transparent text-yellow-400">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      >
        <FaBitcoin size={80} />
      </motion.div>
    </div>
  );
}
