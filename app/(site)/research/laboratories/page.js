import Link from "next/link";
import { ArrowUpRight, FlaskConical, MapPin, User, Users } from "lucide-react";
import { getLaboratories } from "@/lib/data/laboratories";
import { buildCollectionJsonLd, serializeJsonLd } from "@/lib/researchSeo";
import {
  CollaborationCTA,
  EmptyState,
  PageHero,
} from "@/components/research/ResearchUI";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");
const path = "/research/laboratories";
const canonicalUrl = siteUrl ? `${siteUrl}${path}` : undefined;

const pageName = "Laboratories";
const pageDescription =
  "Explore the research laboratories and facilities of the department, including equipment, locations, and lab in-charge details.";

export const metadata = {
  title: pageName,
  description: pageDescription,
  alternates: { canonical: canonicalUrl || path },
  openGraph: {
    type: "website",
    title: `${pageName} | Department Research`,
    description: pageDescription,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
  },
  robots: { index: true, follow: true },
};

export default async function LaboratoriesPage() {
  let labs = [];
  let loadError = false;

  try {
    labs = (await getLaboratories()) || [];
  } catch (error) {
    loadError = true;
    console.error("Failed to load laboratories:", error);
  }

  const structuredData = buildCollectionJsonLd({
    siteUrl,
    path,
    name: pageName,
    description: pageDescription,
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />

      <PageHero
        crumb="Laboratories"
        eyebrow="Research facilities"
        title="Our"
        highlight="laboratories"
        description="Discover the laboratories where our students and researchers experiment, build, and innovate."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {loadError ? (
            <EmptyState
              title="Laboratories could not be loaded"
              description="Please refresh the page or try again in a few moments."
            />
          ) : labs.length === 0 ? (
            <EmptyState
              title="No laboratories yet"
              description="Laboratories will appear here once they have been published."
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {labs.map((lab) => (
                <Link
                  key={lab._id}
                  href={`/research/laboratories/${lab.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {lab.image ? (
                      <img
                        src={lab.image}
                        alt={lab.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <FlaskConical className="h-12 w-12 text-white/70" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-linear-to-t from-blue-950/60 via-transparent to-transparent" />

                    {lab.isFeatured && (
                      <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h2 className="text-xl font-bold text-blue-950 transition group-hover:text-blue-800">
                      {lab.name}
                    </h2>

                    {lab.shortDescription && (
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                        {lab.shortDescription}
                      </p>
                    )}

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                      {lab.incharge && (
                        <p className="flex items-start gap-2.5">
                          <User className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                          <span>{lab.incharge}</span>
                        </p>
                      )}
                      {lab.location && (
                        <p className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                          <span>{lab.location}</span>
                        </p>
                      )}
                      {lab.capacity && (
                        <p className="flex items-start gap-2.5">
                          <Users className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                          <span>{lab.capacity}</span>
                        </p>
                      )}
                    </div>

                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-800">
                      View laboratory
                      <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CollaborationCTA />
    </main>
  );
}