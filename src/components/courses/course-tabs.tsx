"use client";

import { useRef, useState } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ListChecks,
  PlayCircle,
  Sparkles,
  Target,
} from "lucide-react";
import type { Course } from "@/types";
import { usePublicLocale } from "@/context/public-locale";
import { cn } from "@/lib/utils";

type TabId = "overview" | "curriculum" | "outcomes";

const TABS: {
  id: TabId;
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", labelAr: "نظرة عامة", labelEn: "Overview", icon: Target },
  { id: "curriculum", labelAr: "محتوى الدورة", labelEn: "Course Content", icon: ListChecks },
  { id: "outcomes", labelAr: "ماذا ستتعلم؟", labelEn: "What you'll learn", icon: CheckCircle2 },
];

/**
 * تبويبات تفاصيل الدورة بأسلوب منصات التعليم الاحترافية (Udemy-style):
 * - صندوق مخرجات التعلم المؤطّر في نظرة عامة وتبويب المخرجات
 * - شريط ملخص المنهج + زر «توسيع الكل / طي الكل» للأكورديون
 * - بطاقات متجاورة للمتطلبات والفئة المستهدفة
 * - حالات فارغة أنيقة ودعم التبديل بين العربية والإنجليزية
 */
export function CourseTabs({
  course,
  curriculumSlot,
}: {
  course: Course;
  curriculumSlot?: React.ReactNode;
}) {
  const { isEn } = usePublicLocale();
  const [activeTab, setActiveTab] = useState<TabId>(curriculumSlot ? "curriculum" : "overview");
  const [openModules, setOpenModules] = useState<number[]>([0]);
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    overview: null,
    curriculum: null,
    outcomes: null,
  });

  const totalModules = course.curriculum.length;
  const totalLessons = course.curriculum.reduce((sum, mod) => sum + mod.lessons.length, 0);
  const allExpanded = totalModules > 0 && openModules.length === totalModules;

  const toggleModule = (index: number) => {
    setOpenModules((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const toggleAllModules = () => {
    if (allExpanded) {
      setOpenModules([]);
    } else {
      setOpenModules(course.curriculum.map((_, i) => i));
    }
  };

  /** تنقل بالأسهم بين التبويبات (مع مراعاة اتجاه RTL) */
  const handleTablistKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const rtl = document.documentElement.getAttribute("dir") === "rtl";
    const forwardKey = rtl ? "ArrowLeft" : "ArrowRight";
    const currentIndex = TABS.findIndex((tab) => tab.id === activeTab);

    let nextIndex = currentIndex;
    if (event.key === forwardKey) nextIndex = (currentIndex + 1) % TABS.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight")
      nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;

    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  const outcomesBox =
    course.learningOutcomes.length > 0 ? (
      <div className="rounded-2xl border border-charcoal-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="h-4 w-4 text-brand-400" />
          <h3 className="text-base font-bold text-charcoal-900 sm:text-lg">
            {isEn ? "What you'll learn" : "ماذا ستتعلم في هذه الدورة؟"}
          </h3>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {course.learningOutcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-600"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600/15 text-brand-400">
                <Check aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>
    ) : null;

  return (
    <div>
      {/* أزرار التبويبات */}
      <div
        role="tablist"
        aria-label={isEn ? "Course details" : "تفاصيل الدورة"}
        onKeyDown={handleTablistKeyDown}
        className="flex flex-wrap gap-2 border-b border-charcoal-200"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el;
            }}
            role="tab"
            id={`course-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`course-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              activeTab === tab.id
                ? "border-brand-600 text-brand-700"
                : "border-transparent text-charcoal-500 hover:text-charcoal-900",
            )}
          >
            <tab.icon className="h-4 w-4" aria-hidden="true" />
            {isEn ? tab.labelEn : tab.labelAr}
          </button>
        ))}
      </div>

      {/* المحتوى */}
      <div className="py-8">
        {activeTab === "overview" && (
          <div
            id="course-panel-overview"
            role="tabpanel"
            aria-labelledby="course-tab-overview"
            tabIndex={0}
            className="space-y-6 leading-relaxed text-charcoal-600"
          >
            {/* صندوق المخرجات بأسلوب Udemy يظهر مباشرة في النظرة العامة */}
            {outcomesBox}

            {/* الوصف التفصيلي */}
            {course.description.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-charcoal-900 sm:text-lg">
                  {isEn ? "Course Description" : "وصف الدورة"}
                </h3>
                {course.description.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-loose sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : null}

            {/* الفئة المستهدفة والمتطلبات جنباً إلى جنب */}
            {(course.audience?.length || course.requirements?.length) ? (
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {course.audience && course.audience.length > 0 && (
                  <div className="rounded-2xl border border-charcoal-200 bg-white p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-charcoal-900">
                      <Target aria-hidden="true" className="h-4 w-4 text-brand-400" />
                      {isEn ? "Who this course is for" : "هذه الدورة موجهة لـ"}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm">
                      {course.audience.map((entry) => (
                        <li key={entry} className="flex items-start gap-2">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400"
                          />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {course.requirements && course.requirements.length > 0 && (
                  <div className="rounded-2xl border border-charcoal-200 bg-white p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-charcoal-900">
                      <ListChecks aria-hidden="true" className="h-4 w-4 text-brand-400" />
                      {isEn ? "Requirements" : "المتطلبات قبل الدورة"}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm">
                      {course.requirements.map((entry) => (
                        <li key={entry} className="flex items-start gap-2">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400"
                          />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}

        {activeTab === "curriculum" && (
          <div
            id="course-panel-curriculum"
            role="tabpanel"
            aria-labelledby="course-tab-curriculum"
            tabIndex={0}
            className="space-y-4"
          >
            {curriculumSlot}
            {!curriculumSlot && totalModules > 0 ? (
              <>
                {/* شريط ملخص المنهج + زر توسيع/طي الكل بأسلوب Udemy */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-charcoal-600">
                    <BookOpen aria-hidden="true" className="h-4 w-4 text-brand-400" />
                    <span>
                      <strong className="font-bold text-charcoal-900">{totalModules}</strong>{" "}
                      {isEn ? "sections" : "محاور"}
                      {" · "}
                      <strong className="font-bold text-charcoal-900">{totalLessons}</strong>{" "}
                      {isEn ? "topics" : "نقطة تدريبية"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={toggleAllModules}
                    className="text-xs font-semibold text-brand-700 transition-colors hover:underline"
                  >
                    {allExpanded
                      ? (isEn ? "Collapse all sections" : "طيّ جميع المحاور")
                      : (isEn ? "Expand all sections" : "توسيع جميع المحاور")}
                  </button>
                </div>

                {/* قائمة المحاور والأكورديون */}
                <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white divide-y divide-charcoal-200">
                  {course.curriculum.map((module, index) => {
                    const isOpen = openModules.includes(index);
                    return (
                      <div key={module.title}>
                        <button
                          type="button"
                          onClick={() => toggleModule(index)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-charcoal-50"
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                                isOpen
                                  ? "bg-brand-600 text-brand-ink"
                                  : "bg-charcoal-100 text-charcoal-500",
                              )}
                            >
                              {index + 1}
                            </span>
                            <span className="truncate font-semibold text-charcoal-900">
                              {module.title}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-3">
                            <span className="text-xs text-charcoal-500">
                              {module.lessons.length}{" "}
                              {isEn ? "topics" : "موضوع"}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className={cn(
                                "h-4 w-4 text-charcoal-400 transition-transform duration-200",
                                isOpen && "rotate-180",
                              )}
                            />
                          </span>
                        </button>
                        {isOpen && (
                          <ul className="space-y-2.5 border-t border-charcoal-100 bg-charcoal-50/40 px-5 py-4">
                            {module.lessons.map((lesson) => (
                              <li
                                key={lesson}
                                className="flex items-start gap-2.5 text-sm text-charcoal-600"
                              >
                                <PlayCircle
                                  aria-hidden="true"
                                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                                />
                                <span>{lesson}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            ) : null}

            {!curriculumSlot && totalModules === 0 ? (
              <div className="rounded-2xl border border-dashed border-charcoal-200 bg-white p-8 text-center">
                <ListChecks aria-hidden="true" className="mx-auto h-8 w-8 text-charcoal-400" />
                <p className="mt-3 text-sm font-medium text-charcoal-900">
                  {isEn
                    ? "Detailed syllabus will be shared upon registration"
                    : "سيتم تزويدك بالمنهج التفصيلي فور التسجيل"}
                </p>
                <p className="mt-1 text-xs text-charcoal-500">
                  {isEn
                    ? "Contact us via WhatsApp for the full day-by-day schedule."
                    : "يمكنك التواصل معنا عبر واتساب لمعرفة جدول المحاور التفصيلي."}
                </p>
              </div>
            ) : null}
          </div>
        )}

        {activeTab === "outcomes" && (
          <div
            id="course-panel-outcomes"
            role="tabpanel"
            aria-labelledby="course-tab-outcomes"
            tabIndex={0}
          >
            {outcomesBox ?? (
              <div className="rounded-2xl border border-dashed border-charcoal-200 bg-white p-8 text-center">
                <CheckCircle2 aria-hidden="true" className="mx-auto h-8 w-8 text-charcoal-400" />
                <p className="mt-3 text-sm font-medium text-charcoal-900">
                  {isEn
                    ? "Practical hands-on skills tailored to the market"
                    : "مهارات تطبيقية عملية تؤهلك لسوق العمل"}
                </p>
                <p className="mt-1 text-xs text-charcoal-500">
                  {isEn
                    ? "Reach out via WhatsApp for full learning outcomes."
                    : "تواصل معنا عبر واتساب للاطلاع على كامل مخرجات التدريب."}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
