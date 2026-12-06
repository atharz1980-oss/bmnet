"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Camera,
  CheckCircle2,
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
import { siteConfig } from "@/data/site";

const ABOUT_CHECKS = [
  "منهج تدريبي عملي مبني على معايير الصناعة العالمية",
  "بيئة استوديو احترافية مجهزة بأحدث المعدات والإضاءة",
  "شراكات مع كبرى الجهات الحكومية والعلامات العالمية",
  "شهادات معتمدة وتمكين فعلي لدخول سوق العمل",
];

const VISION_MISSION_VALUES = [
  {
    title: "رؤيتنا",
    description:
      "أن نكون المرجع الإقليمي الأول في تأهيل المصوّرين والمنتجين البصريين بمعايير عالمية.",
  },
  {
    title: "رسالتنا",
    description:
      "تمكين المواهب السعودية والعربية بتدريب احترافي يفتح لهم أبواب سوق العمل العالمي.",
  },
  {
    title: "قيمنا",
    description:
      "الجودة، الشغف، الاحترافية، والشراكة طويلة الأمد مع كل من يثق بنا.",
  },
];

const CORE_PILLARS = [
  {
    icon: Camera,
    title: "خبرة احترافية",
    description: "مدربون محترفون معتمدون وذوو خبرة طويلة في الصناعة.",
  },
  {
    icon: Users,
    title: "تمكين الكفاءات",
    description: "تمكين أكثر من 5,000 موهبة سعودية لدخول سوق العمل.",
  },
  {
    icon: Award,
    title: "جودة معتمدة",
    description: "برامج تدريبية تتماشى مع معايير الصناعة العالمية.",
  },
];

const TRAINING_PROGRAMS = [
  {
    icon: Camera,
    title: "أساسيات التصوير الفوتوغرافي",
    description:
      "البوابة الأولى لاحتراف التصوير: الكاميرا، التكوين، التعريض، والإبداع البصري.",
  },
  {
    icon: Lightbulb,
    title: "احتراف الإضاءة الشاملة",
    description:
      "ورشة مكثفة من الصفر إلى السينمائي والفاشن — التحكم الكامل في كل لوك.",
  },
  {
    icon: Heart,
    title: "تصوير البيوتي والفاشن",
    description:
      "تقنيات الاستوديو، التنقيح المتقدم، والعمل مع العارضين.",
  },
  {
    icon: Sparkles,
    title: "تصوير الأعراس",
    description:
      "توثيق احترافي للحظات الإنسانية في أصعب ظروف الإضاءة.",
  },
  {
    icon: Utensils,
    title: "تصوير الأطعمة والمنتجات",
    description:
      "محتوى تجاري احترافي للمطاعم، العلامات التجارية، والتسويق الرقمي.",
  },
  {
    icon: Film,
    title: "احتراف الفيديو والمونتاج",
    description:
      "رحلة شاملة من التصوير إلى المونتاج بمستوى الإنتاج السينمائي.",
  },
  {
    icon: Smartphone,
    title: "التصوير بالجوال",
    description:
      "إنتاج محتوى احترافي بأبسط الأدوات لصنّاع المحتوى.",
  },
  {
    icon: GraduationCap,
    title: "الدبلومة الشاملة",
    description:
      "برنامج متكامل يجمع كل المسارات لتأهيل مصوّر محترف بشكل كامل.",
  },
];

const WORKSHOP_GALLERY = [
  {
    src: "/images/workshops/workshop-1.jpg",
    alt: "ورشة تصوير البيوتي والإضاءة الزرقاء داخل استوديو بيت المصور",
  },
  {
    src: "/images/workshops/workshop-2.jpg",
    alt: "تدريب عملي على التصوير في الاستوديو الأبيض (السايكلوراما)",
  },
  {
    src: "/images/workshops/workshop-3.jpg",
    alt: "مجموعة متدربين يطبقون تصوير البورتريه والإضاءة في الورشة",
  },
  {
    src: "/images/workshops/workshop-4.jpg",
    alt: "ورشة الإضاءة الإبداعية بأنابيب RGB داخل الاستوديو",
  },
];

const IMPACT_STATS = [
  { value: "+5,000", label: "متدرب ومتدربة" },
  { value: "+20", label: "ورشة وبرنامج تدريبي" },
  { value: "+10", label: "سنوات في الصناعة" },
  { value: "99%", label: "تقييم إيجابي" },
];

const SUCCESS_PARTNERS = [
  {
    name: "NANLITE",
    logo: "/images/nanlite-logo_brandlogos.net_jey7u.png",
  },
  {
    name: "نيوم (NEOM)",
    logo: "/images/Neom.png",
  },
  {
    name: "SONY",
    logo: "/images/Sony-01.png",
  },
  {
    name: "جامعة الأعمال والتكنولوجيا (UBT)",
    logo: "/images/ubt_logo-26009518.png",
  },
];

const TRAINEE_TESTIMONIALS = [
  {
    initial: "ح",
    name: "حنين",
    role: "متدربة — تصوير البيوتي",
    quote:
      "بيت المصور فعلاً بيت لكل مصور. المدرب متعاون ومحترم وأمين في توصيل المعلومة.",
  },
  {
    initial: "م",
    name: "مشاعل المشعل",
    role: "مصوّرة محترفة",
    quote:
      "من أجمل الورش التدريبية. تنظيم رائع، اهتمام بأدق التفاصيل، أنصح به الجميع.",
  },
  {
    initial: "ن",
    name: "نوف",
    role: "متدربة — احتراف الإضاءة",
    quote:
      "أكاديمية محترمة جداً والمدرب متمكن. حسيت إن كل ريال دفعته رجع لي أضعاف.",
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
export function ProfileHero() {
  return (
    <section
      id="top"
      style={brandTokens}
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[var(--bm-ink)] text-white"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-profile.jpg"
          alt="استوديو التدريب الاحترافي في بيت المصور"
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
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[var(--bm-gray-200)] backdrop-blur sm:mb-6 sm:px-4 sm:text-sm">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--bm-orange)]" />
              <span>الملف التعريفي الرسمي · 2026</span>
            </div>

            <h1
              id="hero-title"
              className="text-2xl font-bold leading-[1.25] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              نصنع{" "}
              <span className="text-[var(--bm-orange)]">مصوّري الجيل القادم</span>{" "}
              في المملكة العربية السعودية
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-6 sm:text-lg">
              بيت المصور — أول مكان متخصص في تعليم التصوير الفوتوغرافي والفيديو في
              المملكة. شريك تدريبي معتمد للعلامات العالمية، ومنصة لتمكين المواهب
              السعودية ضمن رؤية 2030.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-12 w-full bg-[var(--bm-orange)] px-7 text-base font-bold text-[var(--bm-ink)] hover:bg-white hover:text-[var(--bm-ink)] sm:w-auto"
              >
                <a href="#services">
                  تعرّف على خدماتنا
                  <ArrowLeft aria-hidden="true" className="ms-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full border-white/25 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/15 hover:text-white sm:w-auto"
              >
                <Link href="/about">فرص الشراكة</Link>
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
                من نحن
              </p>
              <h2
                id="about-title"
                className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                بيت لكل من يرى العالم{" "}
                <span className="text-[var(--bm-orange)]">من خلف العدسة</span>
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--bm-gray-200)]">
                <p>
                  <strong className="font-bold text-white">بيت المصور</strong> هو
                  أول مكان متخصص في تعليم التصوير الفوتوغرافي والفيديو في المملكة
                  العربية السعودية، تأسس عام 2018 في مدينة جدة على يد نخبة من المصوّرين
                  والمدرّبين المحترفين.
                </p>
                <p>
                  نؤمن بأن الإبداع البصري يُتعلَّم، ولذلك صمّمنا برامجنا لتكون تجربة
                  عملية متكاملة، تجمع بين المعرفة الأكاديمية والتطبيق الميداني داخل
                  بيئة استوديو مجهّزة بأحدث المعدّات والإضاءة الاحترافية.
                </p>
                <p>
                  على مدى أكثر من سبع سنوات، خرّجنا أكثر من{" "}
                  <strong className="font-bold text-white">5,000 مصوّر ومصوّرة</strong>
                  ، وشاركنا في تدريب فرق تابعة لجهات حكومية ومؤسسات دولية، مساهمين
                  بذلك في تحقيق أهداف رؤية المملكة 2030 لتمكين الكوادر الإبداعية.
                </p>
              </div>

              <ul className="mt-7 space-y-3">
                {ABOUT_CHECKS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--bm-orange)]"
                    />
                    <span className="text-sm font-medium text-[var(--bm-gray-100)] sm:text-base">
                      {item}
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
                alt="ورشة عمل تدريبية داخل استوديو بيت المصور"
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
  return (
    <section
      style={brandTokens}
      aria-label="الرؤية والرسالة والقيم"
      className="overflow-x-clip bg-[var(--bm-ink)] py-12 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {VISION_MISSION_VALUES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-[var(--bm-orange)]/40 sm:p-8">
                <h3 className="text-xl font-bold text-[var(--bm-orange)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
                  {item.description}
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
  return (
    <section
      style={brandTokens}
      aria-label="ركائز القيمة"
      className="overflow-x-clip bg-[var(--bm-ink)] py-12 text-white sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/40 sm:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {pillar.description}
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
  const [company, setCompany] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceDetails, setServiceDetails] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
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
            خدماتنا
          </p>
          <h2
            id="services-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            برامج تدريبية احترافية
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-4 sm:text-lg">
            مسارات تعليمية مصمّمة بمعايير الصناعة العالمية، نُقدّمها حضورياً وأونلاين.
          </p>
          <SectionDivider />
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_PROGRAMS.map((program, idx) => {
            const Icon = program.icon;
            return (
              <Reveal key={program.title} delay={idx * 50}>
                <Link
                  href="/courses"
                  className="group block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/60 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-[var(--bm-ink)] shadow-lg shadow-[var(--bm-orange)]/20 transition-transform group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-[var(--bm-orange)]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {program.description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* بطاقة الحلول المخصصة للشركات */}
        <div
          id="corporate-inquiry"
          className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-white shadow-xl backdrop-blur sm:mt-16 sm:p-10 md:p-14"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-white sm:text-3xl">
              حلول مخصصة للشركات والعلامات التجارية
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
              نُصمّم برامج تدريبية وفعاليات احترافية بناءً على احتياجات شركائنا. اكتب
              بيانات شركتك والخدمة المطلوبة وسنتواصل معك مباشرة عبر واتساب.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-4 md:grid-cols-2">
            <Input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="اسم الشركة"
              aria-label="اسم الشركة"
              className="h-12 border-white/15 bg-white/5 text-white placeholder:text-[var(--bm-gray-200)]/70"
            />
            <Input
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="اسم مسؤول التواصل"
              aria-label="اسم مسؤول التواصل"
              className="h-12 border-white/15 bg-white/5 text-white placeholder:text-[var(--bm-gray-200)]/70"
            />
            <Input
              required
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="رقم الجوال"
              aria-label="رقم الجوال"
              className="h-12 border-white/15 bg-white/5 text-right text-white placeholder:text-[var(--bm-gray-200)]/70"
            />
            <div className="hidden md:block" aria-hidden="true" />
            <Textarea
              required
              rows={3}
              value={serviceDetails}
              onChange={(e) => setServiceDetails(e.target.value)}
              placeholder="الخدمة المطلوبة (مثال: تدريب مصوري الشركة)"
              aria-label="الخدمة المطلوبة"
              className="border-white/15 bg-white/5 text-white placeholder:text-[var(--bm-gray-200)]/70 md:col-span-2"
            />
            <Button
              type="submit"
              size="lg"
              className="h-12 bg-[var(--bm-orange)] text-base font-bold text-[var(--bm-ink)] hover:bg-white hover:text-[var(--bm-ink)] md:col-span-2"
            >
              <Send aria-hidden="true" className="me-2 h-4 w-4" />
              إرسال عبر واتساب
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}

/** 6. أعمالنا — من داخل ورش العمل */
export function WorkshopGallerySection() {
  return (
    <section
      style={brandTokens}
      aria-labelledby="gallery-title"
      className="overflow-x-clip bg-[var(--bm-ink)] py-14 text-white sm:py-20 lg:py-24"
    >
      <Container>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
            أعمالنا
          </p>
          <h2
            id="gallery-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            من داخل الورش التدريبية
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
                alt={photo.alt}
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
export function AchievementsSection() {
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
            الإنجازات
          </p>
          <h2
            id="achievements-title"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            إنجازاتنا بالأرقام
          </h2>
          <SectionDivider />

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-4 md:gap-5">
            {IMPACT_STATS.map((stat) => (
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
            بثقة
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            شركاء النجاح
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:text-base">
            فخورون بثقة جهات حكومية وعلامات عالمية في الصناعة البصرية.
          </p>
          <SectionDivider />

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-4">
            {SUCCESS_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-sm"
              >
                <div className="relative flex aspect-[5/3] items-center justify-center bg-white p-4 sm:p-6">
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
            آراء متدربينا
          </h3>

          <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {TRAINEE_TESTIMONIALS.map((item) => (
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
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-[var(--bm-gray-200)]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 7d. بطاقة رؤية 2030 */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-white shadow-xl backdrop-blur sm:mt-16 sm:p-10 md:p-14">
          <h3 className="text-xl font-bold text-[var(--bm-orange)] sm:text-3xl">
            رؤية 2030
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--bm-gray-200)] sm:mt-4 sm:text-lg">
            نساهم بشكل مباشر في تحقيق أهداف رؤية المملكة 2030 من خلال تأهيل الكوادر
            السعودية في قطاع الصناعة الإبداعية والترفيه، وتمكينهم من المنافسة في سوق
            العمل المحلي والإقليمي، وبناء صناعة محتوى بصري تعكس هوية المملكة الجديدة.
          </p>
        </div>
      </Container>
    </section>
  );
}
