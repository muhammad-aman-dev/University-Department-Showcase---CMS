import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Images,
  MapPin,
  User,
  Users,
  Wrench,
} from "lucide-react";

import { getLaboratoryBySlug } from "@/lib/data/laboratories";
import BackButton from "@/components/BackButton";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

function getCanonicalUrl(slug) {
  const p = `/research/laboratories/${encodeURIComponent(slug)}`;
  return siteUrl ? `${siteUrl}${p}` : p;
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
  const lab = await getLaboratoryBySlug(slug);

  if (!lab) {
    return {
      title: "Laboratory Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${lab.name} (Laboratory)`;
  const description =
    lab.shortDescription?.trim() ||
    plainText(lab.description).slice(0, 155) ||
    `Explore ${lab.name}, a research laboratory of the department.`;
  const canonical = getCanonicalUrl(lab.slug);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      ...(lab.image ? { images: [{ url: lab.image }] } : {}),
    },
    twitter: {
      card: lab.image ? "summary_large_image" : "summary",
      title,
      description,
      ...(lab.image ? { images: [lab.image] } : {}),
    },
  };
}

export default async function LaboratoryDetailPage({ params }) {
  const { slug } = await params;
  const lab = await getLaboratoryBySlug(slug);

  if (!lab) notFound();

  const canonical = getCanonicalUrl(lab.slug);
  const facilities = Array.isArray(lab.facilities) ? lab.facilities : [];
  const gallery = Array.isArray(lab.gallery) ? lab.gallery.filter(Boolean) : [];
  const hasDescription = Boolean(plainText(lab.description));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: lab.name,
    description: lab.shortDescription || plainText(lab.description),
    url: canonical,
    ...(lab.image ? { image: lab.image } : {}),
    ...(lab.location ? { address: lab.location } : {}),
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
            fallbackUrl="/research/laboratories"
            label="All Laboratories"
          />

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Laboratory
            </span>
          </div>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              {lab.isFeatured && (
                <span className="inline-block rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-blue-950">
                  Featured laboratory
                </span>
              )}

              <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {lab.name}
              </h1>

              {lab.shortDescription && (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8">
                  {lab.shortDescription}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-blue-100">
                {lab.location && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5">
                    <MapPin className="h-4 w-4 text-amber-400" />
                    {lab.location}
                  </span>
                )}
                {lab.capacity && (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5">
                    <Users className="h-4 w-4 text-amber-400" />
                    {lab.capacity}
                  </span>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              {lab.image ? (
                <img
                  src={lab.image}
                  alt={lab.name}
                  fetchPriority="high"
                  className="aspect-16/10 w-full object-cover"
                />
              ) : (
                <div className="flex aspect-16/10 items-center justify-center bg-linear-to-br from-blue-900 to-blue-800">
                  <FlaskConical className="h-20 w-20 text-white/60" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-8">
            {hasDescription && (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-blue-950">
                    About this laboratory
                  </h2>
                </div>

                <div className="mt-6">
                  <RichTextDisplay
                    content={lab.description}
                    className="text-base leading-8"
                  />
                </div>
              </article>
            )}

            {facilities.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-blue-950">
                      Facilities & equipment
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      What this laboratory offers
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {facilities.map((facility, index) => (
                    <li
                      key={`${facility}-${index}`}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" />
                      <span className="text-sm font-medium leading-6 text-slate-700">
                        {facility}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {gallery.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                    <Images className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-blue-950">Gallery</h2>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {gallery.map((url, index) => (
                    <a
                      key={`${url}-${index}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                    >
                      <img
                        src={url}
                        alt={`${lab.name} photo ${index + 1}`}
                        loading="lazy"
                        className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 lg:sticky lg:top-6">
            <h2 className="text-xl font-bold text-blue-950">
              Laboratory information
            </h2>

            <div className="mt-6 space-y-6">
              <DetailItem icon={User} label="Lab in-charge">
                {lab.incharge}
              </DetailItem>
              <DetailItem icon={MapPin} label="Location">
                {lab.location}
              </DetailItem>
              <DetailItem icon={Users} label="Capacity">
                {lab.capacity}
              </DetailItem>
              <DetailItem icon={Wrench} label="Facilities">
                {facilities.length ? `${facilities.length} listed` : null}
              </DetailItem>
            </div>

            {!lab.incharge && !lab.location && !lab.capacity && (
              <p className="mt-6 text-sm text-slate-500">
                Additional details will be added soon.
              </p>
            )}
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Link
          href="/research/laboratories"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse all laboratories
        </Link>
      </div>
    </main>
  );
}