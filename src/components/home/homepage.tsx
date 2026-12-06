"use client";

/**
 * HomePage — الصفحة الرئيسية لبيت المصور
 * -----------------------------------------
 * تطابق بنية وأقسام الملف التعريفي الرسمي بالعربية، مع الحفاظ على الهوية البصرية
 * الرسمية للموقع (Navbar وFooter ثابتان عبر ChromeGate).
 */
import { usePublicCms } from "@/context/public-cms";

import {
  AboutSection,
  AchievementsSection,
  CorePillarsSection,
  ProfileHero,
  ServicesAndCorporateSection,
  VisionMissionValuesSection,
  WorkshopGallerySection,
} from "./profile-sections";

export function HomePage() {
  const { view } = usePublicCms();

  return (
    <>
      <ProfileHero />
      <AboutSection />
      <VisionMissionValuesSection />
      <CorePillarsSection />
      <ServicesAndCorporateSection whatsappHref={view?.settings.whatsappHref} />
      <WorkshopGallerySection />
      <AchievementsSection />
    </>
  );
}
