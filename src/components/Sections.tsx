import { Star, ArrowRight } from "lucide-react";
import { DogDoodle, FadeIn, ParallaxImage, FloatingLeaf, InteractiveLeaf } from "./UI";
import { motion } from "motion/react";

export const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    {/* Cinematic Background */}
    <div className="absolute inset-0 z-0">
      <ParallaxImage 
        src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=2000" 
        alt="Cinematic Dog" 
        className="w-full h-full opacity-40 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-beige via-transparent to-beige"></div>
      <div className="absolute inset-0 cinematic-gradient"></div>
    </div>

    {/* Interactive Elements */}
    <InteractiveLeaf className="top-[15%] left-[20%] w-24 h-24 text-olive" intensity={40} scrollSpeed={0.1} />
    <InteractiveLeaf className="top-[60%] right-[15%] w-32 h-32 text-olive" intensity={60} scrollSpeed={0.3} />
    <InteractiveLeaf className="bottom-[10%] left-[40%] w-16 h-16 text-olive" intensity={30} scrollSpeed={0.15} />

    {/* Floating Filler Elements */}
    <FloatingLeaf className="top-20 left-[10%] w-16 h-16 text-olive" delay={0} duration={12} rotate={30} scale={1.2} />
    <FloatingLeaf className="top-40 right-[15%] w-12 h-12 text-olive" delay={2} duration={15} rotate={-20} scale={0.8} />
    <FloatingLeaf className="bottom-40 left-[20%] w-20 h-20 text-olive" delay={1} duration={18} rotate={45} scale={1.5} />
    <FloatingLeaf className="bottom-20 right-[10%] w-14 h-14 text-olive" delay={3} duration={14} rotate={-35} scale={1.1} />
    <FloatingLeaf className="top-1/2 left-[5%] w-10 h-10 text-olive" delay={4} duration={20} rotate={15} scale={0.9} />
    <FloatingLeaf className="top-1/3 right-[5%] w-18 h-18 text-olive" delay={5} duration={16} rotate={-10} scale={1.3} />

    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
      <FadeIn direction="down" delay={0.2}>
        <span className="inline-block px-4 py-1 rounded-full border border-olive/30 bg-olive/5 text-[10px] font-black uppercase tracking-[0.4em] text-olive mb-8">
          The Future of Canine Nutrition
        </span>
      </FadeIn>
      
      <FadeIn direction="none" duration={1.2}>
        <h1 className="text-[12vw] md:text-[8vw] font-serif leading-[0.85] mb-8 tracking-tighter uppercase text-white">
          Longer Life<br />
          <span className="italic text-olive text-glow">Served</span> Every<br />
          Meal
        </h1>
      </FadeIn>

      <FadeIn delay={0.4}>
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Loyal Daddy prepares air-dried Kadaknath dog food crafted from 75% black chicken and 25% organic vegetables.
        </p>
      </FadeIn>
      
      <FadeIn delay={0.6} direction="up">
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 102, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-olive text-beige px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center gap-3"
          >
            Take the Quiz <ArrowRight size={16} />
          </motion.button>
          <motion.button 
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            className="border border-white/10 text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all"
          >
            Shop All Products
          </motion.button>
        </div>
      </FadeIn>

      <FadeIn delay={0.8} className="mt-20">
        <div className="flex flex-col items-center gap-4">
          <div className="flex text-olive gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
            Over 10,000+ Happy Tails
          </span>
        </div>
      </FadeIn>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-olive to-transparent"
    />
  </section>
);

export const IngredientsSection = () => {
  const ingredients = [
    { name: "Black Chicken", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=400" },
    { name: "Organic Carrots", img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=400" },
    { name: "Spinach", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400" },
    { name: "Beetroot", img: "https://images.unsplash.com/photo-1585559604880-208420e6199b?auto=format&fit=crop&q=80&w=400" },
    { name: "Coconut Oil", img: "https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <section className="bg-beige py-32 relative overflow-hidden">
      {/* Interactive Elements */}
      <InteractiveLeaf className="top-[20%] right-[5%] w-40 h-40 text-olive/10" intensity={80} scrollSpeed={0.4} />
      <InteractiveLeaf className="bottom-[10%] left-[10%] w-28 h-28 text-olive/10" intensity={50} scrollSpeed={0.2} />

      {/* Filler Elements */}
      <FloatingLeaf className="top-10 left-[5%] w-24 h-24 text-olive/20" delay={0} duration={25} />
      <FloatingLeaf className="bottom-10 right-[5%] w-32 h-32 text-olive/20" delay={2} duration={30} />
      <FloatingLeaf className="top-1/2 right-[10%] w-16 h-16 text-olive/20" delay={4} duration={22} />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-end mb-24">
          <FadeIn direction="left">
            <h2 className="text-6xl md:text-8xl font-serif leading-[0.85] uppercase tracking-tighter text-white">
              Clean<br />
              <span className="italic text-olive text-glow">Ingredients</span><br />
              Clean Bowls
            </h2>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <p className="text-white/60 text-xl font-light leading-relaxed max-w-md">
              We believe in transparency. No fillers, no mystery meats, just farm-fresh goodness for your best friend.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {ingredients.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} direction="up">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden glass"
              >
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-beige via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">{item.name}</span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
          <FadeIn delay={0.5} direction="up">
            <div className="aspect-[3/4] rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.1em] text-white/40">
                + Essential Vitamins & Minerals
              </span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
