"use client";

/**
 * HomePage — الصفحة الرئيسية لبيت المصور
 * -----------------------------------------
 * تطابق بنية وأقسام الملف التعريفي الرسمي بالعربية، مع الحفاظ على الهوية البصرية
 * الرسمية للموقع (Navbar وFooter ثابتان عبر ChromeGate).
 */
import { usePublicCms } from "@/context/public-cms";

import {
  AchievementsSection,
  ProfileHero,
  ServicesAndCorporateSection,
  VisionMissionValuesSection,
  WorkshopGallerySection,
} from "./profile-sections";

export function HomePage() {
  const { view } = usePublicCms();
  const home = view?.homepage;

  return (
    <>
      <ProfileHero content={home?.hero} />
      <VisionMissionValuesSection />
      <ServicesAndCorporateSection whatsappHref={view?.settings.whatsappHref} />
      <WorkshopGallerySection />
      <AchievementsSection
        stats={home?.stats}
        partners={home?.partners}
        testimonials={home?.testimonials}
      />
    </>
  );
}
