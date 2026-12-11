import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  FileText,
  Tag,
  UserRound,
} from "lucide-react";

import {
  getAchievementBySlug,
  getRelatedAchievements,
} from "@/lib/data/achievements";
import BackButton from "@/components/BackButton";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

function getCanonicalUrl(slug) {
  const path = `/achievements/${encodeURIComponent(slug)}`;
  return siteUrl ? `${siteUrl}${path}` : path;
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function plainText(html = "") {
  return String(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(value, withDay = true) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    ...(withDay ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function DetailItem({ icon: Icon, label, children }) {
  if (!children) return null;

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p className="mt-1 wrap-break-words text-sm font-medium leading-6 text-slate-800">
          {children}
        </p>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const achievement = await getAchievementBySlug(slug);

  if (!achievement) {
    return {
      title: "Achievement Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = achievement.title;
  const description =
    achievement.shortDescription?.trim() ||
    plainText(achievement.description).slice(0, 155) ||
    `${achievement.title}, an achievement of the Department of Computer Science.`;

  const canonical = getCanonicalUrl(achievement.slug);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      ...(achievement.achievementDate
        ? {
            publishedTime: new Date(
              achievement.achievementDate
            ).toISOString(),
          }
        : {}),
      ...(achievement.image ? { images: [{ url: achievement.image }] } : {}),
    },
    twitter: {
      card: achievement.image ? "summary_large_image" : "summary",
      title,
      description,
      ...(achievement.image ? { images: [achievement.image] } : {}),
    },
  };
}

export default async function AchievementDetailPage({ params }) {
  const { slug } = await params;
  const achievement = await getAchievementBySlug(slug);

  if (!achievement) notFound();

  const related = await getRelatedAchievements(achievement.slug, 3);

  const canonical = getCanonicalUrl(achievement.slug);
  const date = formatDate(achievement.achievementDate);
  const hasDescription = Boolean(plainText(achievement.description));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: achievement.title,
    url: canonical,
    description:
      achievement.shortDescription || plainText(achievement.description),
    ...(achievement.image ? { image: achievement.image } : {}),
    ...(achievement.achievementDate
      ? {
          datePublished: new Date(achievement.achievementDate).toISOString(),
        }
      : {}),
    ...(achievement.recipient
      ? { about: { "@type": "Thing", name: achievement.recipient } }
      : {}),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          ...(siteUrl ? { item: siteUrl } : {}),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Achievements",
          item: siteUrl ? `${siteUrl}/achievements` : "/achievements",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: achievement.title,
          item: canonical,
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-blue-950 px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage: "linear-gradient(to bottom, black, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="mx-auto max-w-7xl">
          <BackButton
            fallbackUrl="/achievements"
            label="All Achievements"
          />

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                {achievement.category && (
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                    {achievement.category}
                  </span>
                )}

                {achievement.isFeatured && (
                  <span className="rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-blue-950">
                    Featured
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {achievement.title}
              </h1>

              {achievement.shortDescription && (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8">
                  {achievement.shortDescription}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
                {achievement.recipient && (
                  <span className="inline-flex items-center gap-2">
                    <UserRound size={17} className="text-amber-400" />
                    {achievement.recipient}
                  </span>
                )}
                {achievement.organization && (
                  <span className="inline-flex items-center gap-2">
                    <Building2 size={17} className="text-amber-400" />
                    {achievement.organization}
                  </span>
                )}
                {date && (
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={17} className="text-amber-400" />
                    {date}
                  </span>
                )}
              </div>

              {achievement.certificateUrl && (
                <div className="mt-7">
                  <a
                    href={achievement.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 transition hover:bg-amber-300"
                  >
                    <FileText className="h-4 w-4" />
                    View certificate
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              {achievement.image ? (
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  fetchPriority="high"
                  className="aspect-16/10 w-full object-cover"
                />
              ) : (
                <div className="flex aspect-16/10 items-center justify-center bg-linear-to-br from-blue-900 to-blue-800">
                  <Award className="h-20 w-20 text-white/60" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-blue-950">
                  About this achievement
                </h2>
              </div>

              {hasDescription ? (
                <div className="mt-6">
                  <RichTextDisplay
                    content={achievement.description}
                    className="text-base leading-8"
                  />
                </div>
              ) : (
                <p className="mt-5 text-sm leading-7 text-slate-500">
                  A detailed description for this achievement has not been
                  added yet.
                </p>
              )}
            </article>
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:sticky lg:top-6">
            <h2 className="text-xl font-bold text-blue-950">
              Achievement details
            </h2>

            <div className="mt-6 space-y-6">
              <DetailItem icon={Tag} label="Category">
                {achievement.category}
              </DetailItem>
              <DetailItem icon={UserRound} label="Recipient">
                {achievement.recipient}
              </DetailItem>
              <DetailItem icon={Building2} label="Awarded by">
                {achievement.organization}
              </DetailItem>
              <DetailItem icon={CalendarDays} label="Date">
                {date}
              </DetailItem>
            </div>

            {achievement.certificateUrl && (
              <div className="mt-7 border-t border-slate-100 pt-6">
                <a
                  href={achievement.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
                >
                  <FileText className="h-4 w-4" />
                  Open certificate
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="pb-12 sm:pb-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-blue-950">
              More achievements
            </h2>
            <div className="mt-2 h-1 w-12 rounded-full bg-amber-400" />

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item._id}
                  href={`/achievements/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="aspect-video overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Award className="h-10 w-10 text-white/60" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    {item.category && (
                      <p className="text-xs font-bold text-blue-700">
                        {item.category}
                      </p>
                    )}
                    <h3 className="mt-2 text-lg font-bold leading-snug text-blue-950 group-hover:text-blue-800">
                      {item.title}
                    </h3>
                    {item.shortDescription && (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                        {item.shortDescription}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Link
          href="/achievements"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse all achievements
        </Link>
      </div>
    </main>
  );
}