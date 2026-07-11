import { getCourses, getCategories, type Course, type Category } from "../lib/data";
import { CourseCard } from "./course-card";
import { useEffect, useState } from "react";
import { useColor } from "../contexts/ColorContext";
import React from "react";
import { ChevronRight, ArrowLeft } from "lucide-react";

interface CourseGridProps {
  selectedCategory: string;
  isLocked?: boolean;
  selectedAcademyId?: string;
  setSelectedCategory?: (category: string) => void;
}

const CourseCardSkeleton: React.FC<{ isHorizontal?: boolean }> = ({ isHorizontal = false }) => (
  <div className={isHorizontal ? "w-52 flex-shrink-0" : "w-full"}>
    <div className="bg-card rounded-2xl overflow-hidden">
      <div className="h-32 bg-muted animate-pulse" />
    </div>
  </div>
);

export const CourseGrid: React.FC<CourseGridProps> = ({ selectedCategory, isLocked = false, selectedAcademyId, setSelectedCategory }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { selectedLang } = useColor();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [coursesData, categoriesData] = await Promise.all([
        getCourses(
          selectedLang.code,
          selectedCategory === "popular" ? undefined : selectedCategory,
          selectedAcademyId
        ),
        getCategories(selectedLang.code, selectedAcademyId)
      ]);
      setCourses(coursesData);
      setCategories(categoriesData);
      setLoading(false);
    };

    fetchData();
  }, [selectedCategory, selectedLang.code, selectedAcademyId]);

  const handleLockedClick = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const content = selectedLang.content?.ui?.index || { emptyCategory: "No courses" };

  if (loading) {
    if (selectedCategory === "popular") {
      return (
        <div className="px-4 space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i}>
              <div className="mb-3 h-6 w-1/2 rounded-md bg-muted animate-pulse" />
              <div className="flex gap-3 overflow-x-hidden">
                {[...Array(3)].map((_, j) => (
                  <CourseCardSkeleton key={j} isHorizontal />
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    } else {
      return (
        <div className="px-4 py-4">
          <div className="grid grid-cols-2 gap-3 max-w-6xl mx-auto">
            {[...Array(6)].map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        </div>
      );
    }
  }

  if (selectedCategory === "popular") {
    const groupedCourses = groupCoursesByCategory(courses);
    
    return (
      <div className="px-4 space-y-6">
        {Object.entries(groupedCourses).map(([categoryId, categoryCourses]) => {
          const category = categories.find(cat => cat.id === categoryId);
          if (!category) return null;

          return (
            <CategorySection
              key={categoryId}
              category={category}
              courses={categoryCourses}
              selectedCategory={selectedCategory}
              isLocked={isLocked}
              onLockedClick={handleLockedClick}
              setSelectedCategory={setSelectedCategory}
            />
          );
        })}
      </div>
    );
  } else {
    return (
      <div className="flex flex-col">
        {/* Elegant sticky header when a specific category is active */}
        <div className="px-4 py-2 flex items-center justify-between border-b border-border/40 bg-background/50 backdrop-blur-md sticky top-0 z-10 mb-4">
          <button
            onClick={() => setSelectedCategory?.("popular")}
            className="inline-flex items-center gap-1.5 bg-muted hover:bg-muted/80 text-[11px] font-bold text-foreground px-3 py-1.5 rounded-full cursor-pointer transition-all border border-border/80"
          >
            <ArrowLeft size={12} />
            <span>{selectedLang.code === "id" ? "Semua Kategori" : "All Categories"}</span>
          </button>
          <span className="text-xs font-extrabold text-primary tracking-tight bg-primary/10 px-2.5 py-1 rounded-full">
            {categories.find(c => c.id === selectedCategory)?.name || selectedCategory}
          </span>
        </div>

        {courses.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-muted-foreground">{content.emptyCategory}</p>
          </div>
        ) : (
          <div className="px-4 pb-6">
            <div className="grid grid-cols-2 gap-3 max-w-6xl mx-auto">
              {courses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  selectedCategory={selectedCategory}
                  isLocked={isLocked}
                  onLockedClick={handleLockedClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
};

const groupCoursesByCategory = (allCourses: Course[]): { [key: string]: Course[] } => {
  const grouped: { [key: string]: Course[] } = {};
  
  allCourses.forEach(course => {
    if (course.category_id) {
      if (!grouped[course.category_id]) {
        grouped[course.category_id] = [];
      }
      grouped[course.category_id].push(course);
    }
  });
  
  return grouped;
};

interface CategorySectionProps {
  category: any;
  courses: Course[];
  selectedCategory: string;
  isLocked?: boolean;
  onLockedClick?: () => void;
  setSelectedCategory?: (category: string) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, courses, selectedCategory, isLocked, onLockedClick, setSelectedCategory }) => {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground tracking-tight">
          {category.name}
        </h2>
        {setSelectedCategory && (
          <button
            onClick={() => setSelectedCategory(category.id)}
            className="text-primary hover:text-primary/80 transition-colors p-1 rounded-full hover:bg-primary/10 cursor-pointer flex items-center justify-center active:scale-95"
            title={category.name}
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>
      
      <div
        className="flex gap-3 overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {courses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            isHorizontal
            selectedCategory={selectedCategory}
            isLocked={isLocked}
            onLockedClick={onLockedClick}
          />
        ))}
      </div>
    </div>
  );
};
