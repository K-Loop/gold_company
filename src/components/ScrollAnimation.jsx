// components/ScrollAnimation.jsx
import React from 'react';
import { motion } from 'framer-motion';

const ScrollAnimation = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} // Starts invisible and slightly lower
      whileInView={{ opacity: 1, y: 0 }} // Animates in when scrolled into view
      viewport={{ once: true, amount: 0.2 }} // Triggers when 20% of it is visible
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollAnimation;