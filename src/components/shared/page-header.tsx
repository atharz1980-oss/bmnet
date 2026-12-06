"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "./container";
import { usePublicLocale } from "@/context/public-locale";
import { translateBreadcrumbLabel, translatePageHeaderText } from "@/data/en-labels";

interface PageHeaderProps {
  title: string;
  titleEn?: string;
  description?: string;
  descriptionEn?: string;
  /** مسار التنقل — العناصر من الأقدم للأحدث */
  breadcrumb?: { label: string; labelEn?: string; href?: string }[];
  /** صورة خلفية اختيارية */
  backgroundImage?: string;
  imageAlt?: string;
}

/** ترويسة موحدة للصفحات الداخلية */
export function PageHeader({
  title,
  titleEn,
  description,
  descriptionEn,
  breadcrumb,
  backgroundImage,
  imageAlt,
}: PageHeaderProps) {
  const { isEn } = usePublicLocale();
  const displayTitle = isEn
    ? (titleEn ?? translatePageHeaderText(title, true))
    : title;
  const displayDescription = isEn
    ? (descriptionEn ?? (description ? translatePageHeaderText(description, true) : undefined))
    : description;

  return (
    <header className="relative overflow-hidden bg-charcoal-950 text-white">
      {backgroundImage ? (
        <>
          <Image
            src={backgroundImage}
            alt={imageAlt ?? ""}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/30"
          />
        </>
      ) : null}

      <Container className="relative py-14 sm:py-20">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav aria-label={isEn ? "Breadcrumb" : "مسار التنقل"} className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-charcoal-300">
              {breadcrumb.map((item, index) => {
                const label = isEn
                  ? (item.labelEn ?? translateBreadcrumbLabel(item.label, true))
                  : item.label;
                return (
                  <li key={`${item.label}-${index}`} className="flex min-h-11 items-center gap-1 lg:min-h-6">
                    {index > 0 &&
                      (isEn ? (
                        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-charcoal-500" />
                      ) : (
                        <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5 text-charcoal-500" />
                      ))}
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="flex min-h-11 items-center transition-colors hover:text-white lg:min-h-6"
                      >
                        {label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-medium text-brand-400">
                        {label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {displayTitle}
        </h1>
        {displayDescription ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-200 sm:text-lg">
            {displayDescription}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
