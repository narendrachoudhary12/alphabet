import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ScrollToTopButton.css';
import { IoIosArrowUp } from 'react-icons/io';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          className="scrollTopBtn"
          onClick={scrollToTop}
          aria-label="Go to top"
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -5, 0],
            transition: {
              y: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 1.5,
              },
              scale: { duration: 0.4 },
              opacity: { duration: 0.4 },
            }
          }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
        >
          <IoIosArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
