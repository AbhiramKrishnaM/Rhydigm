import { useState, useEffect, useRef } from "react";
import Meta from "./components/Meta";
import Navbar from "./components/Navbar";

import { motion } from "framer-motion";
import { videoList } from "./stubs/stub";
import { videoListType } from "./types/type";
import { VideoList } from "./components/VideoList";
import { AboutUs } from "./components/AboutUs";

function App() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_isLoading, _setIsLoading] = useState(true);
  const [videos, setVideos] = useState<videoListType[]>(videoList);
  const [index, setIndex] = useState<number>(3);
  const loader = useRef<HTMLDivElement | null>(null);

  // Smooth scroll tracking
  const [scrollProgress, setScrollProgress] = useState(0);
  const [smoothScrollProgress, setSmoothScrollProgress] = useState(0);

  // Colors to share between components
  const textDark = "#1A1A1A"; // Near Black

  // Force remount on page refresh - removed since key is not used
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        // No need to set the key since it's not used
        window.scrollTo(0, 0);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", () => {
      window.scrollTo(0, 0);
    });

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", () => window.scrollTo(0, 0));
    };
  }, []);

  // Track raw scroll progress using native window scroll event
  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      // Prevent division by zero if scrollableHeight is 0
      const currentProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      console.log("Manual scrollProgress:", currentProgress); // Log manual progress
      setScrollProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Initial call to set progress
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array, runs once on mount

  // Apply smoothing to scroll progress
  useEffect(() => {
    let animationFrame: number;

    const smoothScroll = () => {
      // Ease the scroll value with a simple lerp function
      const ease = 0.05; // Lower = smoother but slower (0.01 to 0.1 is good range)
      const delta = scrollProgress - smoothScrollProgress;

      if (Math.abs(delta) > 0.001) {
        setSmoothScrollProgress((prevValue) => prevValue + delta * ease);
        animationFrame = requestAnimationFrame(smoothScroll);
      } else {
        setSmoothScrollProgress(scrollProgress);
      }
    };

    animationFrame = requestAnimationFrame(smoothScroll);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [scrollProgress, smoothScrollProgress]);

  // Scroll to content function
  // const scrollToContent = () => {
  //   const secondSection = document.getElementById("second-section");
  //   if (secondSection) {
  //     secondSection.scrollIntoView({ behavior: "smooth", block: "start" });
  //   }
  // };

  // Handle loading completion
  // const handleLoadingComplete = () => {
  //   setIsLoading(false);
  //   setIsLogoTransitioning(true);
  // };

  // Handle logo transition completion
  // const handleTransitionComplete = () => {
  //   setIsLogoTransitioning(false);
  // };

  // Add this to your App.jsx/tsx component or in a useEffect at the root level
  useEffect(() => {
    // Reset scroll position on page load/refresh
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
      return undefined;
    };

    // Alternative approach: reset scroll immediately on load
    window.addEventListener("load", () => {
      window.scrollTo(0, 0);
    });

    // Another option: use history API
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    window.scrollTo(0, 0);

    return () => {
      window.onbeforeunload = null;
      window.removeEventListener("load", () => {
        window.scrollTo(0, 0);
      });
    };
  }, []);

  // Load more videos when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && index < videoList.length) {
          const nextVideos = videoList.slice(index, index + 3);
          setVideos((prev) => [...prev, ...nextVideos]);
          setIndex((prev) => prev + 3);
        }
      },
      {
        threshold: 1.0,
      }
    );

    const currentLoader = loader.current;
    if (currentLoader) observer.observe(currentLoader);

    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [index]);

  return (
    <>
      {/* Meta Tags - Always needed regardless of loading state */}
      <Meta />

      {/* Loading Screen */}
      {/* <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            onLoadingComplete={handleLoadingComplete}
            lightTeal={lightTeal}
            paleTeal={paleTeal}
          />
        )}
      </AnimatePresence> */}

      {/* Logo Transition Animation */}
      {/* <AnimatePresence>
        {isLogoTransitioning && (
          <LogoTransition
            onAnimationComplete={handleTransitionComplete}
            lightTeal={lightTeal}
            paleTeal={paleTeal}
          />
        )}
      </AnimatePresence> */}

      {/* Main Content - Only visible when not loading */}
      {/* <AnimatePresence>
        {!isLoading && ( */}
      <motion.div
        className="min-h-screen transition-colors duration-500 ease-in-out"
        style={{ height: "200vh" }} // Keep scrollable height, bg inherits from body
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Pass smoothScrollProgress to Navbar */}
        <Navbar scrollProgress={smoothScrollProgress} />

        {/* <Scene color={"#FFFFFF"} scrollProgress={smoothScrollProgress} /> */}

        {/* Hero Section */}
        {/* <section className="relative h-screen w-screen flex flex-col justify-center px-8 md:px-16 p-[1.5rem]">
              <div className="max-w-7xl mx-auto w-full relative z-10 pl-16">
                <HeroText
                  isHovered={isHovered || isLogoHovered}
                  setIsHovered={setIsHovered}
                />
              </div>
            </section> */}

        {/* video section */}
        <section id="our-works" className="relative  p-[1.5rem]">
          <VideoList videos={videos} />
        </section>

        {/* about us section */}
        <section
          id="about-us"
          className="relative  p-[1.5rem] flex flex-col mt-[5.5rem]"
        >
          <AboutUs />
        </section>

        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "10px",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          {/* Inner horizontal line with dot */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "5px",
            }}
          >
            <div
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                // Revert to original colors (black on light bg)
                backgroundColor: textDark, // Use dark text color
                marginRight: "5px",
                transition: "background-color 0.5s ease-in-out",
              }}
            />
            <div
              style={{
                width: "40px",
                height: "3px",
                // Revert to original colors (black on light bg)
                backgroundColor: textDark, // Use dark text color
                transition: "background-color 0.5s ease-in-out",
              }}
            />
          </div>

          {/* Outer horizontal line with dot */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                // Revert to original colors (black on light bg)
                backgroundColor: textDark, // Use dark text color
                marginRight: "5px",
                transition: "background-color 0.5s ease-in-out",
              }}
            />
            <div
              style={{
                width: "50px",
                height: "5px",
                // Revert to original colors (black on light bg)
                backgroundColor: textDark, // Use dark text color
                transition: "background-color 0.5s ease-in-out",
              }}
            />
          </div>
        </div>

        {/* Triple Arrow Scroll Button - Show only when not scrolled */}
        {/* {smoothScrollProgress < 0.1 && (
          <motion.div
            onClick={scrollToContent}
            style={{
              position: "fixed",
              bottom: "25px",
              left: "50%",
              transform: "translateX(-50%)",
              cursor: "pointer",
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: 1 - smoothScrollProgress * 10,
            }}
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              y: {
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              },
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg
              width="32"
              height="30"
              viewBox="0 0 32 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M6 4L16 8L26 4"
                stroke={"#FFFFFF"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0.4 }}
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              />

              <motion.path
                d="M6 12L16 16L26 12"
                stroke={"#FFFFFF"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 0.7 }}
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                  delay: 0.15,
                }}
              />

              <motion.path
                d="M6 20L16 24L26 20"
                stroke={"#FFFFFF"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: 1 }}
                animate={{
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </motion.div>
        )} */}
      </motion.div>
      {/* )}
      </AnimatePresence> */}
    </>
  );
}

export default App;
