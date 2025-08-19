import React from "react";
import { motion } from "framer-motion";

interface LogoTransitionProps {
  onAnimationComplete: () => void;
  lightTeal: string;
  paleTeal: string;
}

const LogoTransition: React.FC<LogoTransitionProps> = ({
  onAnimationComplete,
  lightTeal,
  paleTeal,
}) => {
  return (
    <motion.div
      className="fixed z-40 "
      initial={{
        top: "50%",
        left: "50%",
        x: "-50%",
        y: "-50%",
        scale: 1,
        opacity: 1,
      }}
      animate={{
        top: "18px", // Exactly match navbar padding
        left: "50%",
        x: "-50%",
        y: "11px", // Fine-tuned offset to prevent jumping
        scale: 38 / 48, // Scale from 48px to 38px (navbar logo size)
        opacity: 1, // Keep fully visible
      }}
      transition={{
        duration: 1,
        ease: [0.2, 0.8, 0.2, 1], // Same easing as other animations
      }}
      onAnimationComplete={() => {
        // Slightly delay the animation complete callback to ensure smooth transition
        setTimeout(onAnimationComplete, 50);
      }}
    >
      <div
        className="font-display"
        style={{
          fontSize: "48px",
          fontWeight: 300,
        }}
      >
        <motion.span
          style={{
            color: "#FFFFFF", // White text for dark background
          }}
        >
          Rhy
        </motion.span>
        <motion.span
          style={{
            color: paleTeal,
          }}
        >
          /
        </motion.span>
        <motion.span
          style={{
            color: lightTeal,
          }}
        >
          .
        </motion.span>
      </div>
    </motion.div>
  );
};

export default LogoTransition;
