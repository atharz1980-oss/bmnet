"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import { CourseCard } from "@/components/courses/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";
import { getPublishedCourses } from "@/data/courses";
import { usePublicCms } from "@/context/public-cms";
import { usePublicLocale } from "@/context/public-locale";
import { cn } from "@/lib/utils";
import type { Course } from "@/types";

type LevelFilter = "all" | "beginner" | "intermediate" | "advanced" | "all-levels";
type PriceFilter = "all" | "free" | "paid" | "quote";
type SortOption = "featured" | "price-asc" | "price-desc";

const CATEGORY_EN: Record<string, string> = {
  "in-person-individuals": "In-Person (Individuals)",
  "in-person-corporates": "Corporate Training",
  online: "Online",
  private: "Private 1-on-1",
};

const LEVEL_OPTIONS: { value: LevelFilter; labelAr: string; labelEn: string }[] = [
  { value: "all", labelAr: "كل المستويات", labelEn: "All Levels" },
  { value: "beginner", labelAr: "مبتدئ", labelEn: "Beginner" },
  { value: "intermediate", labelAr: "متوسط", labelEn: "Intermediate" },
  { value: "advanced", labelAr: "متقدم", labelEn: "Advanced" },
  { value: "all-levels", labelAr: "جميع المستويات", labelEn: "All-Levels" },
];

const PRICE_OPTIONS: { value: PriceFilter; labelAr: string; labelEn: string }[] = [
  { value: "all", labelAr: "كل الأسعار", labelEn: "All Prices" },
  { value: "paid", labelAr: "مدفوعة", labelEn: "Paid" },
  { value: "free", labelAr: "مجانية", labelEn: "Free" },
  { value: "quote", labelAr: "حسب الطلب", labelEn: "Custom Quote" },
];

const SORT_OPTIONS: { value: SortOption; labelAr: string; labelEn: string }[] = [
  { value: "featured", labelAr: "المميزة أولاً", labelEn: "Featured First" },
  { value: "price-asc", labelAr: "السعر: الأقل أولاً", labelEn: "Price: Low to High" },
  { value: "price-desc", labelAr: "السعر: الأعلى أولاً", labelEn: "Price: High to Low" },
];

function matchesPrice(course: Course, priceFilter: PriceFilter): boolean {
  if (priceFilter === "all") return true;
  if (priceFilter === "free") return course.commercial === "free";
  if (priceFilter === "quote") return course.commercial === "quote" || course.category === "in-person-corporates";
  return course.commercial === "paid";
}

function effectivePrice(course: Course): number {
  if (course.commercial === "free") return 0;
  if (course.commercial === "quote" || course.category === "in-person-corporates") {
    return Number.MAX_SAFE_INTEGER;
  }
  return course.price;
}

/** استعراض وفلترة الدورات بتصميم Mobile-First متجاوب مع جميع الشاشات */
export function CoursesExplorer({ initialCategory }: { initialCategory?: string }) {
  const { isEn } = usePublicLocale();
  const { view } = usePublicCms();
  const allCourses = useMemo(
    () => view?.courses ?? getPublishedCourses(),
    [view?.courses],
  );

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory ?? "all");
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeAdvancedCount =
    (levelFilter !== "all" ? 1 : 0) +
    (priceFilter !== "all" ? 1 : 0) +
    (sortBy !== "featured" ? 1 : 0);

  const hasAnyFilter =
    activeCategory !== "all" ||
    searchQuery.trim() !== "" ||
    activeAdvancedCount > 0;

  const resetAllFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setLevelFilter("all");
    setPriceFilter("all");
    setSortBy("featured");
  };

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = allCourses.filter((course) => {
      if (activeCategory !== "all" && course.category !== activeCategory) return false;
      if (levelFilter !== "all" && course.level !== levelFilter) return false;
      if (!matchesPrice(course, priceFilter)) return false;

      if (query) {
        const haystack = [
          course.name,
          course.shortDescription,
          course.trainer?.name ?? "",
          ...(course.learningOutcomes ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return effectivePrice(a) - effectivePrice(b);
      if (sortBy === "price-desc") return effectivePrice(b) - effectivePrice(a);
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
  }, [allCourses, activeCategory, levelFilter, priceFilter, searchQuery, sortBy]);

  const tabs = useMemo(
    () => [
      { id: "all", name: isEn ? "All Courses" : "جميع الدورات", count: allCourses.length },
      ...categories.map((category) => ({
        id: category.id,
        name: isEn ? (CATEGORY_EN[category.id] ?? category.name) : category.name,
        count: allCourses.filter((course) => course.category === category.id).length,
      })),
    ],
    [allCourses, isEn],
  );

  return (
    <Container className="pb-24 pt-8 sm:py-14 lg:py-16">
      {/* 1. شريط البحث + زر فلاتر الجوال + فلاتر سطح المكتب */}
      <div className="rounded-2xl border border-charcoal-200 bg-white p-3.5 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          {/* البحث */}
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search by course name, trainer, or topic..."
                  : "ابحث باسم الدورة أو المدرب أو المهارة..."
              }
              aria-label={isEn ? "Search courses" : "البحث في الدورات"}
              className="h-11 pe-9 ps-10 text-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={isEn ? "Clear search" : "مسح البحث"}
                className="absolute end-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-charcoal-400 hover:text-charcoal-900"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          {/* زر فتح الفلاتر المتقدمة على الجوال */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className="h-11 flex-1 justify-between gap-2 text-sm font-medium"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-brand-400" />
                {isEn ? "Filters & Sort" : "تصفية وترتيب"}
              </span>
              {activeAdvancedCount > 0 ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-xs font-bold text-brand-ink">
                  {activeAdvancedCount}
                </span>
              ) : null}
            </Button>
            {hasAnyFilter ? (
              <Button
                type="button"
                variant="ghost"
                onClick={resetAllFilters}
                aria-label={isEn ? "Reset filters" : "إعادة تعيين"}
                className="h-11 px-3 text-xs text-charcoal-500 hover:text-charcoal-900"
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
              </Button>
            ) : null}
          </div>

          {/* فلاتر المستوى والسعر والترتيب (دائماً ظاهرة على md+، وقابلة للطي على الجوال) */}
          <div
            className={cn(
              "grid gap-2.5 sm:grid-cols-3 md:flex md:items-center",
              mobileFiltersOpen ? "grid pt-1" : "hidden md:flex",
            )}
          >
            <Select
              value={levelFilter}
              onValueChange={(v) => setLevelFilter(v as LevelFilter)}
            >
              <SelectTrigger
                aria-label={isEn ? "Filter by level" : "المستوى"}
                className="h-11 w-full text-sm md:w-40"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEVEL_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {isEn ? opt.labelEn : opt.labelAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={priceFilter}
              onValueChange={(v) => setPriceFilter(v as PriceFilter)}
            >
              <SelectTrigger
                aria-label={isEn ? "Filter by price" : "السعر"}
                className="h-11 w-full text-sm md:w-40"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PRICE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {isEn ? opt.labelEn : opt.labelAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={sortBy}
              onValueChange={(v) => setSortBy(v as SortOption)}
            >
              <SelectTrigger
                aria-label={isEn ? "Sort courses" : "ترتيب حسب"}
                className="h-11 w-full text-sm md:w-44"
              >
                <span className="flex items-center gap-1.5">
                  <ArrowUpDown aria-hidden="true" className="h-3.5 w-3.5 text-charcoal-400" />
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {isEn ? opt.labelEn : opt.labelAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 2. شريط الفئات — تمرير أفقي سلس على الجوال (Mobile-First) */}
        <div
          role="group"
          aria-label={isEn ? "Filter courses by category" : "فلترة الدورات حسب الفئة"}
          className="scrollbar-thin mt-3.5 flex gap-2 overflow-x-auto border-t border-charcoal-200 pt-3.5 sm:flex-wrap"
        >
          {tabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm lg:min-h-9",
                  active
                    ? "border-brand-600 bg-brand-600 text-brand-ink"
                    : "border-charcoal-200 bg-white text-charcoal-600 hover:border-charcoal-400 hover:text-charcoal-900",
                )}
              >
                {tab.name}
                <span
                  className={cn(
                    "ms-1.5 text-xs",
                    active ? "text-brand-ink" : "text-charcoal-400",
                  )}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. عدّاد النتائج وزر مسح الفلاتر */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-500 sm:text-sm">
        <p>
          {isEn ? (
            <>
              Showing <strong className="font-bold text-charcoal-900">{filtered.length}</strong> of{" "}
              <strong className="font-bold text-charcoal-900">{allCourses.length}</strong> courses
            </>
          ) : (
            <>
              عرض <strong className="font-bold text-charcoal-900">{filtered.length}</strong> من أصل{" "}
              <strong className="font-bold text-charcoal-900">{allCourses.length}</strong> دورة
            </>
          )}
        </p>

        {hasAnyFilter ? (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 font-medium text-brand-400 hover:underline"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            {isEn ? "Reset all filters" : "مسح كل الفلاتر"}
          </button>
        ) : null}
      </div>

      {/* 4. شبكة النتائج */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-charcoal-300 bg-white p-10 text-center">
          <Search aria-hidden="true" className="mx-auto h-9 w-9 text-charcoal-400" />
          <p className="mt-3 text-base font-bold text-charcoal-900">
            {isEn
              ? "No courses match your selected filters"
              : "لا توجد دورات مطابقة لخيارات الفلترة الحالية"}
          </p>
          <p className="mt-1.5 text-sm text-charcoal-500">
            {isEn
              ? "Try clearing some filters or searching with a different keyword."
              : "جرّب تغيير كلمات البحث أو إزالة بعض الفلاتر."}
          </p>
          <Button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 bg-brand-600 font-bold text-brand-ink hover:bg-brand-500"
          >
            {isEn ? "Show all courses" : "عرض جميع الدورات"}
          </Button>
        </div>
      )}
    </Container>
  );
}
