import React from "react";
import { motion } from "framer-motion";

interface HeroTextProps {
  isHovered: boolean;
  setIsHovered: (hovered: boolean) => void;
}

const HeroText: React.FC<HeroTextProps> = ({ isHovered, setIsHovered }) => {
  // Define the text
  const lines = [
    { text: "WE", delay: 0 },
    { text: "CREATE", delay: 0.1 },
    { text: "MEMORABLE", delay: 0.2 },
    { text: "EXPERIENCE", delay: 0.3 },
    { text: "FOR BRANDS.", delay: 0.4 },
  ];

  // Font size for text
  const fontSize = "clamp(3rem, 10vw, 8rem)";

  return (
    <div className="relative h-screen flex flex-col justify-center">
      <div className="space-y-4">
        {lines.map((line, lineIndex) => (
          <div
            key={lineIndex}
            className="overflow-hidden leading-tight tracking-normal"
          >
            {line.text.split("").map((char, charIndex) => {
              return (
                <motion.span
                  key={`letter-${lineIndex}-${charIndex}`}
                  className={`inline-block font-display font-black tracking-tight mx-[0.01em]`}
                  style={{
                    fontSize,
                    color: isHovered ? "black" : "white",
                    display: "inline-block",
                    transformOrigin: "center bottom",
                    whiteSpace: "pre",
                    transition: "color 0.5s ease-in-out",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.2 },
                  }}
                  transition={{
                    opacity: {
                      duration: 0.5,
                      delay: line.delay + charIndex * 0.05,
                    },
                    y: { duration: 0.5, delay: line.delay + charIndex * 0.05 },
                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {char}
                </motion.span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroText;
