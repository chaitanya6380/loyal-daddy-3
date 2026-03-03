import { useState } from "react";
import { Star, Check, Minus, Plus, Info, ArrowRight } from "lucide-react";
import { FadeIn, DogDoodle, ParallaxImage, FloatingLeaf } from "./UI";
import { ComparisonSection } from "./MoreSections";
import { motion } from "motion/react";

export const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [isSubscription, setIsSubscription] = useState(true);

  const ingredients = [
    { name: "Black Chicken", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=200" },
    { name: "Organic Carrots", img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=200" },
    { name: "Spinach", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=200" },
    { name: "Beetroot", img: "https://images.unsplash.com/photo-1585559604880-208420e6199b?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <div className="bg-beige min-h-screen pt-32 relative overflow-hidden">
      {/* Filler Elements */}
      <FloatingLeaf className="top-40 left-[5%] w-16 h-16 text-olive/10" delay={0} duration={15} />
      <FloatingLeaf className="top-60 right-[5%] w-12 h-12 text-olive/10" delay={2} duration={18} />
      <FloatingLeaf className="bottom-40 left-[10%] w-20 h-20 text-olive/10" delay={4} duration={22} />
      <FloatingLeaf className="top-1/2 left-[15%] w-14 h-14 text-olive/5" delay={6} duration={20} />
      <FloatingLeaf className="bottom-1/2 right-[10%] w-18 h-18 text-olive/8" delay={8} duration={25} />
      <FloatingLeaf className="top-[10%] right-[30%] w-10 h-10 text-olive/5" delay={1} duration={30} />
      <FloatingLeaf className="bottom-[10%] left-[30%] w-24 h-24 text-olive/10" delay={3} duration={28} />
      <FloatingLeaf className="top-[70%] left-[5%] w-12 h-12 text-olive/5" delay={5} duration={32} />
      <FloatingLeaf className="bottom-[70%] right-[15%] w-16 h-16 text-olive/10" delay={7} duration={26} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 mb-32">
          {/* Left: Product Images */}
          <FadeIn direction="left">
            <div className="sticky top-32">
              <div className="aspect-[4/5] rounded-[3rem] flex items-center justify-center p-12 relative overflow-hidden glass">
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  src="https://picsum.photos/seed/dogfoodbag/600/800" 
                  alt="Loyal Daddy Kadaknath Air-Dried" 
                  className="max-w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] z-10"
                  referrerPolicy="no-referrer"
                />
                <DogDoodle className="absolute top-10 left-10 w-32 h-32 text-olive/10 -rotate-12" />
                <div className="absolute bottom-10 right-10 bg-olive text-beige px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                  75% Real Black Chicken
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-6">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.05 }}
                    className="aspect-square glass rounded-2xl cursor-pointer hover:border-olive transition-colors"
                  ></motion.div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: Product Info */}
          <FadeIn delay={0.2} direction="right">
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-olive gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">4.9 (2,450 Reviews)</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-serif mb-6 uppercase tracking-tighter text-white leading-[0.85]">
                Kadaknath<br />
                <span className="italic text-olive text-glow">Air-Dried</span>
              </h1>
              <p className="text-xl text-white/60 mb-12 font-light leading-relaxed">Premium Black Chicken & Organic Vegetables. The ultimate nutrition for your best friend.</p>

              <div className="space-y-4 mb-12">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={`p-8 rounded-[2rem] border-2 cursor-pointer transition-all ${isSubscription ? 'border-olive bg-olive/5' : 'border-white/5 bg-white/[0.02]'}`}
                  onClick={() => setIsSubscription(true)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black uppercase tracking-[0.2em] text-[10px] flex items-center gap-2 text-white">
                      Subscribe & Save 15% <Info size={14} className="text-olive" />
                    </span>
                    <span className="text-3xl font-serif text-white">$59.50</span>
                  </div>
                  <p className="text-xs text-white/40 font-light">Delivered every 30 days. Pause or cancel anytime.</p>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className={`p-8 rounded-[2rem] border-2 cursor-pointer transition-all ${!isSubscription ? 'border-olive bg-olive/5' : 'border-white/5 bg-white/[0.02]'}`}
                  onClick={() => setIsSubscription(false)}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-black uppercase tracking-[0.2em] text-[10px] text-white">One-time Purchase</span>
                    <span className="text-3xl font-serif text-white">$70.00</span>
                  </div>
                </motion.div>
              </div>

              <div className="flex gap-4 mb-12">
                <div className="flex items-center glass rounded-full px-8 py-5">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-olive transition-colors text-white/40"><Minus size={18} /></button>
                  <span className="mx-8 font-black w-6 text-center text-white text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="hover:text-olive transition-colors text-white/40"><Plus size={18} /></button>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 102, 0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-olive text-beige rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3"
                >
                  Add to Cart <ArrowRight size={16} />
                </motion.button>
              </div>

              <div className="border-t border-white/5 pt-12">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-white/40">Key Ingredients</h3>
                <div className="grid grid-cols-4 gap-6">
                  {ingredients.map((ing, i) => (
                    <div key={i} className="flex flex-col items-center text-center group">
                      <div className="w-16 h-16 rounded-full overflow-hidden mb-3 shadow-2xl border border-white/10 group-hover:border-olive transition-all duration-500">
                        <img src={ing.img} alt={ing.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      </div>
                      <span className="text-[8px] font-black uppercase tracking-[0.1em] text-white/60 group-hover:text-white transition-colors">{ing.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <ComparisonSection />
        
        <div className="py-40 border-t border-white/5">
          <div className="max-w-5xl mx-auto text-center">
            <FadeIn direction="down">
              <span className="text-olive font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">The Benefits</span>
              <h2 className="text-6xl md:text-8xl font-serif mb-20 uppercase tracking-tighter text-white">Why Kadaknath?</h2>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-16">
              {[
                { title: "High Protein", desc: "25% more protein than standard broiler chicken.", icon: <Check size={24} /> },
                { title: "Low Fat", desc: "Naturally lean meat with healthy essential fats.", icon: <Check size={24} /> },
                { title: "Iron Rich", desc: "High levels of iron and essential amino acids.", icon: <Check size={24} /> }
              ].map((benefit, i) => (
                <FadeIn key={i} delay={i * 0.1} direction="up">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-olive mb-6">
                      {benefit.icon}
                    </div>
                    <h4 className="font-black uppercase tracking-[0.2em] text-xs mb-4 text-white">{benefit.title}</h4>
                    <p className="text-sm text-white/40 font-light leading-relaxed">{benefit.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
