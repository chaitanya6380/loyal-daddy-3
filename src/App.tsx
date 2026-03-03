import { useState } from "react";
import { AnnouncementBar, Header } from "./components/Navigation";
import { Hero, IngredientsSection } from "./components/Sections";
import { ComparisonSection, SeedOilsSection, FamilyOwnedSection, FAQSection } from "./components/MoreSections";
import { Footer } from "./components/Footer";
import { ProductPage } from "./components/ProductPage";

export default function App() {
  const [view, setView] = useState<'home' | 'product'>('home');

  // Simple navigation handler
  const navigateTo = (v: 'home' | 'product') => {
    setView(v);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <header className="bg-beige border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
            <button onClick={() => navigateTo('home')} className={`hover:text-olive transition-colors ${view === 'home' ? 'text-olive border-b border-olive' : 'text-white'}`}>Home</button>
            <button onClick={() => navigateTo('product')} className={`hover:text-olive transition-colors ${view === 'product' ? 'text-olive border-b border-olive' : 'text-white'}`}>Shop</button>
          </nav>

          <div className="flex-1 flex justify-center">
            <button onClick={() => navigateTo('home')} className="text-3xl font-serif italic font-semibold tracking-tight text-white">
              Loyal Daddy
            </button>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-widest text-white">
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="hover:text-olive transition-colors">Membership</a>
              <a href="#" className="hover:text-olive transition-colors">Wholesale</a>
            </div>
            <div className="flex items-center gap-4">
              <button className="hover:text-olive transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </button>
              <button className="hover:text-olive transition-colors relative">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <span className="absolute -top-2 -right-2 bg-olive text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {view === 'home' ? (
          <>
            <Hero />
            <IngredientsSection />
            <ComparisonSection />
            <SeedOilsSection />
            <FamilyOwnedSection />
            <FAQSection />
          </>
        ) : (
          <ProductPage />
        )}
      </main>
      <Footer />
    </div>
  );
}
