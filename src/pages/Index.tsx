import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CourseGrid } from "../components/course-grid";
import { BottomNavbar } from "../components/bottom-navbar";
import { TopNavbar } from "../components/top-navbar";
import { ChevronRight, Lock } from "lucide-react";
import React from "react";
import { useColor, LANGUAGES } from "../contexts/ColorContext";
import { getAcademies, getCategories, type Academy, type Category, getTranslation } from "../lib/data";

const Index = () => {
  const navigate = useNavigate();
  const [isPremium, setIsPremium] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { selectedLang, selectedAcademyId, setSelectedAcademyId } = useColor();
  const ui = selectedLang.content?.ui?.index || LANGUAGES[0].content?.ui?.index; // Fallback

  const [selectedCategory, setSelectedCategory] = useState<string>("popular");
  const [academies, setAcademies] = useState<Academy[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Reset to 'popular' when academy changes
  useEffect(() => {
    setSelectedCategory("popular");
  }, [selectedAcademyId]);

  useEffect(() => {
    checkAuthAndStatus();
  }, []);

  useEffect(() => {
    const loadAcademiesAndCategories = async () => {
      const acads = await getAcademies(selectedLang.code);
      setAcademies(acads);
      
      const cats = await getCategories(selectedLang.code, selectedAcademyId);
      setCategories(cats);
    };
    loadAcademiesAndCategories();
  }, [selectedLang.code, selectedAcademyId]);

  const checkAuthAndStatus = async () => {
    setIsLoading(true);
    const premiumStatus = localStorage.getItem("isPremium") === "true";
    setIsPremium(premiumStatus);
    setIsLoading(false);
  };

  const handlePayment = () => {
    setIsLoading(true);
    setTimeout(() => {
        localStorage.setItem("isPremium", "true");
        setIsPremium(true);
        setIsLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000); 
  };

  if (isLoading) {
     return (
       <div className="min-h-screen bg-background">
         <div className="mx-4 mt-5 mb-6">
           <div className="w-full aspect-video rounded-2xl bg-muted animate-pulse" />
         </div>
         <div className="w-full overflow-x-hidden px-4 mb-6">
           <div className="flex space-x-2">
             {[...Array(4)].map((_, i) => (
               <div key={i} className="h-10 w-24 rounded-full bg-muted animate-pulse" />
             ))}
           </div>
         </div>
         <div className="px-4 space-y-6">
           {[...Array(2)].map((_, i) => (
             <div key={i}>
               <div className="mb-3 h-6 w-1/2 rounded-md bg-muted animate-pulse" />
               <div className="flex gap-3 overflow-x-hidden">
                 {[...Array(2)].map((_, j) => (
                   <div key={j} className="w-52 flex-shrink-0">
                     <div className="bg-card rounded-2xl overflow-hidden">
                       <div className="h-32 bg-muted animate-pulse" />
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           ))}
         </div>
       </div>
     );
  }
  
  return (
    <div className={`min-h-screen bg-background text-foreground flex flex-col pt-16 ${isPremium ? 'pb-20' : 'pb-[320px]'}`}>
      <TopNavbar showBack backTo="/" backLabel={ui?.backToHome}>
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted/40 px-3 py-1 rounded-full border border-border/50 shadow-sm max-w-[160px] sm:max-w-xs truncate">
          {academies.find(a => a.id === selectedAcademyId)?.name || getTranslation(selectedAcademyId, selectedLang.code)}
        </span>
      </TopNavbar>

      <main className="flex-grow">
        <div className="mx-4 mt-5 mb-6">
          <div className="relative w-full aspect-video max-h-56 overflow-hidden rounded-2xl group">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200"
              alt="Banner"
              className={`w-full h-full object-cover ${!isPremium ? 'grayscale-[50%]' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 z-10 flex flex-col items-start">
              <span className="text-[10px] font-black tracking-widest bg-primary text-white px-2 py-0.5 mb-1.5 drop-shadow">
                NEXCLASS
              </span>
              <h3 className="text-white font-extrabold text-xl leading-tight line-clamp-2 drop-shadow-md tracking-tight">
                {isPremium ? ui?.welcomePremium : ui?.welcomeFree}
              </h3>
            </div>
            
            {!isPremium && (
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{ui?.lockedTag}</span>
                    </div>
                </div>
            )}
          </div>
        </div>

        <CourseGrid 
          selectedCategory={selectedCategory} 
          selectedAcademyId={selectedAcademyId} 
          isLocked={!isPremium} 
          setSelectedCategory={setSelectedCategory}
        />
      </main>

      {isPremium ? (
        <BottomNavbar />
      ) : (
        <div className="fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-md border-t border-border z-50 rounded-t-3xl shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.2)] dark:shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.9)] p-6 pb-8 animate-in slide-in-from-bottom duration-500">
            <div className="max-w-md mx-auto flex flex-col gap-4">
              <div className="flex items-center justify-between mb-1">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{ui?.accessTitle}</h3>
                    <p className="text-xs text-muted-foreground">{ui?.accessSubtitle}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-red-400 line-through">{selectedLang.originalPrice ? `${selectedLang.currency}${selectedLang.originalPrice}` : '999.000'}</span>
                    <span className="text-sm bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full font-bold">{ui?.promoPrice}</span>
                  </div>
              </div>
                 
              <div className="space-y-3">
                  <input 
                    type="email" 
                    placeholder={ui?.emailPlaceholder}
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground transition-all"
                  />
                  <input 
                    type="password" 
                    placeholder={ui?.passwordPlaceholder}
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground transition-all"
                  />
              </div>

              <button 
                onClick={handlePayment}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl shadow-lg shadow-primary/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>{ui?.payButton}</span>
                <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </div>
         </div>
      )}
    </div>
  );
};

export default Index;
