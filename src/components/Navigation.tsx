import { ShoppingCart, User, Menu, Search } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";

export const AnnouncementBar = () => (
  <motion.div 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    className="bg-olive text-beige py-2 px-4 text-center text-[10px] font-bold uppercase tracking-[0.3em] relative z-[60]"
  >
    Farm Raised Kadaknath • 75% Real Black Chicken • Free Shipping
  </motion.div>
);

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const headerHeight = useTransform(scrollY, [0, 100], ["5rem", "4rem"]);
  const headerBg = useTransform(scrollY, [0, 100], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.8)"]);
  const headerBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(20px)"]);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header 
      style={{ 
        height: headerHeight,
        backgroundColor: headerBg,
        backdropFilter: headerBlur
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500 border-b border-white/0 data-[scrolled=true]:border-white/10"
      data-scrolled={isScrolled}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em]">
          <motion.a 
            whileHover={{ letterSpacing: "0.3em", color: "#00FF66" }}
            href="#" 
            className="transition-all duration-300"
          >
            Our Products
          </motion.a>
          <motion.a 
            whileHover={{ letterSpacing: "0.3em", color: "#00FF66" }}
            href="#" 
            className="transition-all duration-300"
          >
            Our Story
          </motion.a>
        </nav>

        <div className="flex-1 flex justify-center">
          <motion.a 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            href="/" 
            className="text-2xl md:text-3xl font-serif italic font-semibold tracking-tighter text-white"
          >
            Loyal Daddy
          </motion.a>
        </div>

        <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="hidden md:flex items-center gap-10">
            <motion.a 
              whileHover={{ letterSpacing: "0.3em", color: "#00FF66" }}
              href="#" 
              className="transition-all duration-300"
            >
              Membership
            </motion.a>
            <motion.a 
              whileHover={{ letterSpacing: "0.3em", color: "#00FF66" }}
              href="#" 
              className="transition-all duration-300"
            >
              Wholesale
            </motion.a>
          </div>
          <div className="flex items-center gap-5">
            <button className="hover:text-olive transition-colors">
              <User size={18} strokeWidth={1.5} />
            </button>
            <button className="hover:text-olive transition-colors relative group">
              <ShoppingCart size={18} strokeWidth={1.5} />
              <span className="absolute -top-2 -right-2 bg-olive text-beige text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-black group-hover:scale-110 transition-transform">0</span>
            </button>
            <button className="md:hidden">
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
