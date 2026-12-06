const EN_NAV_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/courses": "Courses",
  "/blog": "Blog",
  "/community": "Community",
  "/contact": "Contact",
  "/policies/privacy": "Privacy Policy",
  "/policies/terms": "Terms & Conditions",
  "/policies/refund": "Refund Policy",
  "/policies/registration-cancellation": "Registration & Cancellation",
};

/** ترجمة تسمية رابط شريط التنقل أو الفوتر عند تفعيل الإنجليزية */
export function translateNavLabel(href: string, arLabel: string, isEn: boolean): string {
  if (!isEn) return arLabel;
  return EN_NAV_LABELS[href] ?? arLabel;
}
