"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  ExternalLink,
  Film,
  GraduationCap,
  Heart,
  Lightbulb,
  Send,
  Smartphone,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { brandTokens } from "@/components/brand/brand-tokens";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePublicLocale } from "@/context/public-locale";
import { siteConfig } from "@/data/site";
import { staticOrgLogo } from "@/data/content";
import type { HeroContent } from "@/data/admin/types";
import type { PartnerOrg, StatItem, Testimonial } from "@/types";

const ABOUT_CHECKS = [
  {
    ar: "منهج تدريبي عملي مبني على معايير الصناعة العالمية",
    en: "Practical curriculum built on global industry standards",
  },
  {
    ar: "بيئة استوديو احترافية مجهزة بأحدث المعدات والإضاءة",
    en: "Professional studio with state-of-the-art gear & lighting",
  },
  {
    ar: "شراكات مع كبرى الجهات الحكومية والعلامات العالمية",
    en: "Strategic partnerships with government bodies and global brands",
  },
  {
    ar: "شهادات معتمدة وتمكين فعلي لدخول سوق العمل",
    en: "Certified programs that genuinely open the job market",
  },
];

const VISION_MISSION_VALUES = [
  {
    titleAr: "رؤيتنا",
    titleEn: "Our Vision",
    descAr:
      "أن نكون المرجع الإقليمي الأول في تأهيل المصوّرين والمنتجين البصريين بمعايير عالمية.",
    descEn:
      "To be the regional reference for training photographers and visual producers to international standards.",
  },
  {
    titleAr: "رسالتنا",
    titleEn: "Our Mission",
    descAr:
      "تمكين المواهب السعودية والعربية بتدريب احترافي يفتح لهم أبواب سوق العمل العالمي.",
    descEn:
      "Empowering Saudi and Arab talent with professional training that opens global market opportunities.",
  },
  {
    titleAr: "قيمنا",
    titleEn: "Our Values",
    descAr:
      "الجودة، الشغف، الاحترافية، والشراكة طويلة الأمد مع كل من يثق بنا.",
    descEn:
      "Quality, passion, professionalism, and long-term partnership with everyone who trusts us.",
  },
];

const CORE_PILLARS = [
  {
    icon: Camera,
    titleAr: "خبرة احترافية",
    titleEn: "Professional Expertise",
    descAr: "مدربون محترفون معتمدون وذوو خبرة طويلة في الصناعة.",
    descEn: "Certified professional trainers with deep industry experience.",
  },
  {
    icon: Users,
    titleAr: "تمكين الكفاءات",
    titleEn: "Empowering Talent",
    descAr: "تمكين أكثر من 5,000 موهبة سعودية لدخول سوق العمل.",
    descEn: "Over 5,000 Saudi creatives empowered to enter the market.",
  },
  {
    icon: Award,
    titleAr: "جودة معتمدة",
    titleEn: "Certified Quality",
    descAr: "برامج تدريبية تتماشى مع معايير الصناعة العالمية.",
    descEn: "Programs aligned with global industry standards.",
  },
];

const TRAINING_PROGRAMS = [
  {
    icon: Camera,
    titleAr: "أساسيات التصوير الفوتوغرافي",
    titleEn: "Photography Fundamentals",
    descAr:
      "البوابة الأولى لاحتراف التصوير: الكاميرا، التكوين، التعريض، والإبداع البصري.",
    descEn:
      "Your gateway to professional photography: camera, composition, exposure, and visual creativity.",
  },
  {
    icon: Lightbulb,
    titleAr: "احتراف الإضاءة الشاملة",
    titleEn: "Mastering Lighting",
    descAr:
      "ورشة مكثفة من الصفر إلى السينمائي والفاشن — التحكم الكامل في كل لوك.",
    descEn:
      "An intensive workshop from the basics to cinematic and fashion lighting.",
  },
  {
    icon: Heart,
    titleAr: "تصوير البيوتي والفاشن",
    titleEn: "Beauty & Fashion Photography",
    descAr: "تقنيات الاستوديو، التنقيح المتقدم، والعمل مع العارضين.",
    descEn: "Studio techniques, high-end retouching, and working with models.",
  },
  {
    icon: Sparkles,
    titleAr: "تصوير الأعراس",
    titleEn: "Wedding Photography",
    descAr: "توثيق احترافي للحظات الإنسانية في أصعب ظروف الإضاءة.",
    descEn:
      "Professional documentation of human moments in challenging lighting conditions.",
  },
  {
    icon: Utensils,
    titleAr: "تصوير الأطعمة والمنتجات",
    titleEn: "Food & Product Photography",
    descAr:
      "محتوى تجاري احترافي للمطاعم، العلامات التجارية، والتسويق الرقمي.",
    descEn:
      "Professional commercial content for restaurants, brands, and digital marketing.",
  },
  {
    icon: Film,
    titleAr: "احتراف الفيديو والمونتاج",
    titleEn: "Video & Editing Mastery",
    descAr: "رحلة شاملة من التصوير إلى المونتاج بمستوى الإنتاج السينمائي.",
    descEn:
      "A complete journey from filming to editing at cinematic production quality.",
  },
  {
    icon: Smartphone,
    titleAr: "التصوير بالجوال",
    titleEn: "Mobile Photography",
    descAr: "إنتاج محتوى احترافي بأبسط الأدوات لصنّاع المحتوى.",
    descEn:
      "Producing professional content with the simplest tools — for content creators.",
  },
  {
    icon: GraduationCap,
    titleAr: "الدبلومة الشاملة",
    titleEn: "The Comprehensive Diploma",
    descAr: "برنامج متكامل يجمع كل المسارات لتأهيل مصوّر محترف بشكل كامل.",
    descEn:
      "An integrated program that combines all tracks to build a fully fledged professional.",
  },
];

const WORKSHOP_GALLERY = [
  {
    src: "/images/workshops/workshop-1.jpg",
    alt: "ورشة تصوير البيوتي والإضاءة الزرقاء داخل استوديو بيت المصور",
    altEn: "Beauty photography and blue lighting workshop inside Bayt Al Mosawer studio",
  },
  {
    src: "/images/workshops/workshop-2.jpg",
    alt: "تدريب عملي على التصوير في الاستوديو الأبيض (السايكلوراما)",
    altEn: "Hands-on photography training in the white cyclorama studio",
  },
  {
    src: "/images/workshops/workshop-3.jpg",
    alt: "مجموعة متدربين يطبقون تصوير البورتريه والإضاءة في الورشة",
    altEn: "Trainees practicing portrait photography and lighting during a workshop",
  },
  {
    src: "/images/workshops/workshop-4.jpg",
    alt: "ورشة الإضاءة الإبداعية بأنابيب RGB داخل الاستوديو",
    altEn: "Creative RGB tube lighting workshop inside the studio",
  },
];

const EN_STAT_LABELS: Record<string, string> = {
  "متدرب ومتدربة": "Trainees",
  "متدرب": "Trainees",
  "دورة تدريبية": "Training courses",
  "ورشة وبرنامج تدريبي": "Workshops & programs",
  "سنوات خبرة": "Years of experience",
  "سنوات في الصناعة": "Years in the industry",
  "شريك نجاح": "Success partners",
  "تقييم إيجابي": "Positive reviews",
};

const IMPACT_STATS = [
  { value: "+5,000", labelAr: "متدرب ومتدربة", labelEn: "Trainees" },
  { value: "+20", labelAr: "ورشة وبرنامج تدريبي", labelEn: "Workshops & programs" },
  { value: "+10", labelAr: "سنوات في الصناعة", labelEn: "Years in the industry" },
  { value: "99%", labelAr: "تقييم إيجابي", labelEn: "Positive reviews" },
];

const SUCCESS_PARTNERS = [
  {
    nameAr: "NANLITE",
    nameEn: "NANLITE",
    logo: "/images/nanlite-logo_brandlogos.net_jey7u.png",
  },
  {
    nameAr: "نيوم (NEOM)",
    nameEn: "NEOM",
    logo: "/images/Neom.png",
  },
  {
    nameAr: "SONY",
    nameEn: "SONY",
    logo: "/images/Sony-01.png",
  },
  {
    nameAr: "جامعة الأعمال والتكنولوجيا (UBT)",
    nameEn: "University of Business & Technology (UBT)",
    logo: "/images/ubt_logo-26009518.png",
  },
];

const TRAINEE_TESTIMONIALS = [
  {
    initialAr: "ح",
    initialEn: "H",
    nameAr: "حنين",
    nameEn: "Haneen",
    roleAr: "متدربة — تصوير البيوتي",
    roleEn: "Trainee — Beauty Photography",
    quoteAr:
      "بيت المصور فعلاً بيت لكل مصور. المدرب متعاون ومحترم وأمين في توصيل المعلومة.",
    quoteEn:
      "Bayt Al Mosawer truly is a home for every photographer. The trainer is collaborative, respectful, and faithful in delivering knowledge.",
  },
  {
    initialAr: "م",
    initialEn: "M",
    nameAr: "مشاعل المشعل",
    nameEn: "Mashael Almeshal",
    roleAr: "مصوّرة محترفة",
    roleEn: "Professional photographer",
    quoteAr:
      "من أجمل الورش التدريبية. تنظيم رائع، اهتمام بأدق التفاصيل، أنصح به الجميع.",
    quoteEn:
      "One of the most beautiful training workshops. Great organization and attention to the smallest details. I recommend it to everyone.",
  },
  {
    initialAr: "ن",
    initialEn: "N",
    nameAr: "نوف",
    nameEn: "Nouf",
    roleAr: "متدربة — احتراف الإضاءة",
    roleEn: "Trainee — Mastering Lighting",
    quoteAr:
      "أكاديمية محترمة جداً والمدرب متمكن. حسيت إن كل ريال دفعته رجع لي أضعاف.",
    quoteEn:
      "A very professional academy and a capable trainer. I felt every riyal I paid came back to me multiplied.",
  },
];

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 h-0.5 w-24 rounded-full bg-gradient-to-l from-[var(--bm-orange)] to-[var(--bm-orange)]/20"
    />
  );
}

/** 1. الافتتاحية (Hero) */
export function ProfileHero({ content }: { content?: HeroContent }) {
  const { isEn } = usePublicLocale();
  const heroImage =
    content?.image && content.image !== "/images/hero.jpg"
      ? content.image
      : "/images/hero-profile.jpg";
  const arTitle = content?.title?.trim();
  const arSubtitle = content?.description?.trim();
  const arPrimaryCta = content?.primaryCta?.text?.trim() || "تعرّف على خدماتنا";
  const arSecondaryCta = content?.secondaryCta?.text?.trim() || "فرص الشراكة";
  const primaryHref = isEn ? "#services" : (content?.primaryCta?.url || "#services");
  const rawSecondaryUrl = content?.secondaryCta?.url?.trim();
  const secondaryHref = isEn
    ? "/about"
    : arSecondaryCta.includes("تواصل") && (!rawSecondaryUrl || rawSecondaryUrl === "/courses" || rawSecondaryUrl === primaryHref)
      ? "/contact"
      : (rawSecondaryUrl || "/about");

  const renderArabicTitle = (titleText?: string) => {
    const text = titleText || "نصنع مصوّري الجيل القادم في المملكة العربية السعودية";
    const highlight = "مصوّري الجيل القادم";
    const idx = text.indexOf(highlight);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-[var(--bm-orange)]">{highlight}</span>
        {text.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <section
      id="top"
      style={brandTokens}
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[var(--bm-ink)] text-white"
    >
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt={
            isEn
              ? "Bayt Al Mosawer professional training studio"
              : (content?.imageAlt || "استوديو التدريب الاحترافي في بيت المصور")
          }
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[var(--bm-ink)]/95 via-[var(--bm-ink)]/80 to-[var(--bm-ink)]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--bm-ink)] via-transparent to-[var(--bm-ink)]/40"
        />
      </div>

      <Container className="relative">
        <div className="flex min-h-[480px] items-center py-14 sm:min-h-[600px] sm:py-24 lg:min-h-[680px]">
          <div className="w-full max-w-3xl">
            <h1
              id="hero-title"
              className="text-2xl font-bold leading-[1.25] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {isEn ? (
                <>
                  Crafting the{" "}
                  <span className="text-[var(--bm-orange)]">
                    next generation of photographers
                  </span>{" "}
                  in the Kingdom of Saudi Arabia
                </>
              ) : (
                renderArabicTitle(arTitle)
              )}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-6 sm:text-lg">
              {isEn
                ? "Bayt Al Mosawer — the first specialized place for photography and videography education in Saudi Arabia. A certified training partner for global brands and a platform empowering Saudi talent within Vision 2030."
                : (arSubtitle ||
                  "بيت المصور — أول مكان متخصص في تعليم التصوير الفوتوغرافي والفيديو في المملكة. شريك تدريبي معتمد للعلامات العالمية، ومنصة لتمكين المواهب السعودية ضمن رؤية 2030.")}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-12 w-full bg-[var(--bm-orange)] px-7 text-base font-bold text-[var(--bm-ink)] hover:bg-white hover:text-[var(--bm-ink)] sm:w-auto"
              >
                <a href={primaryHref}>
                  {isEn ? "Explore our services" : arPrimaryCta}
                  {isEn ? (
                    <ArrowRight aria-hidden="true" className="ms-2 h-4 w-4" />
                  ) : (
                    <ArrowLeft aria-hidden="true" className="ms-2 h-4 w-4" />
                  )}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full border-white/25 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/15 hover:text-white sm:w-auto"
              >
                <Link href={secondaryHref}>
                  {isEn ? "Partnership opportunities" : arSecondaryCta}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** 2. من نحن */
export function AboutSection() {
  const { isEn } = usePublicLocale();

  return (
    <section
      id="about"
      style={brandTokens}
      aria-labelledby="about-title"
      className="overflow-x-clip bg-[var(--bm-ink)] py-14 text-white sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
                {isEn ? "ABOUT US" : "من نحن"}
              </p>
              <h2
                id="about-title"
                className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {isEn ? (
                  <>
                    A home for everyone who sees the world{" "}
                    <span className="text-[var(--bm-orange)]">through the lens</span>
                  </>
                ) : (
                  <>
                    بيت لكل من يرى العالم{" "}
                    <span className="text-[var(--bm-orange)]">من خلف العدسة</span>
                  </>
                )}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--bm-gray-200)]">
                {isEn ? (
                  <>
                    <p>
                      <strong className="font-bold text-white">Bayt Al Mosawer</strong> is
                      the first specialized place for photography and videography education
                      in the Kingdom of Saudi Arabia, founded in 2018 in Jeddah by a group
                      of professional photographers and trainers.
                    </p>
                    <p>
                      We believe creative vision can be taught. Our programs combine
                      academic foundations with field practice inside a studio equipped
                      with the latest gear and professional lighting.
                    </p>
                    <p>
                      Over more than seven years, we have graduated more than{" "}
                      <strong className="font-bold text-white">5,000 photographers</strong>
                      , trained teams from government and international institutions, and
                      contributed to Vision 2030&apos;s mission of empowering creative
                      talent.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong className="font-bold text-white">بيت المصور</strong> هو
                      أول مكان متخصص في تعليم التصوير الفوتوغرافي والفيديو في المملكة
                      العربية السعودية، تأسس عام 2018 في مدينة جدة على يد نخبة من
                      المصوّرين والمدرّبين المحترفين.
                    </p>
                    <p>
                      نؤمن بأن الإبداع البصري يُتعلَّم، ولذلك صمّمنا برامجنا لتكون تجربة
                      عملية متكاملة، تجمع بين المعرفة الأكاديمية والتطبيق الميداني داخل
                      بيئة استوديو مجهّزة بأحدث المعدّات والإضاءة الاحترافية.
                    </p>
                    <p>
                      على مدى أكثر من سبع سنوات، خرّجنا أكثر من{" "}
                      <strong className="font-bold text-white">
                        5,000 مصوّر ومصوّرة
                      </strong>
                      ، وشاركنا في تدريب فرق تابعة لجهات حكومية ومؤسسات دولية، مساهمين
                      بذلك في تحقيق أهداف رؤية المملكة 2030 لتمكين الكوادر الإبداعية.
                    </p>
                  </>
                )}
              </div>

              <ul className="mt-7 space-y-3">
                {ABOUT_CHECKS.map((item) => (
                  <li key={item.ar} className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--bm-orange)]"
                    />
                    <span className="text-sm font-medium text-[var(--bm-gray-100)] sm:text-base">
                      {isEn ? item.en : item.ar}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl shadow-[var(--bm-orange)]/10 sm:aspect-[3/4]">
              <Image
                src="/images/about-profile.jpg"
                alt={
                  isEn
                    ? "Hands-on training workshop inside Bayt Al Mosawer studio"
                    : "ورشة عمل تدريبية داخل استوديو بيت المصور"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** 3. الرؤية والرسالة والقيم */
export function VisionMissionValuesSection() {
  const { isEn } = usePublicLocale();

  return (
    <section
      style={brandTokens}
      aria-label={isEn ? "Vision, Mission and Values" : "الرؤية والرسالة والقيم"}
      className="overflow-x-clip bg-[var(--bm-ink)] py-12 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {VISION_MISSION_VALUES.map((item, idx) => (
            <Reveal key={item.titleAr} delay={idx * 90}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-[var(--bm-orange)]/40 sm:p-8">
                <h3 className="text-xl font-bold text-[var(--bm-orange)]">
                  {isEn ? item.titleEn : item.titleAr}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
                  {isEn ? item.descEn : item.descAr}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** 4. ركائز القيمة الأساسية */
export function CorePillarsSection() {
  const { isEn } = usePublicLocale();

  return (
    <section
      style={brandTokens}
      aria-label={isEn ? "Core Value Pillars" : "ركائز القيمة"}
      className="overflow-x-clip bg-[var(--bm-ink)] py-12 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.titleAr} delay={idx * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/40 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                    {isEn ? pillar.titleEn : pillar.titleAr}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {isEn ? pillar.descEn : pillar.descAr}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** 5. خدماتنا وبرامجنا التدريبية + نموذج الشركات */
export function ServicesAndCorporateSection({
  whatsappHref,
}: {
  whatsappHref?: string;
}) {
  const { isEn } = usePublicLocale();
  const [company, setCompany] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceDetails, setServiceDetails] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = isEn
      ? [
          "Hello, Corporate Custom Training Inquiry:",
          `Company name: ${company}`,
          `Contact person: ${contactPerson}`,
          `Phone number: ${phone}`,
          `Requested service: ${serviceDetails}`,
        ].join("\n")
      : [
          "السلام عليكم، طلب خدمة مخصصة للشركات:",
          `اسم الشركة: ${company}`,
          `مسؤول التواصل: ${contactPerson}`,
          `رقم الجوال: ${phone}`,
          `الخدمة المطلوبة: ${serviceDetails}`,
        ].join("\n");

    const baseHref = whatsappHref?.split("?")[0] || `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;
    const url = `${baseHref}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="services"
      style={brandTokens}
      aria-labelledby="services-title"
      className="overflow-x-clip border-y border-white/10 bg-[var(--bm-ink)] py-14 text-white sm:py-20 lg:py-28"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
            {isEn ? "OUR SERVICES" : "خدماتنا"}
          </p>
          <h2
            id="services-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {isEn ? "Professional training programs" : "برامج تدريبية احترافية"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-4 sm:text-lg">
            {isEn
              ? "Learning tracks designed to global industry standards, delivered both on-site and online."
              : "مسارات تعليمية مصمّمة بمعايير الصناعة العالمية، نُقدّمها حضورياً وأونلاين."}
          </p>
          <SectionDivider />
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_PROGRAMS.map((program, idx) => {
            const Icon = program.icon;
            return (
              <Reveal key={program.titleAr} delay={idx * 50}>
                <Link
                  href="/courses"
                  className="group block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/60 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20 transition-transform group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-[var(--bm-orange)]">
                    {isEn ? program.titleEn : program.titleAr}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {isEn ? program.descEn : program.descAr}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* بطاقة منصة تأجير المساحات والمعدات المنفصلة */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[var(--bm-orange)]/25 bg-gradient-to-l from-[var(--bm-orange)]/10 via-white/[0.04] to-white/[0.02] p-6 backdrop-blur sm:mt-12 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20">
              <Camera aria-hidden="true" className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                {isEn ? "Studios & Gear Rental Platform" : "تأجير المساحات ومعدات التصوير"}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                {isEn
                  ? "Need an equipped studio or professional camera gear? Book directly through our dedicated rental platform."
                  : "تبحث عن استوديو مجهّز أو معدات تصوير احترافية؟ احجز مباشرة عبر منصتنا المتخصصة للتأجير."}
              </p>
            </div>
          </div>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-11 w-full shrink-0 gap-2 border-[var(--bm-orange)]/50 bg-white/5 px-6 text-sm font-bold text-white hover:bg-[var(--bm-orange)] hover:text-[var(--bm-ink)] sm:w-auto"
          >
            <a
              href="https://gears.baytalmosawer.net/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isEn ? "Visit Rental Platform" : "زيارة منصة التأجير"}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* بطاقة الحلول المخصصة للشركات */}
        <div
          id="corporate-inquiry"
          className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-white shadow-xl backdrop-blur sm:mt-16 sm:p-10 md:p-14"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-white sm:text-3xl">
              {isEn
                ? "Tailored solutions for brands & corporations"
                : "حلول مخصصة للشركات والعلامات التجارية"}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
              {isEn
                ? "We design custom training programs and events for our partners. Fill in your company details and the service you need — we'll get back to you on WhatsApp."
                : "نُصمّم برامج تدريبية وفعاليات احترافية بناءً على احتياجات شركائنا. اكتب بيانات شركتك والخدمة المطلوبة وسنتواصل معك مباشرة عبر واتساب."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-4 md:grid-cols-3">
            <Input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={isEn ? "Company name" : "اسم الشركة"}
              aria-label={isEn ? "Company name" : "اسم الشركة"}
              className="h-12 border-white/15 bg-white/[0.07] text-white placeholder:text-[var(--bm-gray-200)]/85"
            />
            <Input
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder={isEn ? "Contact person" : "اسم مسؤول التواصل"}
              aria-label={isEn ? "Contact person" : "اسم مسؤول التواصل"}
              className="h-12 border-white/15 bg-white/[0.07] text-white placeholder:text-[var(--bm-gray-200)]/85"
            />
            <Input
              required
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={isEn ? "Phone number" : "رقم الجوال"}
              aria-label={isEn ? "Phone number" : "رقم الجوال"}
              className={
                isEn
                  ? "h-12 border-white/15 bg-white/[0.07] text-left text-white placeholder:text-[var(--bm-gray-200)]/85"
                  : "h-12 border-white/15 bg-white/[0.07] text-right text-white placeholder:text-[var(--bm-gray-200)]/85"
              }
            />
            <Textarea
              required
              rows={3}
              value={serviceDetails}
              onChange={(e) => setServiceDetails(e.target.value)}
              placeholder={
                isEn
                  ? "Requested service (e.g. corporate photographer training)"
                  : "الخدمة المطلوبة (مثال: تدريب مصوري الشركة)"
              }
              aria-label={isEn ? "Requested service" : "الخدمة المطلوبة"}
              className="border-white/15 bg-white/[0.07] text-white placeholder:text-[var(--bm-gray-200)]/85 md:col-span-3"
            />
            <Button
              type="submit"
              size="lg"
              className="h-12 bg-[var(--bm-orange)] text-base font-bold text-[var(--bm-ink)] hover:bg-white hover:text-[var(--bm-ink)] md:col-span-3"
            >
              <Send aria-hidden="true" className="me-2 h-4 w-4" />
              {isEn ? "Send via WhatsApp" : "إرسال عبر واتساب"}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}

/** 6. أعمالنا — من داخل ورش العمل */
export function WorkshopGallerySection() {
  const { isEn } = usePublicLocale();

  return (
    <section
      style={brandTokens}
      aria-labelledby="gallery-title"
      className="overflow-x-clip bg-[var(--bm-ink)] py-14 text-white sm:py-20 lg:py-24"
    >
      <Container>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
            {isEn ? "OUR WORK" : "أعمالنا"}
          </p>
          <h2
            id="gallery-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {isEn ? "From inside our workshops" : "من داخل الورش التدريبية"}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-4">
          {WORKSHOP_GALLERY.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-sm"
            >
              <Image
                src={photo.src}
                alt={isEn ? photo.altEn : photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** 7. إنجازاتنا: الأرقام، شركاء النجاح، آراء المتدربين، رؤية 2030 */
export function AchievementsSection({
  stats,
  partners,
  testimonials,
}: {
  stats?: StatItem[];
  partners?: PartnerOrg[];
  testimonials?: { title: string; description: string; items: Testimonial[] };
}) {
  const { isEn } = usePublicLocale();

  const resolvedStats =
    stats && stats.length > 0
      ? stats.map((s) => ({
          value: s.suffix === "%" ? `${s.value}%` : `${s.suffix ?? ""}${s.value}`,
          label: isEn ? (EN_STAT_LABELS[s.label.trim()] ?? s.label) : s.label,
        }))
      : IMPACT_STATS.map((s) => ({
          value: s.value,
          label: isEn ? s.labelEn : s.labelAr,
        }));

  const resolvedPartners =
    !isEn && partners && partners.length > 0
      ? partners
          .map((p) => ({
            name: p.name,
            logo: p.logo || staticOrgLogo(p.name) || "",
          }))
          .filter((p) => Boolean(p.logo))
      : SUCCESS_PARTNERS.map((p) => ({
          name: isEn ? p.nameEn : p.nameAr,
          logo: p.logo,
        }));

  const cmsTestimonials =
    testimonials?.items.filter(
      (t) => t.name.trim() !== "" && t.name.trim() !== "مراجعة الإطلاق" && t.text.trim() !== "",
    ) ?? [];

  const resolvedTestimonials =
    !isEn && cmsTestimonials.length > 0
      ? cmsTestimonials.map((t) => ({
          initial: t.name.trim().charAt(0) || "م",
          name: t.name,
          role: t.role,
          quote: t.text,
        }))
      : TRAINEE_TESTIMONIALS.map((t) => ({
          initial: isEn ? t.initialEn : t.initialAr,
          name: isEn ? t.nameEn : t.nameAr,
          role: isEn ? t.roleEn : t.roleAr,
          quote: isEn ? t.quoteEn : t.quoteAr,
        }));

  return (
    <section
      id="achievements"
      style={brandTokens}
      aria-labelledby="achievements-title"
      className="overflow-x-clip bg-[var(--bm-ink)] pb-24 pt-14 text-white sm:py-20 lg:py-28"
    >
      <Container>
        {/* 7a. أثرنا بالأرقام */}
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
            {isEn ? "ACHIEVEMENTS" : "الإنجازات"}
          </p>
          <h2
            id="achievements-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {isEn ? "Our impact in numbers" : "إنجازاتنا بالأرقام"}
          </h2>
          <SectionDivider />

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-4 md:gap-5">
            {resolvedStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur sm:p-6 lg:p-8"
              >
                <p
                  dir="ltr"
                  className="text-2xl font-bold tracking-tight text-[var(--bm-orange)] sm:text-3xl lg:text-4xl xl:text-5xl"
                >
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[var(--bm-gray-200)] sm:mt-2 sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 7b. شركاء النجاح */}
        <div className="mt-14 sm:mt-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
            {isEn ? "TRUSTED BY" : "بثقة"}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {isEn ? "Success Partners" : "شركاء النجاح"}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
            {isEn
              ? "Proud to be trusted by government bodies and global brands in the visual industry."
              : "فخورون بثقة جهات حكومية وعلامات عالمية في الصناعة البصرية."}
          </p>
          <SectionDivider />

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-4">
            {resolvedPartners.map((partner) => (
              <div
                key={partner.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm"
              >
                <div
                  data-partner-logo="true"
                  className="relative flex aspect-[5/3] items-center justify-center bg-[#f4f4f6] p-4 sm:p-6"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-contain p-3 sm:p-5"
                  />
                </div>
                <div className="border-t border-white/10 bg-white/[0.04] px-3 py-2.5 text-center sm:px-4 sm:py-3">
                  <p className="text-xs font-semibold text-white sm:text-sm">
                    {partner.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7c. آراء المتدربين */}
        <div className="mt-14 sm:mt-20">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {isEn
              ? "Trainee testimonials"
              : (testimonials?.title?.trim() || "آراء متدربينا")}
          </h3>

          <div
            className={`mt-6 grid gap-4 sm:mt-8 sm:gap-5 ${
              resolvedTestimonials.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            }`}
          >
            {resolvedTestimonials.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-7"
              >
                <p className="text-base leading-relaxed text-[var(--bm-gray-100)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bm-orange)] text-base font-bold text-[var(--bm-ink)]">
                    {item.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--bm-gray-200)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7c-2. ركائز القيمة الأساسية (تحت آراء متدربينا) */}
        <div className="mt-14 grid gap-4 sm:mt-16 sm:gap-6 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.titleAr} delay={idx * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/40 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                    {isEn ? pillar.titleEn : pillar.titleAr}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {isEn ? pillar.descEn : pillar.descAr}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 7d. بطاقة رؤية 2030 */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-white shadow-xl backdrop-blur sm:mt-16 sm:p-10 md:p-14">
          <h3 className="text-xl font-bold text-[var(--bm-orange)] sm:text-3xl">
            {isEn ? "Vision 2030" : "رؤية 2030"}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-4 sm:text-lg">
            {isEn
              ? "We contribute directly to Saudi Vision 2030 by qualifying Saudi talent in the creative and entertainment industries, enabling them to compete in local and regional markets, and helping build a visual content industry that reflects the Kingdom's new identity."
              : "نساهم بشكل مباشر في تحقيق أهداف رؤية المملكة 2030 من خلال تأهيل الكوادر السعودية في قطاع الصناعة الإبداعية والترفيه، وتمكينهم من المنافسة في سوق العمل المحلي والإقليمي، وبناء صناعة محتوى بصري تعكس الهوية الجديدة للمملكة."}
          </p>
        </div>
      </Container>
    </section>
  );
}
