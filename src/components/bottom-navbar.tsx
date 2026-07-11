import { Home, BookOpen, User, GraduationCap } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useColor } from "../contexts/ColorContext";
import { getAcademies, type Academy, getTranslation } from "../lib/data";

export const BottomNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  const { selectedLang, selectedAcademyId, setSelectedAcademyId } = useColor();
  const labels = selectedLang.content.ui.bottomNav;

  const [academies, setAcademies] = useState<Academy[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const loadAcademies = async () => {
      const acads = await getAcademies(selectedLang.code);
      setAcademies(acads);
    };
    loadAcademies();
  }, [selectedLang.code]);

  return (
    <>
      {/* Backdrop overlay for closing the dropdown */}
      {showDropdown && (
        <div 
          className="fixed inset-0 z-40 bg-transparent" 
          onClick={() => setShowDropdown(false)}
        />
      )}

      <div dir="ltr" className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl z-50 border-t border-border/40 shadow-lg">
        <div className="max-w-md mx-auto relative">
          
          {/* Academy Selector Popover */}
          {showDropdown && academies.length > 0 && (
            <div className="absolute bottom-[105%] left-1/2 -translate-x-1/2 mb-2 w-72 bg-card/95 backdrop-blur-xl border border-border/50 rounded-2xl p-2 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
              <div className="px-3 py-1.5 border-b border-border/30 mb-1">
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block text-center">
                  {selectedLang.code === "id" ? "Pilih Akademi / Kelas" : "Choose Academy"}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                {academies.map((academy) => {
                  const isActive = selectedAcademyId === academy.id;
                  return (
                    <button
                      key={academy.id}
                      onClick={() => {
                        setSelectedAcademyId(academy.id);
                        setShowDropdown(false);
                        if (path !== "/courses") {
                          navigate("/courses");
                        }
                      }}
                      className={`w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? "bg-primary text-primary-foreground font-extrabold shadow-sm"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      <span>{academy.name}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Tabs */}
          <div className="flex justify-around items-center py-2.5">
            <Link
              to="/courses"
              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all duration-300 ${
                path === "/courses" 
                  ? "text-primary scale-105" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Home className="h-5 w-5" strokeWidth={path === "/courses" ? 2.5 : 2} />
              <span className="text-[10px] font-semibold tracking-wide">{labels.home}</span>
            </Link>
            
            <Link
              to="/my-courses"
              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all duration-300 ${
                path === "/my-courses" 
                  ? "text-primary scale-105" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="h-5 w-5" strokeWidth={path === "/my-courses" ? 2.5 : 2} />
              <span className="text-[10px] font-semibold tracking-wide">{labels.myCourses}</span>
            </Link>

            {/* Academy Selector Tab (Next to Kelas Saya) */}
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all duration-300 relative cursor-pointer ${
                showDropdown
                  ? "text-primary scale-105" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="h-5 w-5" strokeWidth={showDropdown ? 2.5 : 2} />
              <span className="text-[10px] font-semibold tracking-wide">
                {selectedLang.code === "id" ? "Pilih Kelas" : "Academy"}
              </span>
            </button>

            <Link
              to="/profile"
              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all duration-300 ${
                path === "/profile" 
                  ? "text-primary scale-105" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="h-5 w-5" strokeWidth={path === "/profile" ? 2.5 : 2} />
              <span className="text-[10px] font-semibold tracking-wide">{labels.account}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
