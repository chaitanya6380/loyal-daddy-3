import { Instagram, Facebook, Twitter, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FadeIn, FloatingLeaf } from "./UI";

export const Footer = () => (
  <footer className="bg-beige text-white py-32 border-t border-white/5 relative overflow-hidden">
    <div className="absolute inset-0 cinematic-gradient opacity-30"></div>
    
    {/* Filler Elements */}
    <FloatingLeaf className="top-10 left-[5%] w-16 h-16 text-olive/5" delay={0} duration={20} />
    <FloatingLeaf className="bottom-10 right-[5%] w-20 h-20 text-olive/5" delay={5} duration={25} />
    <FloatingLeaf className="top-1/2 right-[15%] w-12 h-12 text-olive/5" delay={2} duration={30} />
    <FloatingLeaf className="bottom-1/2 left-[15%] w-14 h-14 text-olive/5" delay={4} duration={22} />
    <FloatingLeaf className="top-[5%] right-[35%] w-10 h-10 text-olive/5" delay={1} duration={35} />
    <FloatingLeaf className="bottom-[5%] left-[35%] w-18 h-18 text-olive/5" delay={3} duration={28} />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
        <FadeIn direction="up">
          <div className="lg:col-span-1">
            <a href="/" className="text-4xl font-serif italic font-semibold tracking-tighter mb-8 block text-white">
              Loyal Daddy
            </a>
            <p className="text-sm text-white/40 leading-relaxed mb-10 font-light">
              The world's first air-dried Kadaknath dog food. Farm-raised, science-backed, and dog-approved.
            </p>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, color: "#00FF66" }}
                  href="#" 
                  className="text-white/40 transition-colors"
                >
                  <Icon size={20} strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.1}>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-white/20">Shop</h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
              {["All Products", "Kadaknath Air-Dried", "Organic Treats", "Gift Cards"].map((item, i) => (
                <li key={i}>
                  <motion.a 
                    whileHover={{ x: 10, color: "#00FF66" }}
                    href="#" 
                    className="text-white/40 transition-all inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.2}>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-white/20">Learn</h4>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
              {["Our Story", "The Science", "Feeding Guide", "Wholesale"].map((item, i) => (
                <li key={i}>
                  <motion.a 
                    whileHover={{ x: 10, color: "#00FF66" }}
                    href="#" 
                    className="text-white/40 transition-all inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.3}>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] mb-10 text-white/20">Newsletter</h4>
            <p className="text-sm text-white/40 mb-8 font-light leading-relaxed">Join the pack for exclusive offers and canine health tips.</p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-4 text-xs font-light focus:outline-none focus:border-olive transition-all text-white placeholder:text-white/20"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-olive text-beige px-6 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
                Join <ArrowRight size={12} />
              </button>
            </form>
          </div>
        </FadeIn>
      </div>

      <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
        <p>© 2026 Loyal Daddy. Crafted for longevity.</p>
        <div className="flex gap-10">
          {["Privacy Policy", "Terms of Service", "Shipping & Returns"].map((item, i) => (
            <a key={i} href="#" className="hover:text-white transition-colors">{item}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);
