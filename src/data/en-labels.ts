const EN_NAV_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/courses": "Courses",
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
