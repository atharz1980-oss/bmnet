import type { Metadata } from "next";

import { AboutSection } from "@/components/home/profile-sections";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "بيت المصور — أول مكان متخصص في تعليم التصوير الفوتوغرافي والفيديو في المملكة العربية السعودية، تأسس عام 2018 في جدة.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutSection />;
}
