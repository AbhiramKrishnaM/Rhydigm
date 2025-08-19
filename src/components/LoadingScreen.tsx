import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
  lightTeal: string;
  paleTeal: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onLoadingComplete,
  lightTeal,
  paleTeal,
}) => {
  const [loadingPercentage, setLoadingPercentage] = useState(0);
  const [logoHovered, setLogoHovered] = useState(false);

  // Create a staggered animation for the letters in "digm"
  const letterVariants = {
    hidden: { opacity: 0, x: -5 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: i * 0.06,
        ease: [0.2, 0.8, 0.2, 1],
      },
    }),
    exit: (i: number) => ({
      opacity: 0,
      x: -5,
      transition: {
        duration: 0.25,
        delay: 0.03 * i,
        ease: [0.2, 0.8, 0.2, 1],
      },
    }),
  };

  // Increment loading percentage
  useEffect(() => {
    if (loadingPercentage < 100) {
      const timeout = setTimeout(() => {
        // Gradually slow down the increment as we approach 100%
        const increment = Math.max(
          1,
          Math.floor((100 - loadingPercentage) / 10)
        );
        setLoadingPercentage((prev) => Math.min(100, prev + increment));
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      // Loading complete, wait a moment before hiding
      const completeTimeout = setTimeout(() => {
        onLoadingComplete();
      }, 800); // Give more time to appreciate 100%

      return () => clearTimeout(completeTimeout);
    }
  }, [loadingPercentage, onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{
        backgroundColor: logoHovered ? "#F0FFFD" : "black",
        transition: "background-color 0.5s ease-in-out",
        width: "100vw",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        cursor: "auto",
      }}
    >
      <div
        className="relative"
        onMouseEnter={() => setLogoHovered(true)}
        onMouseLeave={() => setLogoHovered(false)}
        style={{ cursor: "pointer" }}
      >
        <div className="flex items-center justify-center">
          {/* Logo */}
          <div
            className="relative font-display flex"
            style={{ fontSize: "48px" }}
          >
            {/* "Rhy" part */}
            <motion.span
              className="inline-block"
              style={{
                fontWeight: 300,
                color: logoHovered ? "#000000" : "#FFFFFF",
                transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
              }}
            >
              Rhy
            </motion.span>

            {/* Animated part */}
            <AnimatePresence mode="wait">
              {logoHovered ? (
                <div className="inline-flex overflow-hidden">
                  {/* Staggered letters animation for "digm" */}
                  {"digm".split("").map((letter, i) => (
                    <motion.span
                      key={`logo-letter-${i}`}
                      custom={i}
                      variants={letterVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      style={{
                        fontWeight: 300,
                        color: "#000000",
                        transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              ) : (
                <div className="inline-flex">
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        ease: [0.2, 0.8, 0.2, 1],
                      },
                    }}
                    style={{
                      color: logoHovered ? paleTeal : lightTeal,
                      transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
                    }}
                  >
                    /
                  </motion.span>
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        delay: 0.1,
                        ease: [0.2, 0.8, 0.2, 1],
                      },
                    }}
                    style={{
                      color: logoHovered ? paleTeal : lightTeal,
                      transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
                    }}
                  >
                    .
                  </motion.span>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Loading percentage */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span
            style={{
              fontSize: "24px",
              color: logoHovered ? "#000000" : "#FFFFFF",
              transition: "color 0.5s ease-in-out",
            }}
          >
            {loadingPercentage}%
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
