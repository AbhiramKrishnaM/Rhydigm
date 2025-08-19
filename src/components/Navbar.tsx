import React, { useState, useEffect } from "react";
import { motion, useTransform, useMotionValue } from "framer-motion";

interface NavbarProps {
  hideLogoInitially?: boolean;
  scrollProgress?: number; // Add scrollProgress prop
}

const Navbar: React.FC<NavbarProps> = ({
  hideLogoInitially = false,
  scrollProgress = 0, // Default to 0
}) => {
  const [showLogo, setShowLogo] = useState(!hideLogoInitially);
  const [isMobile, setIsMobile] = useState(false);

  // Create a motion value from the scrollProgress prop
  const scrollMotionValue = useMotionValue(scrollProgress);

  // Update the motion value when the prop changes
  useEffect(() => {
    scrollMotionValue.set(scrollProgress);
  }, [scrollProgress, scrollMotionValue]);

  // Check if mobile on mount and window resize
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener("resize", checkIfMobile);

    // Cleanup event listener
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // Lighter teal colors
  const primaryBlue = "#1B5036"; // Vibrant Blue from reference

  // Transform values based on scroll
  // Move buttons horizontally
  const leftSectionX = useTransform(
    scrollMotionValue,
    [0, 0.2],
    ["0%", "-100%"]
  );

  // Left section opacity
  const leftSectionOpacity = useTransform(scrollMotionValue, [0, 0.15], [1, 0]);

  // Move logo to the top
  const logoY = useTransform(scrollMotionValue, [0, 0.2], ["0%", "-150%"]);

  // Logo opacity
  const logoOpacity = useTransform(scrollMotionValue, [0, 0.15], [1, 0]);

  // Move right section to the right
  const rightSectionX = useTransform(
    scrollMotionValue,
    [0, 0.2],
    ["0%", "100%"]
  );

  // Right section opacity
  const rightSectionOpacity = useTransform(
    scrollMotionValue,
    [0, 0.15],
    [1, 0]
  );

  // Show logo after transition completes when hideLogoInitially is true
  useEffect(() => {
    if (hideLogoInitially) {
      const timeout = setTimeout(() => {
        setShowLogo(true);
      }, 950); // Slightly longer delay to ensure smooth transition

      return () => clearTimeout(timeout);
    }
  }, [hideLogoInitially]);

  // Button styles for reuse
  const buttonStyle = {
    fontSize: "16px",
    color: primaryBlue,
    border: `2px solid ${primaryBlue}`,
    transition:
      "color 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    padding: "4px 16px",
  };

  const buttonHoverStyle = {
    scale: 1.05,
    backgroundColor: "rgba(0, 71, 255, 0.1)",
  };

  // Render the Works button
  const WorksButton = () => (
    <motion.a
      href="#works"
      className="relative rounded-full"
      style={buttonStyle}
      whileHover={buttonHoverStyle}
    >
      works
    </motion.a>
  );

  // Render the Contact button
  const ContactButton = () => (
    <motion.a
      href="#contact-us"
      className="relative rounded-full"
      style={buttonStyle}
      whileHover={buttonHoverStyle}
    >
      contact
    </motion.a>
  );

  // Mobile layout: Render buttons in a container below logo
  const MobileButtonsContainer = () => (
    <div className="flex justify-center gap-[10px] mt-4 w-full">
      <motion.div
        style={{
          x: leftSectionX,
          opacity: leftSectionOpacity,
        }}
      >
        <WorksButton />
      </motion.div>
      <motion.div
        style={{
          x: rightSectionX,
          opacity: rightSectionOpacity,
        }}
      >
        <ContactButton />
      </motion.div>
    </div>
  );

  // Logo component
  const Logo = () => (
    <div
      className="relative font-display"
      style={{
        fontSize: "58px",
        fontWeight: 700,
        fontFamily: "Roboto",
        position: "relative",
        opacity: showLogo ? 1 : 0,
        transition: "opacity 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
    >
      <motion.span
        style={{
          color: primaryBlue,
          transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        rhydigm
      </motion.span>
      <motion.span
        style={{
          color: primaryBlue,
          transition: "color 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
          marginLeft: "0.25em",
        }}
      >
        films
      </motion.span>
    </div>
  );

  return (
    <>
      {/* Added spacer div for bottom margin */}
      <div style={{ height: "20px" }}></div>

      <nav style={{ padding: "18px 32px" }}>
        {isMobile ? (
          // Mobile layout - Logo at top, buttons centered below
          <div className="mx-auto flex flex-col items-center">
            {/* Logo - centered at the top */}
            <motion.div
              className="flex justify-center items-center w-full"
              style={{
                y: logoY,
                opacity: logoOpacity,
              }}
            >
              <Logo />
            </motion.div>

            {/* Buttons below logo */}
            <MobileButtonsContainer />
          </div>
        ) : (
          // Desktop layout - Works on left, Logo in center, Contact on right
          <div className="mx-auto flex flex-row items-center justify-between">
            {/* Left section - Works */}
            <motion.div
              className="flex-1 flex items-center justify-start"
              style={{
                x: leftSectionX,
                opacity: leftSectionOpacity,
              }}
            >
              <WorksButton />
            </motion.div>

            {/* Center section - Logo */}
            <motion.div
              className="flex-1 flex justify-center items-center"
              style={{
                y: logoY,
                opacity: logoOpacity,
              }}
            >
              <Logo />
            </motion.div>

            {/* Right section - Contact Us */}
            <motion.div
              className="flex-1 flex justify-end"
              style={{
                x: rightSectionX,
                opacity: rightSectionOpacity,
              }}
            >
              <ContactButton />
            </motion.div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
