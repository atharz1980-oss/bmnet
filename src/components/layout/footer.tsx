"use client";

/**
 * Footer — تذييل الموقع (Checkpoint 7 — D-45)
 * ---------------------------------------------
 * SSR ببيانات Phase 1 الثابتة، وبعد الترطيب من إعدادات الـ CMS:
 * النبذة + الروابط السريعة/القانونية (enabled) + السوشال المفعل + التواصل.
 */
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SocialIcons, WhatsAppIcon } from "@/components/shared/social-icons";
import { navLinks, policyLinks, siteConfig, socialLinks as staticSocialLinks } from "@/data/site";
import { images } from "@/data/images";
import { usePublicCms } from "@/context/public-cms";
import { AccountLink } from "@/components/layout/account-link";
import { Logo } from "@/components/brand/logo";
import { brandTokens } from "@/components/brand/brand-tokens";
import { BrandCoreShape } from "@/components/brand/brand-shape";
import { usePublicLocale } from "@/context/public-locale";
import { translateNavLabel } from "@/data/en-labels";

/*
 * المرحلة B2: ألوان الهوية الرسمية (رموز --bm-* من brand-tokens على الفوتر وحده).
 * الروابط بأهداف لمس 44px على الجوال، و24px على سطح المكتب كما كانت.
 */
const footerLink = "inline-flex min-h-11 items-center transition-colors hover:text-[var(--bm-white)] lg:min-h-6";

/** تذييل الموقع — نبذة، روابط، سياسات، بيانات تواصل */
export function Footer() {
  const year = 2026; // تثبيت السنة لتجنّب اختلاف الخادم والمتصفح — بيانات تجريبية
  const { isEn } = usePublicLocale();
  const { view } = usePublicCms();
  const settings = view?.settings;
  const footer = settings?.footer;

  const siteNameAr = settings?.siteNameAr ?? siteConfig.nameAr;
  const siteNameEn = settings?.siteNameEn ?? siteConfig.nameEn;
  const city = settings?.city ?? siteConfig.city;
  const logoSrc = settings?.logo ?? images.logo;
  const quickLinks = (
    footer?.quickLinks ?? navLinks.map((l) => ({ label: l.label, href: l.href }))
  ).filter((link) => link.href !== "/spaces" && link.href !== "/rentals" && link.href !== "/paths");
  const legalLinksNav = footer?.legalLinks ?? policyLinks;
  const socialItems = footer?.socialLinks ?? staticSocialLinks;
  const aboutText = isEn
    ? "The first specialized place for teaching photography, videography, and content creation in Jeddah, Saudi Arabia — offering hands-on programs for individuals and corporations."
    : (footer?.aboutText ??
      "مركز متخصص في التدريب على التصوير الفوتوغرافي والفيديو وصناعة المحتوى في جدة، ببرامج عملية للأفراد والشركات يقدمها مدربون محترفون.");
  const copyright = isEn
    ? `© ${year} ${siteNameEn} — All rights reserved`
    : (footer?.copyright ?? `© ${year} ${siteConfig.nameAr} — جميع الحقوق محفوظة`);
  const phoneHref = `tel:${settings?.phone ?? siteConfig.phone}`;
  const phoneDisplay = settings?.phoneDisplay ?? siteConfig.phoneDisplay;
  const whatsappHref = settings?.whatsappHref ?? siteConfig.whatsappLink;
  const cmsEmail = settings?.email?.trim();
  const email =
    !cmsEmail || cmsEmail.toLowerCase() === "info@baytalmosawer.com"
      ? siteConfig.email
      : cmsEmail;
  const cmsAddress = settings?.address?.trim();
  const rawAddress =
    !cmsAddress || cmsAddress.includes("الفيصلية") || cmsAddress.includes("الستين")
      ? siteConfig.address
      : cmsAddress;
  const address =
    isEn && /[\u0600-\u06FF]/.test(rawAddress)
      ? "Sari St. & Prince Sultan St., next to Jarir Bookstore, Al-Rawdah District – Jeddah, Saudi Arabia"
      : rawAddress;
  const channels = settings?.channels;

  return (
    <footer
      style={brandTokens}
      className="relative isolate mt-auto overflow-hidden border-t border-white/10 bg-[var(--bm-ink)] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[var(--bm-gray-200)] md:pb-0"
    >
      {/* عنصر هوية واحد (Brand Core) زخرفي: يطل من الحافة العلوية في الزاوية، والجزء الظاهر منه
          أقصر من الحشوة العلوية للفوتر فلا يلامس أي نص أو رابط. */}
      <BrandCoreShape className="pointer-events-none absolute -end-6 -top-10 -z-10 w-28 lg:end-[4%] lg:-top-14 lg:w-40" />
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* نبذة عن المركز */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--bm-white)]"
              aria-label={isEn ? `${siteNameEn} – Home` : `${siteNameAr} – الصفحة الرئيسية`}
            >
              <Logo
                variant="master"
                mode="light-on-dark"
                height={44}
                alt={isEn ? `${siteNameEn} — Home` : `${siteNameAr} — الصفحة الرئيسية`}
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{aboutText}</p>
            {socialItems.length > 0 && (
              <SocialIcons
                items={socialItems}
                className="mt-5 flex-wrap gap-1"
                iconClassName="h-11 w-11 shrink-0 text-[var(--bm-gray-200)] hover:bg-white/10 hover:text-[var(--bm-white)] lg:h-9 lg:w-9"
              />
            )}
          </div>

          {/* روابط سريعة */}
          <nav aria-label={isEn ? "Quick Links" : "روابط سريعة"} className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--bm-white)]">
              {isEn ? "Quick Links" : "روابط سريعة"}
            </h2>
            <ul className="mt-4 space-y-1 text-sm lg:space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {translateNavLabel(link.href, link.label, isEn)}
                  </Link>
                </li>
              ))}
              {/* مدخل الحساب آخر الروابط السريعة — بنفس تنسيقها ومسافاتها. */}
              <li>
                <AccountLink variant="footer" />
              </li>
            </ul>
          </nav>

          {/* السياسات */}
          <nav aria-label={isEn ? "Policies" : "السياسات"} className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--bm-white)]">
              {isEn ? "Policies" : "السياسات"}
            </h2>
            <ul className="mt-4 space-y-1 text-sm lg:space-y-2.5">
              {legalLinksNav.map((policy) => (
                <li key={policy.href}>
                  <Link href={policy.href} className={footerLink}>
                    {translateNavLabel(policy.href, policy.label, isEn)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* بيانات التواصل */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--bm-white)]">
              {isEn ? "Contact Us" : "تواصل معنا"}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {(!channels || channels.phone) && (
                <li>
                  <a
                    href={phoneHref}
                    className="flex min-h-11 items-center gap-2.5 transition-colors hover:text-[var(--bm-white)] lg:min-h-6"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[var(--bm-orange)]" aria-hidden="true" />
                    <span className="num-ltr" dir="ltr">
                      {phoneDisplay}
                    </span>
                  </a>
                </li>
              )}
              {(!channels || channels.whatsapp) && (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-2.5 transition-colors hover:text-[var(--bm-white)] lg:min-h-6"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[var(--bm-orange)]" />
                    <span>{isEn ? "WhatsApp" : "واتساب"}</span>
                    <span className="num-ltr" dir="ltr">
                      {phoneDisplay}
                    </span>
                  </a>
                </li>
              )}
              {(!channels || channels.email) && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="flex min-h-11 items-center gap-2.5 transition-colors hover:text-[var(--bm-white)] lg:min-h-6"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--bm-orange)]" />
                    <span className="font-latin">{email}</span>
                  </a>
                </li>
              )}
              {(!channels || channels.address) && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bm-orange)]" aria-hidden="true" />
                  <span>{address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </Container>

      {/* الشريط السفلي */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-[var(--bm-gray-200)] sm:flex-row">
          <p>{copyright}</p>
          <p className="font-latin">{siteNameEn} · {isEn ? "Jeddah" : city}</p>
        </Container>
      </div>
    </footer>
  );
}
