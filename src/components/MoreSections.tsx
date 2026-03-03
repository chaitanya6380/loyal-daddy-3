import { Check, X, ChevronDown, ArrowRight } from "lucide-react";
import { FadeIn, DogDoodle, ParallaxImage, FloatingLeaf, InteractiveLeaf } from "./UI";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const ComparisonSection = () => {
  const rows = [
    { label: "Minimally Processed", air: true, kibble: false, raw: true },
    { label: "Pantry Safe", air: true, kibble: true, raw: false },
    { label: "Grain-Free", air: true, kibble: false, raw: true },
    { label: "Microbiome Safe", air: true, kibble: false, raw: true },
    { label: "Easy to Feed", air: true, kibble: true, raw: false },
  ];

  return (
    <section className="bg-beige py-32 border-t border-white/5 relative overflow-hidden">
      {/* Interactive Elements */}
      <InteractiveLeaf className="top-[40%] left-[5%] w-32 h-32 text-olive/5" intensity={100} scrollSpeed={0.5} />
      <InteractiveLeaf className="bottom-[30%] right-[10%] w-24 h-24 text-olive/5" intensity={70} scrollSpeed={0.3} />

      {/* Filler Elements */}
      <FloatingLeaf className="top-20 right-[5%] w-20 h-20 text-olive/10" delay={1} duration={18} />
      <FloatingLeaf className="bottom-20 left-[5%] w-24 h-24 text-olive/10" delay={3} duration={22} />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
        <FadeIn direction="left">
          <div className="relative">
            <span className="text-olive font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">The Standard</span>
            <h2 className="text-6xl md:text-8xl font-serif mb-8 leading-[0.85] uppercase tracking-tighter text-white">
              Air-Dried<br />
              <span className="italic text-olive text-glow">Superiority</span>
            </h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-md font-light">
              Our unique air-drying process preserves 96% of nutrients while making it as convenient as kibble. No refrigeration needed, just pure nutrition.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} direction="right">
          <div className="overflow-hidden rounded-[2rem] glass">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Benefits</th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] bg-olive/10 text-olive">Air-Dried</th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Kibble</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr key={idx} className="border-t border-white/5 group hover:bg-white/[0.02] transition-colors">
                    <td className="p-8 text-sm font-light text-white/80">{row.label}</td>
                    <td className="p-8 bg-olive/[0.02]">
                      {row.air ? <Check className="text-olive" size={18} /> : <X className="text-white/10" size={18} />}
                    </td>
                    <td className="p-8">
                      {row.kibble ? <Check className="text-white/20" size={18} /> : <X className="text-white/10" size={18} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export const SeedOilsSection = () => (
  <section className="relative py-40 overflow-hidden">
    {/* Filler Elements */}
    <FloatingLeaf className="top-10 left-[10%] w-16 h-16 text-red-500/10" delay={0} duration={15} />
    <FloatingLeaf className="bottom-10 right-[15%] w-20 h-20 text-red-500/10" delay={2} duration={20} />
    
    <div className="absolute inset-0 z-0">
      <ParallaxImage 
        src="https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&q=80&w=2000" 
        alt="Seed Oils" 
        className="w-full h-full opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-beige via-beige/80 to-transparent"></div>
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="max-w-2xl">
        <FadeIn direction="left">
          <span className="text-red-500 font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">The Truth</span>
          <h2 className="text-6xl md:text-8xl font-serif mb-12 leading-[0.85] uppercase tracking-tighter text-white">
            Seed oils are<br />
            <span className="italic text-red-500">Toxic</span> for dogs.
          </h2>
          <div className="space-y-10">
            <div className="border-l border-olive pl-10">
              <p className="text-2xl font-serif italic mb-4 text-white/90">"Inflammation is the root of most canine health issues."</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-olive">— Dr. Aris, DVM</p>
            </div>
            <p className="text-xl font-light leading-relaxed text-white/60">
              Most dog foods use cheap seed oils like canola or vegetable oil. Kadaknath black chicken provides natural healthy fats and we supplement only with organic coconut oil.
            </p>
            <motion.button 
              whileHover={{ x: 10 }}
              className="group flex items-center gap-4 text-white font-black uppercase tracking-[0.3em] text-[10px]"
            >
              Read the Science <ArrowRight size={16} className="text-olive group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

export const FamilyOwnedSection = () => (
  <section className="bg-beige py-40 relative overflow-hidden">
    {/* Filler Elements */}
    <FloatingLeaf className="top-1/4 right-[5%] w-28 h-28 text-olive/10" delay={1} duration={25} />
    <FloatingLeaf className="bottom-1/4 left-[5%] w-24 h-24 text-olive/10" delay={3} duration={28} />
    
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32 items-center">
      <div className="order-2 lg:order-1">
        <FadeIn direction="left">
          <span className="text-olive font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Our Heritage</span>
          <h2 className="text-6xl md:text-8xl font-serif mb-10 leading-[0.85] uppercase tracking-tighter text-white">
            From Our Farm<br />
            <span className="italic text-olive">To Your Bowl</span>
          </h2>
          <p className="text-xl font-light text-white/60 leading-relaxed mb-12">
            We don't just make dog food; we raise the ingredients. Our Kadaknath black hens are raised organically on our family farm, ensuring the highest welfare and nutritional standards in the world.
          </p>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <span className="text-4xl font-serif text-white block mb-2">100%</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Traceable</span>
            </div>
            <div>
              <span className="text-4xl font-serif text-white block mb-2">0%</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Fillers</span>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="order-1 lg:order-2">
        <FadeIn direction="right">
          <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden">
            <ParallaxImage 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Our farm" 
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-olive/10 mix-blend-overlay"></div>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

export const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "What is Kadaknath chicken?", a: "Kadaknath is a rare breed of chicken from India, known for its black meat and high nutritional value. It contains significantly more protein and less fat than standard chicken." },
    { q: "Is air-dried food better than raw?", a: "Air-drying provides the nutritional benefits of raw food with the convenience and safety of kibble. It's shelf-stable and free from the pathogen risks associated with raw handling." },
    { q: "How do I transition my dog?", a: "We recommend a 7-day gradual transition. Start with 25% Loyal Daddy mixed with their current food, increasing the ratio every two days." },
    { q: "Do you offer a subscription?", a: "Yes! Save 15% on every order when you subscribe. You can pause, skip, or cancel anytime from your account dashboard." },
  ];

  return (
    <section className="bg-beige py-40 border-t border-white/5 relative overflow-hidden">
      {/* Interactive Elements */}
      <InteractiveLeaf className="top-[10%] right-[20%] w-20 h-20 text-olive/5" intensity={40} scrollSpeed={0.2} />
      <InteractiveLeaf className="bottom-[20%] left-[15%] w-36 h-36 text-olive/5" intensity={90} scrollSpeed={0.4} />

      {/* Filler Elements */}
      <FloatingLeaf className="top-20 left-[10%] w-16 h-16 text-olive/5" delay={0} duration={30} />
      <FloatingLeaf className="bottom-20 right-[10%] w-20 h-20 text-olive/5" delay={5} duration={35} />
      
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn direction="down">
          <div className="text-center mb-24">
            <span className="text-olive font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Support</span>
            <h2 className="text-6xl md:text-8xl font-serif uppercase tracking-tighter text-white">Common Questions</h2>
          </div>
        </FadeIn>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} direction="up">
              <div className="rounded-3xl overflow-hidden glass transition-all duration-500 hover:border-white/20">
                <button 
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full p-10 text-left flex items-center justify-between group"
                >
                  <span className="font-black uppercase tracking-[0.2em] text-xs text-white group-hover:text-olive transition-colors">{faq.q}</span>
                  <div className={`p-2 rounded-full border border-white/10 transition-transform duration-500 ${openIdx === idx ? 'rotate-180 bg-olive border-olive' : ''}`}>
                    <ChevronDown size={16} className={openIdx === idx ? 'text-beige' : 'text-white'} />
                  </div>
                </button>
                <AnimatePresence>
                  {openIdx === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
                    >
                      <div className="px-10 pb-10 text-white/60 text-lg font-light leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
