import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import React, { ReactNode, useRef, useEffect } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  className?: string;
  key?: React.Key;
}

export const FadeIn = ({ 
  children, 
  delay = 0, 
  direction = "up", 
  duration = 0.8,
  className = "" 
}: FadeInProps) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directions[direction],
        filter: "blur(10px)"
      }}
      whileInView={{ 
        opacity: 1, 
        x: 0, 
        y: 0,
        filter: "blur(0px)"
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const ParallaxImage = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        style={{ y, scale: 1.1 }}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export const DogDoodle = ({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M20 60C20 60 25 45 40 45C55 45 60 55 60 65C60 75 50 85 35 85C20 85 15 75 15 65"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M40 45C40 45 42 30 55 30C68 30 75 45 75 60C75 75 65 85 55 85"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="45" cy="55" r="2" fill="currentColor" />
    <path
      d="M30 65C30 65 32 68 35 68"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path
      d="M75 50C85 45 90 55 85 65"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const Leaf = ({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <path
      d="M12 2C12 2 10 6 10 10C10 14 12 18 12 18M12 2C12 2 14 6 14 10C14 14 12 18 12 18M12 18V22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 6C12 6 8 8 6 12C4 16 6 20 12 22C18 20 20 16 18 12C16 8 12 6 12 6Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const FloatingLeaf = ({ 
  className = "", 
  delay = 0, 
  duration = 10,
  rotate = 20,
  scale = 1
}: { 
  className?: string; 
  delay?: number; 
  duration?: number;
  rotate?: number;
  scale?: number;
}) => (
  <motion.div
    initial={{ y: 0, rotate: 0 }}
    animate={{ 
      y: [0, -20, 0],
      rotate: [-rotate, rotate, -rotate],
      scale: [scale, scale * 1.1, scale]
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    className={`absolute pointer-events-none ${className}`}
  >
    <Leaf className="w-full h-full opacity-20" />
  </motion.div>
);

export const InteractiveLeaf = ({ 
  className = "", 
  intensity = 50,
  scrollSpeed = 0.2
}: { 
  className?: string; 
  intensity?: number;
  scrollSpeed?: number;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const { scrollY } = useScroll();
  const scrollOffset = useTransform(scrollY, (v) => v * scrollSpeed);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) / intensity;
      const moveY = (clientY - window.innerHeight / 2) / intensity;
      mouseX.set(moveX);
      mouseY.set(moveY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [intensity, mouseX, mouseY]);

  return (
    <motion.div
      style={{ 
        x: springX, 
        y: springY,
        translateY: scrollOffset
      }}
      className={`absolute pointer-events-none z-0 ${className}`}
    >
      <Leaf className="w-full h-full opacity-10" />
    </motion.div>
  );
};
