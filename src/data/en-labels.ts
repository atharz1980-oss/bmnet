const EN_NAV_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/courses": "Courses",
  "/paths": "Learning Paths",
  "/blog": "Blog",
  "/community": "Community",
  "/contact": "Contact",
  "/corporate-training": "Corporate Training",
  "/policies/privacy": "Privacy Policy",
  "/policies/terms": "Terms & Conditions",
  "/policies/refund": "Refund Policy",
  "/policies/registration-cancellation": "Registration & Cancellation",
};

const EN_BREADCRUMB_LABELS: Record<string, string> = {
  "الرئيسية": "Home",
  "الدورات": "Courses",
  "المدونة": "Blog",
  "تواصل معنا": "Contact Us",
  "تدريب الشركات": "Corporate Training",
  "السياسات": "Policies",
  "سلة التسوق": "Shopping Cart",
  "المجتمع": "Community",
};

const EN_PAGE_HEADER_TEXT: Record<string, string> = {
  "الدورات": "Courses",
  "برامج تدريبية عملية بأوقات وأسعار واضحة — اختر فئتك وابدأ من حيث يناسبك.":
    "Practical training programs with clear schedules and pricing — choose your track and start where it suits you.",
  "مجتمع بيت المصور": "Bayt Al Mosawer Community",
  "شارك أعمالك، تابع المصورين، واستلهم من المجتمع.":
    "Share your work, follow photographers, and get inspired by the community.",
};

/** ترجمة تسمية رابط شريط التنقل أو الفوتر عند تفعيل الإنجليزية */
export function translateNavLabel(href: string, arLabel: string, isEn: boolean): string {
  if (!isEn) return arLabel;
  return EN_NAV_LABELS[href] ?? arLabel;
}

/** ترجمة مسار التنقل (Breadcrumb) عند تفعيل الإنجليزية */
export function translateBreadcrumbLabel(arLabel: string, isEn: boolean): string {
  if (!isEn) return arLabel;
  return EN_BREADCRUMB_LABELS[arLabel] ?? arLabel;
}

/** ترجمة نصوص ترويسة الصفحة العامة عند تفعيل الإنجليزية */
export function translatePageHeaderText(arText: string, isEn: boolean): string {
  if (!isEn) return arText;
  return EN_PAGE_HEADER_TEXT[arText] ?? arText;
}
