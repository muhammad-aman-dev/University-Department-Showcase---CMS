# PROJECT EXPORT

Generated: 2026-12-11T12:12:23.987Z

## PROJECT STRUCTURE

```text
fyp/
├── app
│   ├── (site)
│   │   ├── about
│   │   │   └── page.js
│   │   ├── faculty
│   │   │   ├── [slug]
│   │   │   │   └── page.js
│   │   │   └── page.js
│   │   ├── programs
│   │   │   ├── [slug]
│   │   │   │   └── page.js
│   │   │   └── page.js
│   │   ├── projects
│   │   │   ├── [slug]
│   │   │   │   └── page.js
│   │   │   └── page.js
│   │   ├── research
│   │   │   ├── areas
│   │   │   │   ├── [slug]
│   │   │   │   │   └── page.js
│   │   │   │   └── page.js
│   │   │   ├── laboratories
│   │   │   │   ├── [slug]
│   │   │   │   │   └── page.js
│   │   │   │   └── page.js
│   │   │   ├── projects
│   │   │   │   ├── [slug]
│   │   │   │   │   └── page.js
│   │   │   │   └── page.js
│   │   │   └── publications
│   │   │       ├── [slug]
│   │   │       │   ├── not-found.js
│   │   │       │   └── page.js
│   │   │       ├── page.js
│   │   │       └── PublicationsClient.js
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── siteLayout.css
│   ├── admin
│   │   ├── (protected)
│   │   │   ├── about
│   │   │   │   └── page.js
│   │   │   ├── faculty
│   │   │   │   └── page.js
│   │   │   ├── homepage
│   │   │   │   └── page.js
│   │   │   ├── laboratories
│   │   │   │   └── page.js
│   │   │   ├── programs
│   │   │   │   ├── [id]
│   │   │   │   │   └── edit
│   │   │   │   │       └── page.js
│   │   │   │   ├── new
│   │   │   │   │   └── page.js
│   │   │   │   └── page.js
│   │   │   ├── projects
│   │   │   │   ├── [id]
│   │   │   │   │   └── edit
│   │   │   │   │       └── page.js
│   │   │   │   ├── new
│   │   │   │   │   └── page.js
│   │   │   │   └── page.js
│   │   │   ├── publications
│   │   │   │   ├── page.js
│   │   │   │   └── PublicationsAdminClient.js
│   │   │   ├── research
│   │   │   │   ├── areas
│   │   │   │   │   └── page.js
│   │   │   │   └── projects
│   │   │   │       └── page.js
│   │   │   ├── settings
│   │   │   │   └── page.js
│   │   │   ├── adminLayout.css
│   │   │   ├── layout.js
│   │   │   └── page.js
│   │   └── login
│   │       └── page.js
│   ├── api
│   │   ├── about
│   │   │   └── route.js
│   │   ├── admin
│   │   │   ├── about
│   │   │   │   └── route.js
│   │   │   ├── faculty
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.js
│   │   │   │   └── route.js
│   │   │   ├── homepage
│   │   │   │   └── route.js
│   │   │   ├── laboratories
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.js
│   │   │   │   └── route.js
│   │   │   ├── programs
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.js
│   │   │   │   └── route.js
│   │   │   ├── publications
│   │   │   │   └── route.js
│   │   │   ├── research
│   │   │   │   ├── areas
│   │   │   │   │   ├── [id]
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── route.js
│   │   │   │   └── projects
│   │   │   │       ├── [id]
│   │   │   │       │   └── route.js
│   │   │   │       └── route.js
│   │   │   ├── settings
│   │   │   │   └── route.js
│   │   │   ├── student-projects
│   │   │   │   ├── [id]
│   │   │   │   │   └── route.js
│   │   │   │   └── route.js
│   │   │   ├── upload
│   │   │   │   └── route.js
│   │   │   └── upload-file
│   │   │       └── route.js
│   │   ├── auth
│   │   │   ├── login
│   │   │   │   └── route.js
│   │   │   ├── logout
│   │   │   │   └── route.js
│   │   │   └── me
│   │   │       └── route.js
│   │   ├── faculty
│   │   │   └── route.js
│   │   ├── homepage
│   │   │   └── route.js
│   │   ├── laboratories
│   │   │   └── route.js
│   │   ├── programs
│   │   │   ├── [slug]
│   │   │   │   └── route.js
│   │   │   └── route.js
│   │   ├── research
│   │   │   ├── areas
│   │   │   │   └── route.js
│   │   │   ├── projects
│   │   │   │   └── route.js
│   │   │   └── publications
│   │   │       └── route.js
│   │   ├── site-settings
│   │   │   └── route.js
│   │   ├── student-projects
│   │   │   ├── [slug]
│   │   │   │   └── route.js
│   │   │   └── route.js
│   │   └── test-db
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   └── not-found.js
├── components
│   ├── about
│   │   ├── AboutFacilities.js
│   │   ├── AboutHero.js
│   │   ├── AboutHistory.js
│   │   ├── AboutIntroduction.js
│   │   ├── AboutObjectives.js
│   │   ├── AboutScope.js
│   │   └── AboutVisionMission.js
│   ├── admin
│   │   ├── about
│   │   │   └── AboutEditor.js
│   │   ├── faculty
│   │   │   ├── FacultyForm.js
│   │   │   └── FacultyManager.js
│   │   ├── homepage
│   │   │   └── HomepageEditor.js
│   │   ├── laboratories
│   │   │   └── LaboratoriesAdminClient.js
│   │   ├── login
│   │   │   └── AdminLoginForm.js
│   │   ├── media
│   │   │   ├── FileUploader.js
│   │   │   └── ImageUploader.js
│   │   ├── programs
│   │   │   ├── ProgramForm.js
│   │   │   └── ProgramsClient.js
│   │   ├── settings
│   │   │   └── SiteSettingsEditor.js
│   │   ├── student-projects
│   │   │   ├── EditStudentProjectForm.js
│   │   │   ├── NewStudentProjectForm.js
│   │   │   └── StudentProjectsPage.js
│   │   └── AdminShell.js
│   ├── home
│   │   ├── AchievementsSection.js
│   │   ├── HeroSection.js
│   │   ├── IntroductionSection.js
│   │   ├── NewsEventsNoticesSection.js
│   │   ├── ProjectsSection.js
│   │   ├── StatisticsSection.js
│   │   └── VisionMissionObjectivesSection.js
│   ├── layout
│   │   ├── Footer.js
│   │   └── Header.js
│   ├── programs
│   │   ├── ProgramCard.js
│   │   └── ProgramsBrowser.js
│   ├── research
│   │   ├── ResearchAreasClient.js
│   │   ├── ResearchProjectsClient.js
│   │   └── ResearchUI.js
│   ├── shared
│   │   ├── RichTextDisplay.js
│   │   └── RichTextEditor.js
│   ├── student-projects
│   │   └── StudentProjectsDirectory.js
│   ├── BackButton.js
│   └── ShowMoreList.js
├── lib
│   ├── data
│   │   ├── about.js
│   │   ├── faculty.js
│   │   ├── homepage.js
│   │   ├── laboratories.js
│   │   ├── programs.js
│   │   ├── publication-cache.js
│   │   ├── publications.js
│   │   ├── researchAreas.js
│   │   ├── researchDetails.js
│   │   ├── researchProjects.js
│   │   ├── site-settings.js
│   │   └── student-projects.js
│   ├── auth.js
│   ├── cloudinary.js
│   ├── db.js
│   ├── getCurrentUser.js
│   ├── getHomepageData.js
│   ├── requireAuth.js
│   └── researchSeo.js
├── models
│   ├── AboutPage.js
│   ├── Achievement.js
│   ├── ContactMessage.js
│   ├── Event.js
│   ├── Faculty.js
│   ├── Gallery.js
│   ├── HomePage.js
│   ├── Laboratory.js
│   ├── News.js
│   ├── Notice.js
│   ├── Program.js
│   ├── Publication.js
│   ├── ResearchArea.js
│   ├── ResearchProjects.js
│   ├── SiteSettings.js
│   ├── StudentProject.js
│   └── User.js
├── public
├── .gitignore
├── eslint.config.mjs
├── export-project.js
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── proxy.js
└── README.md

```

## PROJECT FILE CONTENTS


---

## File: .gitignore

````text
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

````


---

## File: app\(site)\about\page.js

````text
import AboutHero from "@/components/about/AboutHero";
import AboutIntroduction from "@/components/about/AboutIntroduction";
import AboutHistory from "@/components/about/AboutHistory";
import AboutVisionMission from "@/components/about/AboutVisionMission";
import AboutObjectives from "@/components/about/AboutObjectives";
import AboutScope from "@/components/about/AboutScope";
import AboutFacilities from "@/components/about/AboutFacilities";

import { getAboutPage } from "@/lib/data/about";

export async function generateMetadata() {
  const about = await getAboutPage();

  const title =
    about?.title?.trim() ||
    "About the Department";

  const description =
    about?.introduction?.trim() ||
    "Learn more about the Department of Computer Science, its history, vision, mission, objectives, scope, and facilities.";

  const image =
    about?.pageImage?.trim() ||
    about?.history?.image?.trim() ||
    "";

  return {
    title,
    description,
    alternates: {
      canonical: "/about",
    },

    ...(image
      ? {
          openGraph: {
            title,
            description,
            type: "website",
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          },

          twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
          },
        }
      : {}),
  };
}

export default async function AboutPage() {
  const about = await getAboutPage();

  if (!about) {
    return (
      <main className="min-h-[70vh] bg-slate-50">
        <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-8">
          <div className="max-w-xl text-center">
            <h1 className="text-2xl font-bold text-blue-950">
              About Department
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              About page content is currently unavailable.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50">
      <AboutHero
        title={about.title}
        image={about.pageImage}
      />

      {about.introduction && (
        <AboutIntroduction
          content={about.introduction}
        />
      )}

      {(about.history?.content ||
        about.history?.image ||
        about.history?.title) && (
        <AboutHistory
          history={about.history}
        />
      )}

      {(about.vision || about.mission) && (
        <AboutVisionMission
          vision={about.vision}
          mission={about.mission}
        />
      )}

      {about.objectives?.length > 0 && (
        <AboutObjectives
          objectives={about.objectives}
        />
      )}

      {about.scope && (
        <AboutScope
          scope={about.scope}
        />
      )}

      {about.facilities?.length > 0 && (
        <AboutFacilities
          facilities={about.facilities}
        />
      )}
    </main>
  );
}
````


---

## File: app\(site)\faculty\page.js

````text
import Link from "next/link";
import { getFaculty } from "@/lib/data/faculty";

export const metadata = {
  title: "Our Faculty",
  description:
    "Meet our faculty members and explore their academic backgrounds, expertise, research interests, publications, and projects.",
  alternates: {
    canonical: "/faculty",
  },
};

// Designation priority: lower number appears first
const designationPriority = {
  Professor: 1,
  "Associate Professor": 2,
  "Assistant Professor": 3,
  Lecturer: 4,
  "Research Officer": 5,
  "Visiting Faculty": 6,
  "Lab Engineer": 7,
  "Lab Instructor": 8,
  "Teaching Assistant": 9,
  Other: 10,
};

// Randomize members who have the same designation and order
function shuffleGroup(group) {
  const shuffled = [...group];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}


function sortFaculty(faculty) {
  const sorted = [...faculty].sort((a, b) => {
    if (a.isHOD !== b.isHOD) {
      return a.isHOD ? -1 : 1;
    }

    const priorityA =
      designationPriority[a.designation] ?? designationPriority.Other;

    const priorityB =
      designationPriority[b.designation] ?? designationPriority.Other;

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }
    return (a.order ?? 0) - (b.order ?? 0);
  });

  const result = [];
  let i = 0;

  while (i < sorted.length) {
    let j = i + 1;

    while (
      j < sorted.length &&
      sorted[j].isHOD === sorted[i].isHOD &&
      sorted[j].designation === sorted[i].designation &&
      (sorted[j].order ?? 0) === (sorted[i].order ?? 0)
    ) {
      j++;
    }

    result.push(...shuffleGroup(sorted.slice(i, j)));

    i = j;
  }

  return result;
}


export default async function FacultyPage() {
  const faculty = sortFaculty(await getFaculty());

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="hero-section relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:py-20">
        {/* Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />

        {/* Blue Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
        />

        {/* Amber Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        />

        {/* Hero Content */}
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Academic Directory
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Meet Our Faculty
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Explore our faculty members, their academic backgrounds,
            areas of expertise, research interests, publications, and projects.
          </p>

          {/* Decorative Accent */}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        {faculty.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
            Faculty profiles will be available soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((member) => {
              const stats = [
                {
                  label: "Publications",
                  count: member.publications?.length ?? 0,
                },
                {
                  label: "Projects",
                  count: member.researchProjects?.length ?? 0,
                },
                {
                  label: "Books",
                  count: member.books?.length ?? 0,
                },
              ].filter((item) => item.count > 0);

              return (
                <article
                  key={member._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  {/* Faculty Details */}
                  <div className="flex gap-4 p-5">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-24 w-24 shrink-0 rounded-xl border border-slate-100 object-cover"
                      />
                    ) : (
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-50 to-slate-100 text-2xl font-bold text-blue-950">
                        {member.name?.charAt(0)?.toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      {member.isHOD && (
                        <span className="mb-2 inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900">
                          Head of Department
                        </span>
                      )}

                      <h2 className="text-lg font-bold leading-snug text-slate-900">
                        {member.name}
                      </h2>

                      {member.designation && (
                        <p className="mt-1 text-sm font-medium text-blue-900">
                          {member.designation}
                        </p>
                      )}

                      {member.qualification && (
                        <p className="mt-2 text-xs leading-5 text-slate-500">
                          {member.qualification}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Expertise */}
                  {member.specialization && (
                    <div className="px-5 pb-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Expertise
                      </p>

                      <p className="mt-1 text-sm leading-6 text-slate-700">
                        {member.specialization}
                      </p>
                    </div>
                  )}

                  {/* Statistics: show only counts greater than zero */}
                  {stats.length > 0 && (
                    <div
                      className={`grid border-y border-slate-100 bg-slate-50/80 ${
                        stats.length === 1
                          ? "grid-cols-1"
                          : stats.length === 2
                            ? "grid-cols-2"
                            : "grid-cols-3"
                      }`}
                    >
                      {stats.map((stat) => (
                        <Count
                          key={stat.label}
                          label={stat.label}
                          count={stat.count}
                        />
                      ))}
                    </div>
                  )}

                  {/* Profile Link */}
                  <div className="p-5">
                    <Link
                      href={`/faculty/${member.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    >
                      View Full Profile
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

function Count({ label, count }) {
  return (
    <div className="px-2 py-4 text-center">
      <p className="text-xl font-black text-blue-950">{count}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}
````


---

## File: app\(site)\faculty\[slug]\page.js

````text
import { notFound } from "next/navigation";
import { getFacultyBySlug } from "@/lib/data/faculty";
import ShowMoreList from "@/components/ShowMoreList";
import Link from "next/link";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const faculty = await getFacultyBySlug(slug);

  if (!faculty) {
    return {
      title: "Faculty Profile Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = faculty.name;

  const description =
    faculty.bio?.trim().replace(/\s+/g, " ").slice(0, 155) ||
    `${faculty.name}, ${faculty.designation || "Faculty Member"} in the Department of Computer Science.`;

  const image = faculty.image?.trim() || "";

  return {
    title,
    description,

    keywords: [
      faculty.name,
      faculty.designation,
      faculty.qualification,
      faculty.specialization,
      "Faculty Profile",
      "Research Publications",
    ].filter(Boolean),

    alternates: {
      canonical: `/faculty/${slug}`,
    },

    openGraph: {
      title,
      description,
      type: "profile",
      url: `/faculty/${slug}`,
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: `${faculty.name} faculty profile`,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

function ExternalLink({ href, children }) {
  if (!href || !/^https?:\/\//i.test(href)) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-semibold text-blue-800 underline decoration-blue-200 underline-offset-4 transition hover:text-blue-950"
    >
      {children}
    </a>
  );
}

function Section({ title, count, children }) {
  return (
    <section className="mt-10 sm:mt-12">
      <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-4">
        <span className="h-7 w-1 rounded-full bg-amber-400" />

        <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h2>

        {typeof count === "number" && count > 0 && (
          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900">
            {count}
          </span>
        )}
      </div>

      {children}
    </section>
  );
}

export default async function FacultyProfilePage({ params }) {
  const { slug } = await params;
  const faculty = await getFacultyBySlug(slug);

  if (!faculty) notFound();

  const publications = faculty.publications ?? [];
  const projects = faculty.researchProjects ?? [];
  const books = faculty.books ?? [];
  const interests = faculty.researchInterests ?? [];

  const hasBiography = Boolean(faculty.bio?.trim());
  const hasInterests = interests.length > 0;
  const hasPublications = publications.length > 0;
  const hasProjects = projects.length > 0;
  const hasBooks = books.length > 0;

  const stats = [
    { label: "Publications", value: publications.length },
    { label: "Projects", value: projects.length },
    { label: "Books", value: books.length },
  ].filter((item) => item.value > 0);

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Header */}
      <header className="relative isolate overflow-hidden bg-blue-950 px-5 py-10 text-white sm:py-14">
        {/* Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />

        {/* Blue Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl"
        />

        {/* Amber Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl"
        />

        {/* Hero Content */}
        <div className="mx-auto max-w-6xl">
          
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Academic Faculty
          </p>

          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex flex-wrap items-center gap-2 text-sm text-blue-100"
          >
            <Link
              href="/faculty"
              className="transition hover:text-amber-400 hover:underline"
            >
              Faculty
            </Link>

            <span aria-hidden="true" className="text-blue-300/60">
              /
            </span>

            <span className="wrap-break-words text-white">
              {faculty.name}
            </span>
          </nav>

          {/* Decorative Accent */}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5">
        {/* Faculty Profile Card */}
        <section className="relative -mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_40px_-16px_rgba(15,23,42,0.18)] sm:-mt-8">
          {/* Top Accent */}
          <div className="h-1 w-full bg-linear-to-r from-amber-400 via-blue-500 to-blue-950" />

          <div className="p-5 sm:p-8 lg:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Faculty Image */}
              <div className="shrink-0">
                {faculty.image ? (
                  <img
                    src={faculty.image}
                    alt={faculty.name}
                    className="h-44 w-36 rounded-2xl border border-slate-200 object-cover shadow-sm sm:h-48 sm:w-40"
                  />
                ) : (
                  <div className="flex h-44 w-36 items-center justify-center rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50 to-slate-100 text-5xl font-black text-blue-950 sm:h-48 sm:w-40">
                    {faculty.name?.charAt(0)?.toUpperCase()}
                  </div>
                )}
              </div>

              {/* Faculty Details */}
              <div className="min-w-0 flex-1 pt-1">
                {faculty.isHOD && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Head of Department
                  </span>
                )}

                <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  {faculty.name}
                </h1>

                {faculty.designation && (
                  <p className="mt-2 text-lg font-semibold text-blue-900">
                    {faculty.designation}
                  </p>
                )}

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  {faculty.qualification && (
                    <p className="text-sm leading-6 text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        Qualification:
                      </strong>{" "}
                      {faculty.qualification}
                    </p>
                  )}

                  {faculty.specialization && (
                    <p className="text-sm leading-6 text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        Expertise:
                      </strong>{" "}
                      {faculty.specialization}
                    </p>
                  )}

                  {faculty.email && (
                    <p className="wrap-break-words text-sm leading-6 text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        Email:
                      </strong>{" "}
                      <a
                        href={`mailto:${faculty.email}`}
                        className="font-medium text-blue-800 underline-offset-4 transition hover:text-blue-950 hover:underline"
                      >
                        {faculty.email}
                      </a>
                    </p>
                  )}

                  {faculty.phone && (
                    <p className="text-sm leading-6 text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        Phone:
                      </strong>{" "}
                      {faculty.phone}
                    </p>
                  )}

                  {faculty.office && (
                    <p className="text-sm leading-6 text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        Office:
                      </strong>{" "}
                      {faculty.office}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Faculty Statistics */}
            {stats.length > 0 && (
              <div
                className={`mt-8 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 ${
                  stats.length === 2
                    ? "sm:grid-cols-2"
                    : stats.length === 3
                      ? "sm:grid-cols-3"
                      : ""
                }`}
              >
                {stats.map((stat) => (
                  <Stat
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Biography */}
{hasBiography && (
  <Section title="Biography">
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 text-sm leading-7 text-slate-700 shadow-sm sm:p-6">
      <RichTextDisplay
        content={faculty.bio}
        className="text-sm leading-7 sm:text-base sm:leading-8"
      />
    </div>
  </Section>
)}

        {/* Research Interests */}
        {hasInterests && (
          <Section title="Research Interests" count={interests.length}>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, index) => (
                <span
                  key={`${interest}-${index}`}
                  className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-900 transition hover:border-blue-200 hover:bg-blue-100"
                >
                  {interest}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Publications */}
        

        {hasPublications && (
  <Section title="Publications" count={publications.length}>
    <ShowMoreList
      items={publications}
      initialCount={5}
      step={5}
      label="publications"
    >
      {publications.map((publication, index) => (
        <article
          key={publication._id || index}
          className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md sm:p-6"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
            {publication.type || "Publication"}
            {publication.year ? ` · ${publication.year}` : ""}
          </p>

          {publication.title && (
            <h3 className="mt-2 text-base font-bold leading-7 text-slate-900">
              {publication.title}
            </h3>
          )}

          {publication.authors && (
            <p className="mt-2 text-sm leading-6 text-slate-600">
              <strong className="text-slate-800">Authors:</strong>{" "}
              {publication.authors}
            </p>
          )}

          {publication.journal && (
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {publication.journal}
            </p>
          )}

          {publication.doi && (
            <p className="mt-2 break-all text-sm text-slate-600">
              <strong className="text-slate-800">DOI:</strong>{" "}
              {publication.doi}
            </p>
          )}

          <div className="mt-3">
            <ExternalLink href={publication.url}>
              View Publication
            </ExternalLink>
          </div>
        </article>
      ))}
    </ShowMoreList>
  </Section>
)}



        {/* Research Projects */}
        
{hasProjects && (
  <Section
    title="Project / Research Development"
    count={projects.length}
  >
    <ShowMoreList
      items={projects}
      initialCount={4}
      step={4}
      label="projects"
    >
      {projects.map((project, index) => (
        <article
          key={project._id || index}
          className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="min-w-0 flex-1 text-base font-bold leading-7 text-slate-900">
              {project.title}
            </h3>

            {project.status && (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                {project.status}
              </span>
            )}
          </div>

          {project.description && (
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
              {project.description}
            </p>
          )}

          <div className="mt-3 space-y-1 text-sm text-slate-600">
            {project.role && (
              <p>
                <strong className="text-slate-800">Role:</strong>{" "}
                {project.role}
              </p>
            )}

            {project.fundingAgency && (
              <p>
                <strong className="text-slate-800">Funding:</strong>{" "}
                {project.fundingAgency}
              </p>
            )}

            {(project.startYear || project.endYear) && (
              <p>
                <strong className="text-slate-800">Period:</strong>{" "}
                {project.startYear || "—"} –{" "}
                {project.endYear || "Present"}
              </p>
            )}
          </div>

          <div className="mt-3">
            <ExternalLink href={project.url}>
              View Project
            </ExternalLink>
          </div>
        </article>
      ))}
    </ShowMoreList>
  </Section>
)}


        {/* Books and Book Chapters */}
        
{hasBooks && (
  <Section title="Books & Book Chapters" count={books.length}>
    <ShowMoreList
      items={books}
      initialCount={4}
      step={4}
      label="books"
      listClassName="grid gap-4 sm:grid-cols-2"
    >
      {books.map((book, index) => (
        <article
          key={book._id || index}
          className="h-full rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
            {book.type || "Book"}
            {book.year ? ` · ${book.year}` : ""}
          </p>

          {book.title && (
            <h3 className="mt-2 font-bold leading-6 text-slate-900">
              {book.title}
            </h3>
          )}

          {book.authors && (
            <p className="mt-2 text-sm text-slate-600">
              <strong className="text-slate-800">Authors:</strong>{" "}
              {book.authors}
            </p>
          )}

          {book.publisher && (
            <p className="mt-1 text-sm text-slate-600">
              <strong className="text-slate-800">Publisher:</strong>{" "}
              {book.publisher}
            </p>
          )}

          {book.isbn && (
            <p className="mt-1 break-all text-sm text-slate-600">
              <strong className="text-slate-800">ISBN:</strong>{" "}
              {book.isbn}
            </p>
          )}

          <div className="mt-3">
            <ExternalLink href={book.url}>
              View Book
            </ExternalLink>
          </div>
        </article>
      ))}
    </ShowMoreList>
  </Section>
)}

      </div>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="group rounded-xl border border-slate-200/80 bg-slate-50/80 p-5 text-center transition duration-300 hover:border-blue-200 hover:bg-blue-50/70">
      <p className="text-3xl font-black tracking-tight text-blue-950">
        {value}
      </p>

      <div className="mx-auto mt-2 h-0.5 w-8 rounded-full bg-amber-400 transition-all duration-300 group-hover:w-12" />

      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
        {label}
      </p>
    </div>
  );
}
````


---

## File: app\(site)\layout.js

````text
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./siteLayout.css"

import { getSiteSettings } from "@/lib/data/site-settings";

export async function generateMetadata() {
  const settings = await getSiteSettings();

  const departmentName =
    settings?.seo?.title?.trim() ||
    "Department of Computer Science";

  const universityName =
    settings?.universityName?.trim() ||
    "";

  const title = universityName
    ? `${departmentName} | ${universityName}`
    : departmentName;

  const description =
    settings?.seo?.description?.trim() ||
    `${departmentName} official website.`;

  const keywords =
    Array.isArray(settings?.seo?.keywords)
      ? settings.seo.keywords
      : [];

  const ogImage =
    settings?.seo?.ogImage?.trim() ||
    "";

  const siteUrl =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");

  return {
    metadataBase: siteUrl
      ? new URL(siteUrl)
      : undefined,

    title: {
      default: title,
      template: `%s | ${departmentName}`,
    },

    description,

    keywords,

    alternates: {
      canonical: "/",
    },

    icons: {
      icon: [
        {
          url:
            settings?.favicon ||
            "/default-icon.png",
          type: "image/png",
        },
      ],
    },

    openGraph: {
      title,
      description,
      siteName: departmentName,
      type: "website",
      url: "/",

      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: ogImage
        ? "summary_large_image"
        : "summary",

      title,
      description,

      ...(ogImage
        ? {
            images: [ogImage],
          }
        : {}),
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function SiteLayout({
  children,
}) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header settings={settings} />

      <main className="flex-1">
        {children}
      </main>

      <Footer settings={settings} />
    </>
  );
}
````


---

## File: app\(site)\page.js

````text
import { getDepartmentData } from "@/lib/data/homepage";

import HeroSection from "@/components/home/HeroSection";
import StatisticsSection from "@/components/home/StatisticsSection";
import IntroductionSection from "@/components/home/IntroductionSection";
import VisionMissionObjectivesSection from "@/components/home/VisionMissionObjectivesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import AchievementsSection from "@/components/home/AchievementsSection";
import NewsEventsNoticesSection from "@/components/home/NewsEventsNoticesSection";

export default async function HomePage() {
  const data = await getDepartmentData();

  if (!data || !data.homePage) {
    return (
      <div className="flex h-[70vh] items-center justify-center px-4 text-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Department Portal Initializing
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Homepage configuration payload is currently unavailable.
          </p>
        </div>
      </div>
    );
  }

  const {
    homePage,
    projects = [],
    achievements = [],
    news = [],
    events = [],
    notices = [],
  } = data;

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50">
      <HeroSection
        hero={homePage.hero}
      />

      <StatisticsSection
        statistics={homePage.statistics}
      />

      <IntroductionSection
        introduction={homePage.introduction}
        hodMessage={homePage.hodMessage}
      />

      <VisionMissionObjectivesSection
        vision={homePage.vision}
        mission={homePage.mission}
        objectives={homePage.objectives}
        scope={homePage.scope}
      />

      {homePage.showProjects &&
        projects.length > 0 && (
          <ProjectsSection
            projects={projects}
          />
        )}

      {homePage.showAchievements &&
        achievements.length > 0 && (
          <AchievementsSection
            achievements={achievements}
          />
        )}

      <NewsEventsNoticesSection
        news={
          homePage.showNews
            ? news
            : []
        }
        events={
          homePage.showEvents
            ? events
            : []
        }
        notices={
          homePage.showNotices
            ? notices
            : []
        }
      />
    </main>
  );
}
````


---

## File: app\(site)\programs\page.js

````text
import { getPrograms } from "@/lib/data/programs";
import ProgramCard from "@/components/programs/ProgramCard";

export const metadata = {
  title: "Academic Programs",
  description:
    "Explore undergraduate, graduate, postgraduate, diploma, and certificate programs. Discover program duration, eligibility requirements, and schemes of studies.",

  alternates: {
    canonical: "/programs",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Degree levels in the desired display order
const degreeOrder = [
  "Undergraduate",
  "Graduate",
  "Postgraduate",
  "Diploma",
  "Certificate",
  "Other",
];


export default async function ProgramsPage() {
  const programs = await getPrograms();

  const sortedPrograms = [...(programs || [])].sort((a, b) => {
    const levelA = degreeOrder.indexOf(a.degreeType);
    const levelB = degreeOrder.indexOf(b.degreeType);

    const rankA = levelA === -1 ? degreeOrder.length : levelA;
    const rankB = levelB === -1 ? degreeOrder.length : levelB;

    // 1. Sort by degree level
    if (rankA !== rankB) {
      return rankA - rankB;
    }

    // 2. Sort by the order field within the same degree level
    const orderA = Number.isFinite(Number(a.order))
      ? Number(a.order)
      : 0;

    const orderB = Number.isFinite(Number(b.order))
      ? Number(b.order)
      : 0;

    if (orderA !== orderB) {
      return orderA - orderB;
    }

    // 3. If order is equal, sort alphabetically by program name
    return (a.name || "").localeCompare(b.name || "");
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="hero-section relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:py-20">
        {/* Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />

        {/* Blue Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
        />

        {/* Amber Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        />

        {/* Hero Content */}
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Academic Directory
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Academic Programs
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Explore our academic programs, discover degree options, review
            program duration and eligibility requirements, and access schemes
            of studies to plan your academic journey.
          </p>

          {/* Decorative Accent */}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
          </div>
        </div>
      </section>

      {/* All Academic Programs */}
      <section className="px-5 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-9">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
              Find Your Future
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Explore Our Programs
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover our academic offerings and find the program that
              matches your interests and career goals.
            </p>

            {/* Program Count */}
            {sortedPrograms.length > 0 && (
              <p className="mt-4 text-sm text-slate-500">
                {sortedPrograms.length}{" "}
                {sortedPrograms.length === 1 ? "program" : "programs"} available
              </p>
            )}
          </div>

          {/* Programs Grid */}
          {sortedPrograms.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedPrograms.map((program) => (
                <ProgramCard
                  key={program._id?.toString() || program.slug}
                  program={JSON.parse(JSON.stringify(program))}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"
                  />
                </svg>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No programs available yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                Academic programs will appear here once they have been
                published.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
````


---

## File: app\(site)\programs\[slug]\page.js

````text
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProgramBySlug } from "@/lib/data/programs";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

function Icon({ name, className = "h-5 w-5" }) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "graduation":
      return (
        <svg {...common}>
          <path d="m2.5 8 9.5 5 9.5-5L12 3 2.5 8Z" />
          <path d="M6.5 10.1v5.1c3.7 2.5 7.3 2.5 11 0v-5.1M21.5 8v6" />
        </svg>
      );

    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );

    case "document":
      return (
        <svg {...common}>
          <path d="M6 3.75h8l4 4v12.5H6a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
          <path d="M14 3.75v4h4M8 12h8M8 15.5h8" />
        </svg>
      );

    case "book":
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
          <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h7M8 10h7" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "arrow-right":
      return (
        <svg {...common}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );

    case "arrow-left":
      return (
        <svg {...common}>
          <path d="M19 12H5m7 7-7-7 7-7" />
        </svg>
      );

    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
        </svg>
      );

    case "external":
      return (
        <svg {...common}>
          <path d="M14 4h6v6M20 4 10 14" />
          <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
        </svg>
      );

    default:
      return null;
  }
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      ) : null}

      <div className="mt-4 h-1 w-14 rounded-full bg-amber-400" />
    </div>
  );
}

function getFileName(document, index) {
  return document.fileName || `Scheme of Studies — Document ${index + 1}`;
}

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url || "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) {
    return {
      title: "Program Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    program.shortDescription ||
    `Explore ${program.name}, including program duration, eligibility, and scheme of studies.`;

  return {
    title: program.name,
    description,
    alternates: {
      canonical: `/programs/${program.slug}`,
    },
    openGraph: {
      title: program.name,
      description,
      type: "article",
      ...(program.image ? { images: [program.image] } : {}),
    },
  };
}

export default async function ProgramDetailPage({ params }) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const documents = Array.isArray(program.schemeOfStudies)
    ? program.schemeOfStudies
    : [];

  const duration = program.duration || "Not specified";
  const degreeType = program.degreeType || "Not specified";

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section — matches the Academic Programs page */}
<section className="hero-section relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:py-20">
  {/* Grid Texture */}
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

  {/* Blue Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
  />

  {/* Amber Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
  />

  {/* Hero Content */}
  <div className="mx-auto max-w-7xl">
    <Link
      href="/programs"
      className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-blue-100 transition hover:text-amber-400"
    >
      <Icon name="arrow-left" className="h-4 w-4" />
      All Programs
    </Link>

    {program.degreeType && (
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
        {program.degreeType}
      </p>
    )}

    <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
      {program.name}
    </h1>

    {/* Decorative Accent */}
    <div className="mt-6 flex items-center gap-3">
      <span className="h-1 w-12 rounded-full bg-amber-400" />
      <span className="h-px w-16 bg-white/20" />
    </div>
  </div>
</section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">
          {/* Main Column */}
          <div className="min-w-0 space-y-8 lg:col-span-2">
            {/* About */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <SectionHeading
                eyebrow="About the Program"
                title="Program Overview"
              />

{program.shortDescription ? (
  <RichTextDisplay
    content={program.shortDescription}
    className="text-base leading-8"
  />
) : (
  <p className="text-base leading-8 text-slate-500">
    Detailed information about this program will be added soon.
  </p>
)}
            </section>

            {/* Program Image */}
            {program.image ? (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={program.image}
                    alt={program.name}
                    className="max-h-120 w-full object-cover"
                  />
                </div>
              </section>
            ) : null}

            {/* Eligibility */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <SectionHeading
                eyebrow="Admission Requirements"
                title="Eligibility Criteria"
                description="Review the eligibility requirements for this program."
              />

              {program.eligibility ? (
                <div className="flex items-start gap-4 rounded-xl border border-blue-100 bg-blue-50/70 p-5">
                  <div className="md:flex hidden  h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm ring-1 ring-blue-100">
                    <Icon name="check" className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">
                      Eligibility Requirements
                    </p>

                    <div className="mt-2">
  <RichTextDisplay
    content={program.eligibility}
    className="text-sm leading-7"
  />
</div>
                  </div>
                </div>
              ) : (
                <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                  Eligibility details for this program have not been published
                  yet. Please contact the department for further information.
                </p>
              )}
            </section>

            {/* Scheme of Studies */}
            <section
              id="scheme-of-studies"
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <SectionHeading
                    eyebrow="Curriculum & Course Structure"
                    title="Scheme of Studies"
                    description="View the curriculum documents available for this program."
                  />
                </div>

                <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-900">
                  <Icon name="document" className="h-4 w-4" />
                  {documents.length}{" "}
                  {documents.length === 1 ? "Document" : "Documents"}
                </div>
              </div>

              {documents.length > 0 ? (
                <div className="space-y-3">
                  {documents.map((document, index) => {
                    const fileUrl = document.fileUrl;
                    const fileName = getFileName(document, index);

                    return (
                      <div
                        key={`${document.year || "document"}-${fileUrl || index}`}
                        className="group flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/40 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                      >
                        <div className="flex min-w-0 items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0b1739] text-amber-300 transition group-hover:bg-blue-950">
                            <Icon name="document" className="h-6 w-6" />
                          </div>

                          <div className="min-w-0">
                            <h3 className="wrap-break-words text-sm font-semibold leading-6 text-slate-900">
                              {fileName}
                            </h3>

                            {document.year ? (
                              <p className="mt-1 text-sm text-slate-500">
                                Academic Year: {document.year}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {fileUrl ? (
                          <a
                            href={fileUrl}
                            target={isExternalUrl(fileUrl) ? "_blank" : undefined}
                            rel={
                              isExternalUrl(fileUrl)
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0b1739] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          >
                            View Document
                            <Icon name="external" className="h-4 w-4" />
                          </a>
                        ) : (
                          <span className="text-sm text-slate-400">
                            Document link unavailable
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm ring-1 ring-slate-200">
                    <Icon name="book" className="h-6 w-6" />
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    No Documents Available
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    Scheme of studies documents for this program have not been
                    uploaded yet. Please check again later.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-6 lg:sticky lg:top-6">
            {/* Program Overview Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Header */}
              <div className="relative overflow-hidden bg-[#0b1739] px-6 py-6">
                <div
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-amber-400/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-amber-300">
                    <Icon name="graduation" className="h-6 w-6" />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                    Program at a glance
                  </p>

                  <h2 className="mt-2 text-xl font-bold tracking-tight text-white">
                    Program Overview
                  </h2>

                  <div className="mt-4 h-1 w-14 rounded-full bg-amber-400" />
                </div>
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6">
                <div className="space-y-5">
                  {/* Degree Type */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800 ring-1 ring-blue-100">
                      <Icon name="graduation" />
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Degree Type
                      </p>

                      <p className="mt-1 wrap-break-words text-sm font-semibold leading-6 text-slate-900">
                        {degreeType}
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Duration */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-100">
                      <Icon name="clock" />
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Duration
                      </p>

                      <p className="mt-1 wrap-break-words text-sm font-semibold leading-6 text-slate-900">
                        {duration}
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  {/* Scheme of Studies */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800 ring-1 ring-blue-100">
                      <Icon name="document" />
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        Scheme of Studies
                      </p>

                      <p className="mt-1 text-sm font-semibold leading-6 text-slate-900">
                        {documents.length}{" "}
                        {documents.length === 1 ? "document" : "documents"}{" "}
                        available
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-7 space-y-3">
                  <a
                    href="#scheme-of-studies"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b1739] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-blue-950 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    View Scheme of Studies
                    <Icon
                      name="arrow-right"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>

                  <Link
                    href="/programs"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    <Icon name="arrow-left" className="h-4 w-4" />
                    Explore All Programs
                  </Link>
                </div>
              </div>
            </div>

            {/* Helpful Information Card */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-800 shadow-sm ring-1 ring-blue-100">
                  <Icon name="book" className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Exploring Other Programs?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Browse the complete list of academic programs to compare
                    degree options and find the right program for you.
                  </p>

                  <Link
                    href="/programs"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 transition hover:text-blue-700"
                  >
                    Browse Programs
                    <Icon
                      name="arrow-right"
                      className="h-4 w-4"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
````


---

## File: app\(site)\projects\page.js

````text

import StudentProjectsDirectory from "@/components/student-projects/StudentProjectsDirectory";
import {
  GraduationCap,
  Code2,
  FolderOpen,
} from "lucide-react";

export const metadata = {
  title: "Student Projects",
  description:
    "Explore student projects, innovative ideas, technologies, and final-year projects developed by our students.",
  alternates: {
    canonical: "/projects",
  },
};

export default function StudentProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:py-20">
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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Innovation & Research
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Student Projects
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Discover innovative ideas, practical solutions, and creative
            work developed by our students. Explore their projects,
            technologies, and academic achievements.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-blue-100">
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
              <FolderOpen size={18} className="text-amber-400" />
              Browse Projects
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
              <GraduationCap size={18} className="text-amber-400" />
              Student Innovation
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
              <Code2 size={18} className="text-amber-400" />
              Practical Learning
            </div>
          </div>
        </div>
      </section>

      <StudentProjectsDirectory />
    </main>
  );
}

````


---

## File: app\(site)\projects\[slug]\page.js

````text

import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentProjectBySlug } from "@/lib/data/student-projects";
import {
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  CalendarDays,
  UserRound,
  Code2,
  GitBranch,
} from "lucide-react";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getStudentProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description:
      project.shortDescription ||
      project.description?.slice(0, 160) ||
      "Explore this student project.",
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description:
        project.shortDescription || project.description,
      images: project.image ? [project.image] : [],
    },
  };
}

export default async function StudentProjectDetailsPage({ params }) {
  const { slug } = await params;
  const project = await getStudentProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const students = Array.isArray(project.students)
    ? project.students
    : [];

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 95%)",
          }}
        />

        {/* Blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
        />

        {/* Amber glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="mx-auto max-w-7xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-100 transition hover:text-amber-400"
          >
            <ArrowLeft size={16} />
            All Student Projects
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {project.status === "completed"
                ? "Completed"
                : "Ongoing"}
            </span>

            {project.isFeatured && (
              <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                Featured Project
              </span>
            )}
          </div>

          <h1 className="mt-5 max-w-5xl text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="mt-6 max-w-4xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8 lg:text-lg">
              {project.shortDescription}
            </p>
          )}

          {/* Project summary */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm text-blue-100">
            {project.year && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays
                  size={17}
                  className="text-amber-400"
                />
                {project.year}
              </span>
            )}

            {project.category && (
              <span className="inline-flex items-center gap-2">
                <Code2 size={17} className="text-amber-400" />
                {project.category}
              </span>
            )}

            {students.length > 0 && (
              <span className="inline-flex items-center gap-2">
                <GraduationCap
                  size={18}
                  className="text-amber-400"
                />
                {students.length}{" "}
                {students.length === 1 ? "Student" : "Students"}
              </span>
            )}
          </div>

          {/* Decorative accent */}
          <div className="mt-8 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-20 bg-white/20" />
          </div>
        </div>
      </section>

      {/* Project content */}
      <section className="mx-auto grid max-w-screen-2xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10 lg:px-12 lg:py-14 xl:gap-12">
        {/* Main column */}
        <div className="min-w-0 space-y-8">
          {/* Project image */}
          {project.image ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src={project.image}
                alt={project.title}
                className="max-h-162.5 min-h-75 w-full object-cover sm:min-h-100"
              />
            </div>
          ): (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src={`https://placehold.co/800x500/172554/FFFFFF?text=${encodeURIComponent(project.title)}`}
                alt={project.title}
                className="max-h-162.5 min-h-75 w-full object-cover sm:min-h-100"
              />
            </div>
          )}

          {/* Description */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              About the Project
            </h2>

            <div className="mt-3 h-1 w-12 rounded-full bg-amber-400" />

            {project.description ? (
  <div className="mt-6">
    <RichTextDisplay
      content={project.description}
      className="text-sm leading-7 sm:text-base sm:leading-8"
    />
  </div>
) : (
  <p className="mt-5 text-sm text-slate-500">
    No detailed description is available for this
    project yet.
  </p>
)}
          </article>

          {/* Technologies */}
          {technologies.length > 0 && (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Technologies Used
              </h2>

              <div className="mt-3 h-1 w-12 rounded-full bg-amber-400" />

              <div className="mt-6 flex flex-wrap gap-3">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-950"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          )}

          {/* Project team */}
          {students.length > 0 && (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Project Team
              </h2>

              <div className="mt-3 h-1 w-12 rounded-full bg-amber-400" />

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {students.map((student, index) => (
                  <div
                    key={`${student.registrationNumber || student.name}-${index}`}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-100 hover:bg-blue-50/50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-950">
                      <UserRound size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900">
                        {student.name || "Student"}
                      </p>

                      {student.registrationNumber && (
                        <p className="mt-1 wrap-break-words text-xs leading-5 text-slate-500">
                          Registration No:{" "}
                          {student.registrationNumber}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-lg font-bold text-slate-900">
              Project Information
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-amber-400" />

            <dl className="mt-6 space-y-5 text-sm">
              {project.category && (
                <div>
                  <dt className="text-slate-500">Category</dt>
                  <dd className="mt-1.5 font-semibold text-slate-900">
                    {project.category}
                  </dd>
                </div>
              )}

              {project.year && (
                <div>
                  <dt className="text-slate-500">Project Year</dt>
                  <dd className="mt-1.5 font-semibold text-slate-900">
                    {project.year}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-slate-500">Status</dt>
                <dd className="mt-1.5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      project.status === "completed"
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-blue-50 text-blue-900"
                    }`}
                  >
                    {project.status === "completed"
                      ? "Completed"
                      : "Ongoing"}
                  </span>
                </dd>
              </div>

              {project.supervisor && (
                <div>
                  <dt className="text-slate-500">Project Supervisor</dt>
                  <dd className="mt-1.5 font-semibold text-slate-900">
                    {project.supervisor}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-slate-500">Team Size</dt>
                <dd className="mt-1.5 font-semibold text-slate-900">
                  {students.length}{" "}
                  {students.length === 1 ? "Member" : "Members"}
                </dd>
              </div>
            </dl>

            {(project.projectUrl || project.githubUrl) && (
              <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {project.projectUrl && (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  >
                    Live Project
                    <ArrowUpRight size={17} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <GitBranch size={17} />
                    View Source Code
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Back link */}
          <Link
            href="/projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-950"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>
        </aside>
      </section>
    </main>
  );
}

````


---

## File: app\(site)\research\areas\page.js

````text
import ResearchAreasClient from "@/components/research/ResearchAreasClient";
import { getResearchAreas } from "@/lib/data/researchAreas";
import { buildCollectionJsonLd, serializeJsonLd } from "@/lib/researchSeo";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");
const path = "/research/areas";
const canonicalUrl = siteUrl ? `${siteUrl}${path}` : undefined;

const pageName = "Research Areas";
const pageTitle = "Research Areas | Department Research";
const pageDescription =
  "Explore the specialist research areas and academic themes guiding our department's research and inquiry.";

export const metadata = {
  title: pageName,
  description: pageDescription,
  alternates: { canonical: canonicalUrl || path },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    siteName: "Department Research",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: { index: true, follow: true },
};

export default async function ResearchAreasPage() {
  let areas = [];
  let loadError = false;

  try {
    areas = (await getResearchAreas()) || [];
  } catch (error) {
    loadError = true;
    console.error("Failed to load research areas:", error);
  }

  const structuredData = buildCollectionJsonLd({
    siteUrl,
    path,
    name: pageName,
    description: pageDescription,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <ResearchAreasClient initialAreas={areas} initialError={loadError} />
    </>
  );
}
````


---

## File: app\(site)\research\areas\[slug]\page.js

````text
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  FolderOpen,
} from "lucide-react";

import {
  getResearchAreaBySlug,
  getProjectsForResearchArea,
} from "@/lib/data/researchDetails";
import BackButton from "@/components/BackButton";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

function getCanonicalUrl(slug) {
  const path = `/research/areas/${encodeURIComponent(slug)}`;
  return siteUrl ? `${siteUrl}${path}` : path;
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function getBackUrl() {
  if (window.history.back().includes(siteUrl)) {
    return window.history.back();
  } else {
    return "/reserach/areas";
  }
}

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status) {
  const styles = {
    planned: "bg-amber-50 text-amber-800 ring-amber-200",
    ongoing: "bg-blue-50 text-blue-800 ring-blue-200",
    completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };

  return (
    styles[String(status || "").toLowerCase()] ||
    "bg-slate-100 text-slate-700 ring-slate-200"
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = await getResearchAreaBySlug(slug);

  if (!area) {
    return {
      title: "Research Area Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${area.name} (Research)`;
  const description =
    area.shortDescription ||
    area.description ||
    `Explore research, expertise, and projects in ${area.name}.`;

  const canonical = getCanonicalUrl(area.slug);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      ...(area.image ? { images: [{ url: area.image }] } : {}),
    },
    twitter: {
      card: area.image ? "summary_large_image" : "summary",
      title,
      description,
      ...(area.image ? { images: [area.image] } : {}),
    },
  };
}

export default async function ResearchAreaDetailPage({ params }) {
  const { slug } = await params;
  const area = await getResearchAreaBySlug(slug);

  if (!area) notFound();

  const projects = await getProjectsForResearchArea(area.name);
  const canonical = getCanonicalUrl(area.slug);

  const description = area.shortDescription || area.description || "";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: area.name,
    description,
    url: canonical,
    ...(area.image ? { image: area.image } : {}),
    isPartOf: {
      "@type": "CollectionPage",
      name: "Research",
      url: siteUrl ? `${siteUrl}/research` : "/research",
    },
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
          name: "Research",
          item: siteUrl ? `${siteUrl}/research` : "/research",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: area.name,
          item: canonical,
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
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
            fallbackUrl="/research/areas"
            label="Research & Innovation"
          />
          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Research area
            </span>
          </div>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {area.name}
              </h1>

              {area.shortDescription || area.description ? (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8">
                  {area.shortDescription || area.description}
                </p>
              ) : null}

              {projects.length > 0 ? (
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#area-projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 transition hover:bg-amber-300"
                  >
                    Explore projects
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-blue-100">
                    <FolderOpen className="h-4 w-4 text-amber-400" />
                    {projects.length}{" "}
                    {projects.length === 1 ? "project" : "projects"}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              {area.image ? (
                <img
                  src={area.image}
                  alt={area.name}
                  className="aspect-16/10 w-full object-cover"
                  fetchPriority="high"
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

      {/* Description */}
      {area.description ? (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-blue-950">
                  About this research area
                </h2>
              </div>

              <div className="mt-6 text-base leading-8 text-slate-600">
  <RichTextDisplay
    content={area.description}
    className="text-base leading-8"
  />
</div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Projects: do not render this section when there are no projects */}
      {projects.length > 0 ? (
        <section id="area-projects" className="scroll-mt-8 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                Research portfolio
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
                Projects in {area.name}
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                Explore the projects associated with this research area.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => {
                const start = formatDate(project.startDate);
                const end = formatDate(project.endDate);

                return (
                  <article
                    key={project._id}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <Link
                      href={`/research/projects/${project.slug}`}
                      className="block"
                      aria-label={`View ${project.title}`}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="aspect-[16/9 w-full bg-slate-100 object-cover transition group-hover:brightness-95"
                        />
                      ) : (
                        <div className="flex aspect-video items-center justify-center bg-linear-to-br from-blue-950 to-blue-800">
                          <FolderOpen className="h-12 w-12 text-white/70" />
                        </div>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <span
                        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ring-1 ring-inset ${getStatusClass(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>

                      <h3 className="mt-4 text-xl font-bold text-blue-950 transition group-hover:text-blue-800">
                        <Link href={`/research/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>

                      {project.shortDescription || project.description ? (
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                          {project.shortDescription || project.description}
                        </p>
                      ) : null}

                      {project.principalInvestigator ? (
                        <p className="mt-4 text-sm text-slate-600">
                          <span className="font-semibold text-slate-800">
                            Principal Investigator:
                          </span>{" "}
                          {project.principalInvestigator}
                        </p>
                      ) : null}

                      {start || end ? (
                        <p className="mt-2 text-sm text-slate-500">
                          {start || "Start date unavailable"}
                          {end ? ` – ${end}` : ""}
                        </p>
                      ) : null}

                      <Link
                        href={`/research/projects/${project.slug}`}
                        className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-blue-800 hover:text-blue-950"
                      >
                        View project
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse all research
        </Link>
      </div>
    </main>
  );
}

````


---

## File: app\(site)\research\laboratories\page.js

````text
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
````


---

## File: app\(site)\research\laboratories\[slug]\page.js

````text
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
````


---

## File: app\(site)\research\projects\page.js

````text
import ResearchProjectsClient from "@/components/research/ResearchProjectsClient";
import { getResearchProjects } from "@/lib/data/researchProjects";
import { buildCollectionJsonLd, serializeJsonLd } from "@/lib/researchSeo";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");
const path = "/research/projects";
const canonicalUrl = siteUrl ? `${siteUrl}${path}` : undefined;

const pageName = "Research Projects";
const pageTitle = "Research Projects | Department Research";
const pageDescription =
  "Browse ongoing, planned, and completed research projects led by our researchers and collaborators.";

export const metadata = {
  title: pageName,
  description: pageDescription,
  alternates: { canonical: canonicalUrl || path },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    siteName: "Department Research",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: { index: true, follow: true },
};

export default async function ResearchProjectsPage() {
  let initialResult = {
    projects: [],
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 0,
    areas: [],
  };
  let loadError = false;

  try {
    initialResult =
      (await getResearchProjects({
        page: 1,
        limit: 9,
        status: "all",
        sort: "newest",
      })) || initialResult;
  } catch (error) {
    loadError = true;
    console.error("Failed to load research projects:", error);
  }

  const structuredData = buildCollectionJsonLd({
    siteUrl,
    path,
    name: pageName,
    description: pageDescription,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <ResearchProjectsClient
        initialResult={initialResult}
        initialError={loadError}
      />
    </>
  );
}
````


---

## File: app\(site)\research\projects\[slug]\page.js

````text
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  Handshake,
  Users,
} from "lucide-react";

import {
  getResearchProjectBySlug,
  getActiveResearchAreaByName,
} from "@/lib/data/researchDetails";

import BackButton from "@/components/BackButton";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

function getCanonicalUrl(slug) {
  const path = `/research/projects/${encodeURIComponent(slug)}`;
  return siteUrl ? `${siteUrl}${path}` : path;
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getStatusClass(status) {
  const styles = {
    planned: "bg-amber-50 text-amber-800 ring-amber-200",
    ongoing: "bg-blue-50 text-blue-800 ring-blue-200",
    completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };

  return (
    styles[String(status || "").toLowerCase()] ||
    "bg-slate-100 text-slate-700 ring-slate-200"
  );
}

function DetailItem({ icon: Icon, label, children }) {
  if (
    children === null ||
    children === undefined ||
    children === ""
  ) {
    return null;
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <div className="mt-1 wrap-break-words text-sm font-medium leading-6 text-slate-800">
          {children}
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getResearchProjectBySlug(slug);

  if (!project) {
    return {
      title: "Research Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${project.title} | Research`;
  const description =
    project.shortDescription ||
    project.description ||
    `Explore the research project ${project.title}, including its team, objectives, and outcomes.`;

  const canonical = getCanonicalUrl(project.slug);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      ...(project.image ? { images: [{ url: project.image }] } : {}),
    },
    twitter: {
      card: project.image ? "summary_large_image" : "summary",
      title,
      description,
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

export default async function ResearchProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = await getResearchProjectBySlug(slug);

  if (!project) notFound();

  const area = await getActiveResearchAreaByName(project.researchArea);
  const canonical = getCanonicalUrl(project.slug);

  const startDate = formatDate(project.startDate);
  const endDate = formatDate(project.endDate);

  const description =
    project.shortDescription || project.description || "";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ResearchProject",
    name: project.title,
    description,
    url: canonical,
    ...(project.image ? { image: project.image } : {}),
    ...(project.principalInvestigator
      ? {
          creator: {
            "@type": "Person",
            name: project.principalInvestigator,
          },
        }
      : {}),
    ...(project.fundingOrganization
      ? {
          funder: {
            "@type": "Organization",
            name: project.fundingOrganization,
          },
        }
      : {}),
    ...(startDate
      ? { startDate: new Date(project.startDate).toISOString() }
      : {}),
    ...(endDate
      ? { endDate: new Date(project.endDate).toISOString() }
      : {}),
    ...(area
      ? {
          about: {
            "@type": "Thing",
            name: area.name,
            url: siteUrl
              ? `${siteUrl}/research/areas/${encodeURIComponent(area.slug)}`
              : `/research/areas/${encodeURIComponent(area.slug)}`,
          },
        }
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
          name: "Research",
          item: siteUrl ? `${siteUrl}/research` : "/research",
        },
        ...(area
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: area.name,
                item: siteUrl
                  ? `${siteUrl}/research/areas/${encodeURIComponent(area.slug)}`
                  : `/research/areas/${encodeURIComponent(area.slug)}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: area ? 4 : 3,
          name: project.title,
          item: canonical,
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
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
  fallbackUrl="/research/projects"
  label="Research & Innovation"
/>

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Project details
            </span>
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold capitalize ring-1 ring-inset ${getStatusClass(
                    project.status
                  )}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {project.status}
                </span>

                {project.isFeatured ? (
                  <span className="rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-blue-950">
                    Featured project
                  </span>
                ) : null}
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {project.title}
              </h1>

              {project.shortDescription || project.description ? (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8">
                  {project.shortDescription || project.description}
                </p>
              ) : null}

              {area ? (
                <Link
                  href={`/research/areas/${area.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition hover:text-amber-300"
                >
                  <FolderOpen className="h-4 w-4" />
                  {area.name}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-3">
                {project.documentUrl ? (
                  <a
                    href={project.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 transition hover:bg-amber-300"
                  >
                    <FileText className="h-4 w-4" />
                    View project document
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}

                {project.projectUrl ? (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    External project link
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  fetchPriority="high"
                  className="aspect-16/10 w-full object-cover"
                />
              ) : (
                <div className="flex aspect-16/10 items-center justify-center bg-linear-to-br from-blue-900 to-blue-800">
                  <FolderOpen className="h-20 w-20 text-white/60" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project information */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            {project.description ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <h2 className="text-2xl font-bold text-blue-950">
                  About this project
                </h2>

                <div className="mt-6 text-base leading-8 text-slate-600">
  <RichTextDisplay
    content={project.description}
    className="text-base leading-8"
  />
</div>
              </article>
            ) : project.shortDescription ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <h2 className="text-2xl font-bold text-blue-950">
                  About this project
                </h2>
                <p className="mt-5 whitespace-pre-line leading-8 text-slate-600">
                  {project.shortDescription}
                </p>
              </article>
            ) : null}

            {project.teamMembers?.length > 0 ? (
              <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-blue-950">
                      Research team
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      People contributing to this project
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.teamMembers.map((member, index) => (
                    <li
                      key={`${member}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">
                        {String(member).trim().charAt(0).toUpperCase() || "R"}
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {member}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold text-blue-950">
              Project information
            </h2>

            <div className="mt-6 space-y-6">
              <DetailItem
                icon={GraduationCap}
                label="Principal investigator"
              >
                {project.principalInvestigator}
              </DetailItem>

              <DetailItem icon={Handshake} label="Funding organization">
                {project.fundingOrganization}
              </DetailItem>

              <DetailItem icon={FolderOpen} label="Research area">
                {area ? (
                  <Link
                    href={`/research/areas/${area.slug}`}
                    className="text-blue-800 hover:underline"
                  >
                    {area.name}
                  </Link>
                ) : (
                  project.researchArea
                )}
              </DetailItem>

              <DetailItem icon={CalendarDays} label="Start date">
                {startDate}
              </DetailItem>

              <DetailItem icon={Clock3} label="End date">
                {endDate}
              </DetailItem>

              <DetailItem icon={Users} label="Team members">
                {project.teamMembers?.length
                  ? project.teamMembers.length
                  : null}
              </DetailItem>
            </div>

            {project.documentUrl || project.projectUrl ? (
              <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {project.documentUrl ? (
                  <a
                    href={project.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
                  >
                    <FileText className="h-4 w-4" />
                    Open project document
                  </a>
                ) : null}

                {project.projectUrl ? (
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
                  >
                    Visit project website
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Link
          href={area ? `/research/areas/${area.slug}` : "/research"}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          <ArrowLeft className="h-4 w-4" />
          {area ? `Back to ${area.name}` : "Browse all research"}
        </Link>
      </div>
    </main>
  );
}
````


---

## File: app\(site)\research\publications\page.js

````text

import PublicationsClient from "./PublicationsClient";

export const metadata = {
  title: "Publications ",
  description:
    "Explore the department's research publications, journal articles, conference papers, and other academic work.",
};

export default function PublicationsPage() {
  return <PublicationsClient />;
}

````


---

## File: app\(site)\research\publications\PublicationsClient.js

````text
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import {
  CollaborationCTA,
  EmptyState,
  ErrorState,
  PageHero,
  ProjectSkeleton,
  readResponse,
} from "@/components/research/ResearchUI";

const PAGE_SIZE = 9;

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";

const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

const INITIAL_DATA = {
  publications: [],
  total: 0,
  page: 1,
  limit: PAGE_SIZE,
  totalPages: 0,
  totalPublished: 0,
  areas: [],
  years: [],
  types: [],
};

export default function PublicationsClient({
  initialResult,
  initialError = false,
}) {
  const normalizedInitialResult =
    initialResult?.data || initialResult || {};

  const hasValidInitialData = Array.isArray(
    normalizedInitialResult.publications,
  );

  const [data, setData] = useState({
    ...INITIAL_DATA,
    ...normalizedInitialResult,
    publications: hasValidInitialData
      ? normalizedInitialResult.publications
      : [],
    areas: Array.isArray(normalizedInitialResult.areas)
      ? normalizedInitialResult.areas
      : [],
    years: Array.isArray(normalizedInitialResult.years)
      ? normalizedInitialResult.years
      : [],
    types: Array.isArray(normalizedInitialResult.types)
      ? normalizedInitialResult.types
      : [],
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [area, setArea] = useState("all");
  const [year, setYear] = useState("all");
  const [featured, setFeatured] = useState(false);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(
    initialError || !hasValidInitialData,
  );

  const [error, setError] = useState(
    initialError
      ? "Publications could not be loaded from the server."
      : "",
  );

  const [refreshCount, setRefreshCount] = useState(0);
  const skipInitialFetch = useRef(true);

  const areas = data.areas || [];
  const years = data.years || [];
  const types = data.types || [];
  const publications = data.publications || [];

  useEffect(() => {
    // Use valid server-provided data on the initial render.
    // If initial data is unavailable, fetch it from the API.
    if (skipInitialFetch.current) {
      skipInitialFetch.current = false;

      if (!initialError && hasValidInitialData) {
        return;
      }
    }

    let cancelled = false;

    async function loadPublications() {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_SIZE),
        search,
        type,
        area,
        year,
        featured: featured ? "true" : "false",
      });

      try {
        const response = await fetch(
          `/api/research/publications?${params.toString()}`,
          {
            cache: "no-store",
            headers: { Accept: "application/json" },
          },
        );

        const result = await readResponse(response);

        if (cancelled) return;

        const nextData = result.data || result;

        setData({
          ...INITIAL_DATA,
          ...nextData,
          publications: Array.isArray(nextData.publications)
            ? nextData.publications
            : [],
          areas: Array.isArray(nextData.areas)
            ? nextData.areas
            : [],
          years: Array.isArray(nextData.years)
            ? nextData.years
            : [],
          types: Array.isArray(nextData.types)
            ? nextData.types
            : [],
        });
      } catch (err) {
        if (cancelled) return;

        console.error("Failed to load public publications:", err);
        setError(err.message || "Unable to load publications.");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPublications();

    return () => {
      cancelled = true;
    };
  }, [
    page,
    search,
    type,
    area,
    year,
    featured,
    refreshCount,
    initialError,
    hasValidInitialData,
  ]);

  function applySearch() {
    const nextSearch = searchInput.trim();

    if (nextSearch === search && page === 1) {
      setRefreshCount((count) => count + 1);
      return;
    }

    setPage(1);
    setSearch(nextSearch);
  }

  function clearFilters() {
    setSearchInput("");
    setSearch("");
    setType("all");
    setArea("all");
    setYear("all");
    setFeatured(false);
    setPage(1);
    setRefreshCount((count) => count + 1);
  }

  function updateFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  const hasActiveFilters =
    Boolean(search) ||
    type !== "all" ||
    area !== "all" ||
    year !== "all" ||
    featured;

  const hasAnyPublished = Number(data.totalPublished) > 0;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <PageHero
        crumb="Publications"
        eyebrow="Research portfolio"
        title="Research"
        highlight="publications"
        description="Explore journal articles, conference papers, books, and other academic work published by our department's researchers."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {error ? (
            <ErrorState
              message={error}
              onRetry={() => setRefreshCount((count) => count + 1)}
            />
          ) : (
            <>
              {/* Filters */}
              <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(150px,1fr))]">
                  <div>
                    <label
                      htmlFor="publication-search"
                      className={labelClass}
                    >
                      Search publications
                    </label>

                    <div className="flex gap-2">
                      <div className="relative min-w-0 flex-1">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <input
                          id="publication-search"
                          type="search"
                          value={searchInput}
                          onChange={(event) =>
                            setSearchInput(event.target.value)
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              applySearch();
                            }
                          }}
                          placeholder="Title, author, DOI..."
                          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={applySearch}
                        disabled={loading}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Search className="h-4 w-4" />
                        Search
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="publication-type"
                      className={labelClass}
                    >
                      Publication type
                    </label>

                    <select
                      id="publication-type"
                      value={type}
                      onChange={(event) =>
                        updateFilter(setType, event.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="all">All publication types</option>
                      {types.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="publication-area"
                      className={labelClass}
                    >
                      Research area
                    </label>

                    <select
                      id="publication-area"
                      value={area}
                      onChange={(event) =>
                        updateFilter(setArea, event.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="all">All research areas</option>
                      {areas.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="publication-year"
                      className={labelClass}
                    >
                      Publication year
                    </label>

                    <select
                      id="publication-year"
                      value={year}
                      onChange={(event) =>
                        updateFilter(setYear, event.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="all">All years</option>
                      {years.map((item) => (
                        <option key={item} value={String(item)}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <label className="flex items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(event) =>
                        updateFilter(setFeatured, event.target.checked)
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-blue-950"
                    />
                    Featured publications only
                  </label>

                  {hasActiveFilters || searchInput ? (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                    >
                      <X className="h-4 w-4" />
                      Clear filters
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Results summary */}
              <p className="mb-6 text-sm text-slate-600" aria-live="polite">
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-800 border-t-transparent" />
                    Loading publications...
                  </span>
                ) : hasAnyPublished ? (
                  <>
                    Showing{" "}
                    <span className="font-bold text-blue-950">
                      {publications.length
                        ? (page - 1) * PAGE_SIZE + 1
                        : 0}
                      {publications.length
                        ? `–${Math.min(
                            (page - 1) * PAGE_SIZE + publications.length,
                            data.total,
                          )}`
                        : ""}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-blue-950">
                      {data.total}
                    </span>{" "}
                    {data.total === 1 ? "publication" : "publications"}
                  </>
                ) : (
                  "Publications"
                )}
              </p>

              {/* Results */}
              <div className="relative">
                {loading && publications.length > 0 ? (
                  <div className="absolute inset-0 z-10 rounded-2xl bg-slate-50/50 backdrop-blur-[1px]" />
                ) : null}

                {loading ? (
                  <div
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    aria-label="Loading publications"
                    aria-busy="true"
                  >
                    {Array.from({ length: 6 }, (_, index) => (
                      <ProjectSkeleton key={index} />
                    ))}
                  </div>
                ) : publications.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {publications.map((publication) => (
                      <article
                        key={publication._id || publication.slug}
                        className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <div className="mb-4 flex flex-wrap gap-2">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
                            {publication.publicationType || "Publication"}
                          </span>

                          {publication.isFeatured && (
                            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                              Featured
                            </span>
                          )}
                        </div>

                        <h2 className="text-lg font-bold leading-snug text-slate-900">
                          <Link
                            href={`/research/publications/${publication.slug}`}
                            className="transition hover:text-blue-800"
                          >
                            {publication.title}
                          </Link>
                        </h2>

                        {publication.authors?.length > 0 && (
                          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                            {publication.authors.join(", ")}
                          </p>
                        )}

                        <div className="mt-4 space-y-2 text-sm text-slate-500">
                          {publication.journalOrConference && (
                            <p>{publication.journalOrConference}</p>
                          )}

                          {publication.publisher && (
                            <p>Publisher: {publication.publisher}</p>
                          )}

                          {publication.publicationDate && (
                            <p>
                              {new Date(
                                publication.publicationDate,
                              ).toLocaleDateString("en", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                                timeZone: "UTC",
                              })}
                            </p>
                          )}

                          {publication.researchArea && (
                            <p>
                              Research area: {publication.researchArea}
                            </p>
                          )}
                        </div>

                        {publication.abstract && (
                          <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                            {publication.abstract}
                          </p>
                        )}

                        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                          <Link
                            href={`/research/publications/${publication.slug}`}
                            className="text-sm font-bold text-blue-800 hover:text-blue-950"
                          >
                            Read details →
                          </Link>

                          {publication.pdfUrl && (
                            <a
                              href={publication.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold text-slate-600 hover:text-slate-900"
                            >
                              View document
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title={
                      !hasAnyPublished
                        ? "No publications to show yet"
                        : "No matching publications"
                    }
                    description={
                      !hasAnyPublished
                        ? "The department hasn’t added any publications yet. Publications will appear here once the department publishes them."
                        : "No publications match your search or selected filters. Try changing your search terms or clearing the filters."
                    }
                    onClear={
                      hasActiveFilters || searchInput
                        ? clearFilters
                        : undefined
                    }
                  />
                )}
              </div>

              {/* Pagination */}
              {data.totalPages > 1 && !error ? (
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
                  <p className="text-sm text-slate-500">
                    Page{" "}
                    <span className="font-semibold text-slate-800">
                      {page}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-800">
                      {data.totalPages}
                    </span>
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={page <= 1 || loading}
                      onClick={() =>
                        setPage((current) => Math.max(1, current - 1))
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>

                    <button
                      type="button"
                      disabled={page >= data.totalPages || loading}
                      onClick={() =>
                        setPage((current) =>
                          Math.min(data.totalPages, current + 1),
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      <CollaborationCTA />
    </main>
  );
}

````


---

## File: app\(site)\research\publications\[slug]\not-found.js

````text
"use client"
import Link from "next/link";
import {
  GraduationCap,
  Home,
  ArrowLeft,
  SearchX,
  BookOpen,
} from "lucide-react";

export default function PublicationNotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-linear-to-b from-blue-50/50 via-white to-sky-50/40 px-4 py-16 font-sans">
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-blue-100 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
        {/* Icon Header */}
        <div className="group relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-800 bg-[#0c3559] text-amber-400 shadow-lg">
          <div className="absolute inset-0 rounded-2xl bg-amber-400/20 opacity-0 blur-md transition group-hover:opacity-100" />
          <SearchX size={36} className="relative z-10" />
        </div>

        {/* Error Badge */}
        <span className="mb-4 inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-blue-900">
          Error 404 • Publication Not Found
        </span>

        {/* Title */}
        <h1 className="mb-3 text-3xl font-black tracking-tight text-[#0c3559] sm:text-4xl">
          Publication Not Found
        </h1>

        <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
          This publication may have been removed, unpublished, or the link
          may be incorrect. Explore our research portfolio to discover other
          publications from the department.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/research"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0c3559] px-6 py-3 text-sm font-medium tracking-wide text-white shadow-lg transition hover:bg-blue-900 sm:w-auto"
          >
            <Home size={16} className="text-amber-400" />
            <span>Back to Research</span>
          </Link>

          <Link
            href="/research/publications"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-medium tracking-wide text-blue-950 transition hover:bg-blue-100 sm:w-auto"
          >
            <BookOpen size={16} />
            <span>Browse Publications</span>
          </Link>
        </div>

        {/* Previous Page */}
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              window.history.back();
            } else {
              window.location.href = "/research/publications";
            }
          }}
          className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-500 transition hover:text-blue-900"
        >
          <ArrowLeft size={16} />
          <span>Previous Page</span>
        </button>

        {/* University Footer */}
        <div className="mt-8 flex items-center justify-center gap-2 border-t border-gray-100 pt-6 text-xs text-gray-500">
          <GraduationCap size={16} className="text-[#0c3559]" />
          <span className="font-semibold text-blue-950">
            Department of Computer Science • MNSUAM
          </span>
        </div>
      </div>
    </main>
  );
}

````


---

## File: app\(site)\research\publications\[slug]\page.js

````text
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  FileText,
  FolderOpen,
  GraduationCap,
  BookOpen,
  Users,
  Fingerprint,
  Building2,
  Star,
} from "lucide-react";

import { getPublicationBySlug } from "@/lib/data/publications";
import BackButton from "@/components/BackButton";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

export const revalidate = 259200;

function getCanonicalUrl(slug) {
  const path = `/publications/${encodeURIComponent(slug)}`;
  return siteUrl ? `${siteUrl}${path}` : path;
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getDoiUrl(doi) {
  if (!doi) return null;

  const normalized = String(doi)
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");

  return normalized ? `https://doi.org/${normalized}` : null;
}

function DetailItem({ icon: Icon, label, children }) {
  if (
    children === null ||
    children === undefined ||
    children === ""
  ) {
    return null;
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {label}
        </p>

        <div className="mt-1 wrap-break-words text-sm font-medium leading-6 text-slate-800">
          {children}
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const publication = await getPublicationBySlug(slug);

  if (!publication) {
    return {
      title: "Publication Not Found | Department",
      robots: { index: false, follow: false },
    };
  }

  const title = `${publication.title} | Department Publications`;

  const plainAbstract =
  typeof publication.abstract === "string"
    ? publication.abstract.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    : "";

const description =
  plainAbstract.slice(0, 155) ||
  `Read ${publication.title}, a research publication from the department.`;

  const canonical = getCanonicalUrl(publication.slug);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      ...(publication.publicationDate
        ? {
            publishedTime: new Date(
              publication.publicationDate
            ).toISOString(),
          }
        : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function PublicationDetailPage({ params }) {
  const { slug } = await params;
  const publication = await getPublicationBySlug(slug);

  if (!publication) notFound();

  const canonical = getCanonicalUrl(publication.slug);
  const publicationDate = formatDate(publication.publicationDate);
  const doiUrl = getDoiUrl(publication.doi);

  const authors = Array.isArray(publication.authors)
    ? publication.authors.filter(Boolean)
    : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: publication.title,
    name: publication.title,
    url: canonical,

    ...(publication.abstract
      ? { description: publication.abstract }
      : {}),

    ...(publicationDate
      ? {
          datePublished: new Date(
            publication.publicationDate
          ).toISOString(),
        }
      : {}),

    ...(authors.length
      ? {
          author: authors.map((author) => ({
            "@type": "Person",
            name: author,
          })),
        }
      : {}),

    ...(publication.publisher
      ? {
          publisher: {
            "@type": "Organization",
            name: publication.publisher,
          },
        }
      : {}),

    ...(publication.journalOrConference
      ? {
          isPartOf: {
            "@type": "Periodical",
            name: publication.journalOrConference,
          },
        }
      : {}),

    ...(doiUrl ? { identifier: doiUrl } : {}),

    ...(publication.externalUrl
      ? { sameAs: publication.externalUrl }
      : {}),

    ...(publication.researchArea
      ? {
          about: {
            "@type": "Thing",
            name: publication.researchArea,
          },
        }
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
          name: "Publications",
          item: siteUrl
            ? `${siteUrl}/publications`
            : "/publications",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: publication.title,
          item: canonical,
        },
      ],
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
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
            fallbackUrl="/research/publications"
            label="All Publications"
          />

          <div className="mt-7 flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-amber-400" />
            <span className="h-px w-16 bg-white/20" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Publication details
            </span>
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                {publication.publicationType ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-950">
                    <BookOpen className="h-3.5 w-3.5" />
                    {publication.publicationType}
                  </span>
                ) : null}

                {publication.isFeatured ? (
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-blue-950">
                    <Star className="h-3.5 w-3.5" />
                    Featured publication
                  </span>
                ) : null}
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                {publication.title}
              </h1>

              {authors.length > 0 ? (
                <div className="mt-6 flex items-start gap-3">
                  <Users className="mt-1 h-5 w-5 shrink-0 text-amber-400" />

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      Authors
                    </p>
                    <p className="mt-1 leading-7 text-white">
                      {authors.join(", ")}
                    </p>
                  </div>
                </div>
              ) : null}


<div className="mt-6 max-w-3xl border-l-2 border-blue-300/70 pl-5">
  <p className="text-base italic leading-8 text-blue-100 sm:text-lg">
    “Research publications are the building blocks of knowledge,
    turning curiosity into discovery and discoveries into progress.”
  </p>
  <p className="mt-3 text-xs font-medium uppercase tracking-widest text-blue-200/80">
    The importance of academic research
  </p>
</div>


              {publication.researchArea ? (
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
                  <FolderOpen className="h-4 w-4" />
                  {publication.researchArea}
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-3">
                {publication.pdfUrl ? (
                  <a
                    href={publication.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 transition hover:bg-amber-300"
                  >
                    <FileText className="h-4 w-4" />
                    View / Download Publication File
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}

                {publication.externalUrl ? (
                  <a
                    href={publication.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    View Original Publication
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Publication summary panel */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl backdrop-blur-sm">
              <div className="flex min-h-64 flex-col justify-between bg-linear-to-br from-blue-900/80 to-blue-950 p-7 sm:p-9">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-amber-400">
                  <GraduationCap className="h-9 w-9" />
                </div>

                <div className="mt-10">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                    Research & Innovation
                  </p>

                  <h2 className="mt-3 text-2xl font-bold leading-snug text-white">
                    Department Publications
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-blue-100">
                    Discover research, scholarly contributions, and academic
                    work produced by the department.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {publicationDate ? (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-blue-100">
                      <CalendarDays className="h-4 w-4 text-amber-400" />
                      {publicationDate}
                    </span>
                  ) : null}

                  {publication.doi ? (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-blue-100">
                      <Fingerprint className="h-4 w-4 text-amber-400" />
                      DOI available
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publication information */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Main content */}
          <div className="min-w-0">
            {publication.abstract ? (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <BookOpen className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-blue-950">
                      Abstract
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Publication overview and research summary
                    </p>
                  </div>
                </div>

                <div className="mt-6 text-base leading-8 text-slate-600">
  <RichTextDisplay
    content={publication.abstract}
    className="text-base leading-8"
  />
</div>
              </article>
            ) : (
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <FileText className="h-5 w-5" />
                  </div>

                  <h2 className="text-2xl font-bold text-blue-950">
                    About this publication
                  </h2>
                </div>

                <p className="mt-5 leading-8 text-slate-600">
                  Publication details and available resources are provided
                  below.
                </p>
              </article>
            )}

            {authors.length > 0 ? (
              <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                    <Users className="h-5 w-5" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-blue-950">
                      Authors
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Contributors to this publication
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {authors.map((author, index) => (
                    <li
                      key={`${author}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">
                        {String(author).trim().charAt(0).toUpperCase() || "A"}
                      </span>

                      <span className="text-sm font-medium text-slate-700">
                        {author}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold text-blue-950">
              Publication information
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Bibliographic details and available links.
            </p>

            <div className="mt-6 space-y-6">
              <DetailItem
                icon={BookOpen}
                label="Publication type"
              >
                {publication.publicationType}
              </DetailItem>

              <DetailItem
                icon={CalendarDays}
                label="Publication date"
              >
                {publicationDate}
              </DetailItem>

              <DetailItem
                icon={Building2}
                label="Journal / Conference"
              >
                {publication.journalOrConference}
              </DetailItem>

              <DetailItem
                icon={GraduationCap}
                label="Publisher"
              >
                {publication.publisher}
              </DetailItem>

              <DetailItem
                icon={FolderOpen}
                label="Research area"
              >
                {publication.researchArea}
              </DetailItem>

              <DetailItem
                icon={Fingerprint}
                label="DOI"
              >
                {publication.doi ? (
                  doiUrl ? (
                    <a
                      href={doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-800 hover:underline"
                    >
                      {publication.doi}
                    </a>
                  ) : (
                    publication.doi
                  )
                ) : null}
              </DetailItem>
            </div>

            {publication.pdfUrl ||
            publication.externalUrl ||
            doiUrl ? (
              <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {publication.pdfUrl ? (
                  <a
                    href={publication.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
                  >
                    <FileText className="h-4 w-4" />
                    Open publication file
                  </a>
                ) : null}

                {publication.externalUrl ? (
                  <a
                    href={publication.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
                  >
                    Visit original publication
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}

                {doiUrl ? (
                  <a
                    href={doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
                  >
                    Open DOI
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {/* Bottom navigation */}
      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <Link
          href="/research/publications"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse all publications
        </Link>
      </div>
    </main>
  );
}
````


---

## File: app\(site)\siteLayout.css

````text
* {
    scrollbar-width: thin;
    scrollbar-color: #475f85 #eef2f7;
  }
  
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: linear-gradient(180deg, #f8fafc 0%, #e8eef6 100%);
    border-radius: 999px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(
      180deg,
      #647da3 0%,
      #334e75 55%,
      #172554 100%
    );
    border: 1px solid #eef2f7;
    border-radius: 999px;
    background-clip: padding-box;
    transition: background 250ms ease, border-color 250ms ease;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(
      180deg,
      #fcd34d 0%,
      #fbbf24 50%,
      #d97706 100%
    );
  }
  
  ::-webkit-scrollbar-thumb:active {
    background: linear-gradient(
      180deg,
      #f59e0b 0%,
      #b45309 100%
    );
  }
  
  ::-webkit-scrollbar-corner {
    background: #eef2f7;
  }
  
  /* Dark blue containers */
  .bg-blue-950 {
    scrollbar-color: #526b91 #0f1e40;
  }
  
  .bg-blue-950::-webkit-scrollbar-track {
    background: linear-gradient(180deg, #172554 0%, #0b1735 100%);
  }
  
  .bg-blue-950::-webkit-scrollbar-thumb {
    background: linear-gradient(
      180deg,
      #7189ae 0%,
      #405a80 55%,
      #263d63 100%
    );
    border-color: #0f1e40;
  }
  
  .bg-blue-950::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(
      180deg,
      #fde68a 0%,
      #fbbf24 55%,
      #d97706 100%
    );
  }
  
  @media (prefers-reduced-motion: reduce) {
    ::-webkit-scrollbar-thumb {
      transition: none;
    }
  }

  
/* Rich text display */
.rich-text-display {
  color: #475569;
  font-size: 0.875rem;
  line-height: 1.625;
  overflow-wrap: anywhere;
}

.rich-text-display p {
  margin: 0.5rem 0;
  color: #475569;
  font-size: 0.875rem;
  line-height: 1.625;
}

.rich-text-display > div > :first-child {
  margin-top: 0;
}

.rich-text-display > div > :last-child {
  margin-bottom: 0;
}

/* Headings */
.rich-text-display h2 {
  margin: 1rem 0 0.5rem;
  color: #4a506c;
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.5;
}

.rich-text-display h3 {
  margin: 0.875rem 0 0.375rem;
  color: #4a506c;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
}

/* Lists */
.rich-text-display ul {
  display: block;
  list-style-type: disc !important;
  list-style-position: outside;
  margin: 0.5rem 0;
  padding-left: 1.25rem !important;
}

.rich-text-display ol {
  display: block;
  list-style-type: decimal !important;
  list-style-position: outside;
  margin: 0.5rem 0;
  padding-left: 1.25rem !important;
}

.rich-text-display li {
  display: list-item !important;
  margin: 0.25rem 0;
  padding-left: 0.125rem;
  color: #475569;
  font-size: 0.875rem;
  line-height: 1.625;
}

.rich-text-display li::marker {
  color: #2563eb;
}

.rich-text-display li > p {
  margin: 0;
  line-height: 1.625;
}

/* Inline formatting */
.rich-text-display strong {
  color: #334155;
  font-weight: 600;
}

.rich-text-display em {
  font-style: italic;
}

.rich-text-display s {
  text-decoration: line-through;
}

/* Blockquotes */
.rich-text-display blockquote {
  margin: 0.75rem 0;
  border-left: 3px solid #bfdbfe;
  padding-left: 0.75rem;
  color: #475569;
}

/* Horizontal rules */
.rich-text-display hr {
  margin: 1rem 0;
  border: 0;
  border-top: 1px solid #e2e8f0;
}

/* Links */
.rich-text-display a {
  color: #2563eb;
  text-decoration: underline;
  text-underline-offset: 2px;
}

````


---

## File: app\admin\(protected)\about\page.js

````text
import AboutEditor from "@/components/admin/about/AboutEditor";


export default function AboutAdminPage() {
  return <AboutEditor />;
}
````


---

## File: app\admin\(protected)\adminLayout.css

````text
* {
    scrollbar-width: thin;
    scrollbar-color: #d1d5db transparent;
  }
  
  *::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }
  
  *::-webkit-scrollbar-track {
    background: transparent;
  }
  
  *::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 9999px;
  }
  
  *::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }
````


---

## File: app\admin\(protected)\faculty\page.js

````text

import FacultyManager from "@/components/admin/faculty/FacultyManager";

export const metadata = {
  title: "Faculty Management",
};

export default function FacultyAdminPage() {
  return <FacultyManager />;
}

````


---

## File: app\admin\(protected)\homepage\page.js

````text
import HomepageEditor from "@/components/admin/homepage/HomepageEditor";

export default function HomepageAdminPage() {
  return <HomepageEditor />;
}
````


---

## File: app\admin\(protected)\laboratories\page.js

````text
import LaboratoriesAdminClient from "@/components/admin/laboratories/LaboratoriesAdminClient";

export const metadata = {
  title: "Laboratories",
  description: "Manage department laboratories.",
};

export default function LaboratoriesAdminPage() {
  return <LaboratoriesAdminClient />;
}
````


---

## File: app\admin\(protected)\layout.js

````text
import { redirect } from "next/navigation";
import { Toaster } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { getCurrentUser } from "@/lib/getCurrentUser";
import "./adminLayout.css"

export const metadata = {
  title: {
    default: "Admin Panel",
    template: "%s | Admin Panel",
  },

  description: "Department of Computer Science administration panel.",

  icons: {
    icon: "/adminfavicon.svg",
  },

  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
      />

      <AdminShell user={user}>
        {children}
      </AdminShell>
    </>
  );
}
````


---

## File: app\admin\(protected)\page.js

````text
import { getCurrentUser } from "@/lib/getCurrentUser";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  Users, 
  GraduationCap, 
  FolderKanban, 
  Newspaper, 
  ShieldCheck, 
  Compass, 
  FileText,
  CalendarDays
} from "lucide-react";

export default async function AdminDashboard() {
  const user = await getCurrentUser();
  const environment = process.env.NEXT_PUBLIC_APP_ENV || "development";

  const quickLinks = [
    {
      title: "Faculty Directory",
      description: "Manage department professors and staff profiles.",
      href: "/admin/faculty",
      icon: Users,
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Academic Programs",
      description: "Update undergraduate and graduate course offerings.",
      href: "/admin/programs",
      icon: GraduationCap,
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      title: "Student Projects",
      description: "Review and publish student capstones and showcases.",
      href: "/admin/projects",
      icon: FolderKanban,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "News & Announcements",
      description: "Publish latest department achievements and news.",
      href: "/admin/news",
      icon: Newspaper,
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Welcome Banner with Visuals & Animation */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-blue-900 via-blue-800 to-indigo-900 p-8 text-white shadow-xl">
        {/* Decorative background glow & floating shapes */}
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute right-20 -bottom-10 h-48 w-48 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-blue-200">
              <Sparkles size={14} className="text-amber-400 animate-spin" style={{ animationDuration: "6s" }} />
              <span>Welcome Portal • CS Department</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans">
              Hello, {user?.name || "Administrator"} 👋
            </h1>
            
            <p className="text-sm text-blue-100/80 leading-relaxed font-sans">
              You are logged in as <span className="font-semibold text-white uppercase tracking-wider text-xs px-2 py-0.5 rounded bg-white/10 ml-1">{user?.role?.replace("_", " ") || "Admin"}</span>. Use this centralized command center to manage academics, research publications, website content, and department announcements seamlessly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start lg:items-end gap-3 shrink-0">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Env: <span className="font-semibold uppercase">{environment}</span></span>
            </div>
            
            <Link
              href="/admin/homepage"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-900 text-xs font-bold hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <span>Manage Website</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Navigation Shortcut Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono flex items-center gap-2">
            <Compass size={14} className="text-blue-600" />
            Quick Module Access
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.color} shadow-xs transition group-hover:scale-110`}>
                      <Icon size={18} />
                    </div>
                    <span className="text-gray-400 group-hover:text-blue-600 transition group-hover:translate-x-0.5">
                      <ArrowRight size={16} />
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-gray-900 font-sans group-hover:text-blue-600 transition">
                    {item.title}
                  </h3>
                  
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* System Status & Guidelines Footer Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 relative overflow-hidden shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-900 font-mono">
              System Security & Integrity Active
            </h2>
            <p className="mt-1 text-xs text-gray-500 max-w-2xl leading-relaxed">
              All administrative actions are logged securely. Ensure you log out of your session when finished working on shared terminals.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 text-xs font-mono text-gray-600">
            <CalendarDays size={14} className="text-gray-400" />
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>
      </div>
    </div>
  );
}
````


---

## File: app\admin\(protected)\programs\new\page.js

````text
import ProgramForm from "@/components/admin/programs/ProgramForm";

export const metadata = {
title: "Create Program",
description: "Create a new academic program.",
};

export default function NewProgramPage() {
return <ProgramForm mode="create" />;
}
````


---

## File: app\admin\(protected)\programs\page.js

````text
import ProgramsClient from "@/components/admin/programs/ProgramsClient";

export const metadata = {
  title: "Programs Management",
  description: "Manage academic programs and schemes of studies.",
};

export default function ProgramsPage() {
  return <ProgramsClient />;
}
````


---

## File: app\admin\(protected)\programs\[id]\edit\page.js

````text
import ProgramForm from "@/components/admin/programs/ProgramForm";

export const metadata = {
  title: "Edit Program",
  description: "Edit an academic program.",
};

export default async function EditProgramPage({ params }) {
  const { id } = await params;

  return <ProgramForm mode="edit" programId={id} />;
}

````


---

## File: app\admin\(protected)\projects\new\page.js

````text

import NewStudentProjectForm from "@/components/admin/student-projects/NewStudentProjectForm";

export default function NewStudentProjectPage() {
  return <NewStudentProjectForm />;
}

````


---

## File: app\admin\(protected)\projects\page.js

````text
import StudentProjectsPage from "@/components/admin/student-projects/StudentProjectsPage";

export default function HomepageAdminPage() {
  return <StudentProjectsPage />;
}
````


---

## File: app\admin\(protected)\projects\[id]\edit\page.js

````text

import EditStudentProjectForm from "@/components/admin/student-projects/EditStudentProjectForm";

export default async function EditStudentProjectPage({ params }) {
  const { id } = await params;

  return <EditStudentProjectForm projectId={id} />;
}

````


---

## File: app\admin\(protected)\publications\page.js

````text
import PublicationsAdminClient from "./PublicationsAdminClient";

export const metadata = {
  title: "Manage Publications | Admin",
  description: "Manage department research publications.",
};

export default function PublicationsAdminPage() {
  return <PublicationsAdminClient />;
}
````


---

## File: app\admin\(protected)\publications\PublicationsAdminClient.js

````text

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import FileUploader from "@/components/admin/media/FileUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const API_URL = "/api/admin/publications";

const PUBLICATION_TYPES = [
  "Journal Article",
  "Conference Paper",
  "Book Chapter",
  "Book",
  "Thesis",
  "Technical Report",
  "Other",
];

const INITIAL_FORM = {
  title: "",
  slug: "",
  authors: "",
  publicationType: "Journal Article",
  journalOrConference: "",
  publisher: "",
  publicationDate: "",
  abstract: "",
  doi: "",
  externalUrl: "",
  pdfUrl: "",
  researchArea: "",
  status: "draft",
  isFeatured: false,
  order: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-4 focus:ring-amber-100";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700";

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(value) {
  if (!value) return "No date";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No date";

  return date.toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getErrorMessage(body, fallback) {
  return body?.message || body?.error || fallback;
}

async function readResponse(response) {
  const body = await response.json().catch(() => ({}));

  if (!response.ok || body.success === false) {
    throw new Error(getErrorMessage(body, "Something went wrong."));
  }

  return body;
}

function normalizePublication(item) {
  return {
    ...item,
    id: String(item.id || item._id || ""),
    authors: Array.isArray(item.authors) ? item.authors : [],
    isFeatured: Boolean(item.isFeatured),
    order: Number(item.order || 0),
  };
}

function toForm(publication) {
  if (!publication) return { ...INITIAL_FORM };

  return {
    title: publication.title || "",
    slug: publication.slug || "",
    authors: (publication.authors || []).join("\n"),
    publicationType: publication.publicationType || "Journal Article",
    journalOrConference: publication.journalOrConference || "",
    publisher: publication.publisher || "",
    publicationDate: publication.publicationDate
      ? new Date(publication.publicationDate).toISOString().slice(0, 10)
      : "",
    abstract: publication.abstract || "",
    doi: publication.doi || "",
    externalUrl: publication.externalUrl || "",
    pdfUrl: publication.pdfUrl || "",
    researchArea: publication.researchArea || "",
    status: publication.status || "draft",
    isFeatured: Boolean(publication.isFeatured),
    order: Number(publication.order || 0),
  };
}

function StatCard({ label, value, description, icon, accent = false }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-blue-950">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
            accent
              ? "bg-amber-100 text-amber-700"
              : "bg-blue-50 text-blue-900"
          }`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const published = status === "published";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
        published
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
          : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
      }`}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}

function FeaturedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
      ★ Featured
    </span>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

export default function PublicationsAdminClient() {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...INITIAL_FORM });
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  
const loadPublications = useCallback(async () => {
  setLoading(true);
  setLoadError("");

  try {
    const response = await fetch(API_URL, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    const body = await response.json().catch(() => ({}));

    if (!response.ok || body.success === false) {
      throw new Error(
        body.message || `Failed to load publications (${response.status}).`
      );
    }

    // Support both common API response formats.
    const records = Array.isArray(body.data)
      ? body.data
      : Array.isArray(body.data?.publications)
        ? body.data.publications
        : Array.isArray(body.publications)
          ? body.publications
          : [];

    console.log("Admin publications API response:", body);
    console.log("Admin publications loaded:", records.length, records);

    setPublications(records.map(normalizePublication));
  } catch (error) {
    console.error("Failed to load admin publications:", error);
    setLoadError(error.message || "Unable to load publications.");
  } finally {
    setLoading(false);
  }
}, []);


  useEffect(() => {
    loadPublications();
  }, [loadPublications]);

  const stats = useMemo(
    () => ({
      total: publications.length,
      published: publications.filter((item) => item.status === "published")
        .length,
      drafts: publications.filter((item) => item.status === "draft").length,
      featured: publications.filter((item) => item.isFeatured).length,
    }),
    [publications],
  );

  const filteredPublications = useMemo(() => {
    const query = search.trim().toLowerCase();

    return publications
      .filter((item) => {
        const searchable = [
          item.title,
          item.slug,
          item.abstract,
          item.journalOrConference,
          item.publisher,
          item.researchArea,
          item.doi,
          ...(item.authors || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const matchesSearch = !query || searchable.includes(query);
        const matchesStatus =
          statusFilter === "all" || item.status === statusFilter;
        const matchesType =
          typeFilter === "all" || item.publicationType === typeFilter;

        return matchesSearch && matchesStatus && matchesType;
      })
      .sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          Number(a.order || 0) - Number(b.order || 0) ||
          new Date(b.publicationDate || b.createdAt || 0) -
            new Date(a.publicationDate || a.createdAt || 0),
      );
  }, [publications, search, statusFilter, typeFilter]);

  function updateField(name, value) {
    setForm((current) => {
      const next = { ...current, [name]: value };

      if (name === "title" && !slugManuallyEdited) {
        next.slug = slugify(value);
      }

      return next;
    });
  }

  function openCreateForm() {
    setEditing(null);
    setForm({ ...INITIAL_FORM });
    setSlugManuallyEdited(false);
    setFormOpen(true);
  }

  function openEditForm(publication) {
    setEditing(publication);
    setForm(toForm(publication));
    setSlugManuallyEdited(true);
    setFormOpen(true);
  }

  function closeForm() {
    if (saving) return;
    setFormOpen(false);
    setEditing(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      toast.error("Please enter a publication title.");
      return;
    }

    if (!form.slug.trim()) {
      toast.error("Please enter a publication slug.");
      return;
    }

    const authors = form.authors
      .split(/\n|,/)
      .map((author) => author.trim())
      .filter(Boolean);

    const payload = {
      ...form,
      title: form.title.trim(),
      slug: slugify(form.slug),
      authors,
      order: form.order === "" ? "" : Number(form.order),
      publicationDate: form.publicationDate || null,
      doi: form.doi.trim(),
      externalUrl: form.externalUrl.trim(),
      pdfUrl: form.pdfUrl.trim(),
      researchArea: form.researchArea.trim(),
      journalOrConference: form.journalOrConference.trim(),
      publisher: form.publisher.trim(),
      abstract: form.abstract.trim(),
    };

    setSaving(true);

    try {
      const response = await fetch(API_URL, {
        method: editing ? "PUT" : "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editing ? { id: editing.id, ...payload } : payload,
        ),
      });

      await readResponse(response);

      toast.success(
        editing
          ? "Publication updated successfully."
          : "Publication created successfully.",
      );

      setFormOpen(false);
      setEditing(null);
      await loadPublications();
    } catch (error) {
      toast.error(error.message || "Could not save publication.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;

    setDeleting(true);

    try {
      const response = await fetch(
        `${API_URL}?id=${encodeURIComponent(deleteTarget.id)}`,
        {
          method: "DELETE",
          cache: "no-store",
          headers: { Accept: "application/json" },
        },
      );

      await readResponse(response);

      toast.success("Publication deleted successfully.");
      setDeleteTarget(null);
      await loadPublications();
    } catch (error) {
      toast.error(error.message || "Could not delete publication.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <section className="overflow-hidden rounded-3xl bg-blue-950 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                RESEARCH MANAGEMENT
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Publications
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage research papers, journal articles, conference papers,
                and other academic publications from one place.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-semibold text-blue-950 transition hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-200"
            >
              <span className="text-xl leading-none">+</span>
              Add publication
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total publications"
            value={stats.total}
            description="All records in the system"
            icon="▤"
          />
          <StatCard
            label="Published"
            value={stats.published}
            description="Visible on the public website"
            icon="✓"
          />
          <StatCard
            label="Drafts"
            value={stats.drafts}
            description="Not visible publicly"
            icon="✎"
            accent
          />
          <StatCard
            label="Featured"
            value={stats.featured}
            description="Marked as featured"
            icon="★"
            accent
          />
        </section>

        {/* Main content */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-blue-950">
                All publications
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search, filter, edit, or remove publication records.
              </p>
            </div>

            <button
              type="button"
              onClick={loadPublications}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 lg:self-auto"
            >
              <span className={loading ? "animate-spin" : ""}>↻</span>
              Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50/70 p-5 sm:grid-cols-2 lg:grid-cols-3 lg:p-6">
            <div className="sm:col-span-2 lg:col-span-1">
              <label htmlFor="publication-search" className={labelClass}>
                Search publications
              </label>
              <input
                id="publication-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Title, author, DOI, journal..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="publication-status" className={labelClass}>
                Publication status
              </label>
              <select
                id="publication-status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className={inputClass}
              >
                <option value="all">All statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label htmlFor="publication-type-filter" className={labelClass}>
                Publication type
              </label>
              <select
                id="publication-type-filter"
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className={inputClass}
              >
                <option value="all">All types</option>
                {PUBLICATION_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="px-5 pt-5 sm:px-6">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filteredPublications.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-800">
                {publications.length}
              </span>{" "}
              publications
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3 sm:p-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
                />
              ))}
            </div>
          ) : loadError ? (
            <div className="p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
                !
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                Could not load publications
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
                {loadError}
              </p>
              <button
                type="button"
                onClick={loadPublications}
                className="mt-5 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
              >
                Try again
              </button>
            </div>
          ) : filteredPublications.length === 0 ? (
            <div className="px-5 py-16 text-center sm:px-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-2xl text-amber-600">
                ▤
              </div>
              <h3 className="mt-4 text-lg font-bold text-blue-950">
                {publications.length === 0
                  ? "No publications yet"
                  : "No matching publications"}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                {publications.length === 0
                  ? "Add your department’s first publication to get started."
                  : "Try a different search term or change your filters."}
              </p>
              {publications.length === 0 && (
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="mt-5 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-blue-950 hover:bg-amber-300"
                >
                  Add first publication
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3 sm:p-6">
              {filteredPublications.map((publication) => (
                <article
                  key={publication.id}
                  className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={publication.status} />
                    {publication.isFeatured && <FeaturedBadge />}
                  </div>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-amber-700">
                    {publication.publicationType || "Publication"}
                  </p>

                  <h3 className="mt-2 line-clamp-3 text-lg font-bold leading-7 text-blue-950">
                    {publication.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                    {publication.authors?.length
                      ? publication.authors.join(", ")
                      : "No authors added"}
                  </p>

                  {(publication.journalOrConference ||
                    publication.publisher) && (
                    <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                      {publication.journalOrConference ||
                        publication.publisher}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1.5">
                      {formatDate(publication.publicationDate)}
                    </span>
                    {publication.researchArea && (
                      <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-blue-800">
                        {publication.researchArea}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 ">
                    <span className="text-xs text-slate-400">
                      Order: {publication.order}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditForm(publication)}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-950 transition hover:border-blue-200 hover:bg-blue-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(publication)}
                        className="rounded-lg border border-red-100 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Create / Edit modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-blue-950/60 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="publication-form-title"
            className="my-3 w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:my-6"
          >
            <div className="flex items-start justify-between gap-4 bg-blue-950 px-5 py-5 text-white sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  Publication management
                </p>
                <h2
                  id="publication-form-title"
                  className="mt-1 text-xl font-bold sm:text-2xl"
                >
                  {editing ? "Edit publication" : "Add publication"}
                </h2>
                <p className="mt-1 text-sm text-blue-100">
                  Enter the publication details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close form"
                className="rounded-lg px-3 py-2 text-xl text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-50"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-7">
                <Field label="Publication title *" className="sm:col-span-2">
                  <input
                    required
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    placeholder="Enter the full publication title"
                    className={inputClass}
                  />
                </Field>

                <Field label="URL slug *">
                  <input
                    required
                    value={form.slug}
                    onChange={(event) => {
                      setSlugManuallyEdited(true);
                      updateField("slug", event.target.value);
                    }}
                    placeholder="publication-title"
                    className={inputClass}
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Used in the public publication URL.
                  </p>
                </Field>

                <Field label="Publication type *">
                  <select
                    required
                    value={form.publicationType}
                    onChange={(event) =>
                      updateField("publicationType", event.target.value)
                    }
                    className={inputClass}
                  >
                    {PUBLICATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Authors" className="sm:col-span-2">
                  <textarea
                    rows={3}
                    value={form.authors}
                    onChange={(event) =>
                      updateField("authors", event.target.value)
                    }
                    placeholder={"One author per line\nAnother author"}
                    className={inputClass}
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Enter one author per line. Comma-separated names are also
                    supported.
                  </p>
                </Field>

                <Field label="Journal / conference">
                  <input
                    value={form.journalOrConference}
                    onChange={(event) =>
                      updateField("journalOrConference", event.target.value)
                    }
                    placeholder="Journal or conference name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Publisher">
                  <input
                    value={form.publisher}
                    onChange={(event) =>
                      updateField("publisher", event.target.value)
                    }
                    placeholder="Publisher name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Publication date">
                  <input
                    type="date"
                    value={form.publicationDate}
                    onChange={(event) =>
                      updateField("publicationDate", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Research area">
                  <input
                    value={form.researchArea}
                    onChange={(event) =>
                      updateField("researchArea", event.target.value)
                    }
                    placeholder="e.g. Artificial Intelligence"
                    className={inputClass}
                  />
                </Field>

                <Field label="DOI">
                  <input
                    value={form.doi}
                    onChange={(event) => updateField("doi", event.target.value)}
                    placeholder="10.xxxx/xxxxx"
                    className={inputClass}
                  />
                </Field>

                <Field label="External publication URL">
                  <input
                    type="url"
                    value={form.externalUrl}
                    onChange={(event) =>
                      updateField("externalUrl", event.target.value)
                    }
                    placeholder="https://..."
                    className={inputClass}
                  />
                </Field>

                <div className="sm:col-span-2">
  <RichTextEditor
    label="Abstract"
    value={form.abstract || ""}
    onChange={(value) => updateField("abstract", value)}
    placeholder="Write a summary of the publication..."
  />
</div>

                <div className="sm:col-span-2">
                  <FileUploader
                    value={form.pdfUrl}
                    onChange={(result) =>
                      updateField("pdfUrl", result?.url || "")
                    }
                    folder="research/publications/pdfs"
                    label="Publication PDF"
                    description="Upload the paper PDF so visitors can read or download it."
                  />
                  {form.pdfUrl && (
                    <a
                      href={form.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex text-sm font-semibold text-blue-800 underline underline-offset-4"
                    >
                      Open current PDF
                    </a>
                  )}
                </div>

                <Field label="Status">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateField("status", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="draft">Draft — not public</option>
                    <option value="published">Published — public</option>
                  </select>
                </Field>

                <Field label="Display order">
                  <input
                    type="number"
                    value={form.order}
                    onChange={(event) =>
                      updateField("order", event.target.value)
                    }
                    className={inputClass}
                  />
                  <p className="mt-1.5 text-xs text-slate-500">
                    Lower numbers appear first where order is used.
                  </p>
                </Field>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(event) =>
                      updateField("isFeatured", event.target.checked)
                    }
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-amber-500"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-blue-950">
                      Feature this publication
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">
                      Mark this record as featured so the public website can
                      highlight it.
                    </span>
                  </span>
                </label>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-blue-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editing
                      ? "Save changes"
                      : "Create publication"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-blue-950/60 p-4 backdrop-blur-sm">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-publication-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl text-red-600">
              !
            </div>
            <h2
              id="delete-publication-title"
              className="mt-4 text-xl font-bold text-blue-950"
            >
              Delete publication?
            </h2>
            <p className="mt-2 wrap-break-words text-sm leading-6 text-slate-600">
              You are about to delete{" "}
              <span className="font-semibold text-slate-900">
                “{deleteTarget.title}”
              </span>
              . This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete publication"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

````


---

## File: app\admin\(protected)\research\areas\page.js

````text

"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "@/components/admin/media/ImageUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const emptyForm = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  image: "",
  icon: "",
  status: "active",
  isFeatured: false,
  order: 0,
};

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function readResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(result.message || result.error || "Something went wrong.");
  }

  return result;
}

export default function ResearchAreasAdminPage() {
  const [areas, setAreas] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
const [areaToDelete, setAreaToDelete] = useState(null);

  const loadAreas = useCallback(async () => {
    setLoading(true);
    setPageError("");

    try {
      const response = await fetch("/api/admin/research/areas", {
        cache: "no-store",
      });
      const result = await readResponse(response);
      setAreas(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      setPageError(error.message || "Unable to load research areas.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAreas();
  }, [loadAreas]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEditing = (area) => {
    setEditingId(area._id);
    setForm({
      name: area.name || "",
      slug: area.slug || "",
      shortDescription: area.shortDescription || "",
      description: area.description || "",
      image: area.image || "",
      icon: area.icon || "",
      status: area.status || "active",
      isFeatured: Boolean(area.isFeatured),
      order: Number(area.order) || 0,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Please enter a research area name.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        slug: slugify(form.slug || form.name),
        order: Number(form.order) || 0,
      };

      const response = await fetch(
        editingId
          ? `/api/admin/research/areas/${editingId}`
          : "/api/admin/research/areas",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      await readResponse(response);
      toast.success(editingId ? "Research area updated." : "Research area created.");
      resetForm();
      await loadAreas();
    } catch (error) {
      toast.error(error.message || "Unable to save research area.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (area) => {
    setAreaToDelete(area);
    setShowDeleteModal(true);
  };
  
  const confirmDelete = async () => {
    if (!areaToDelete) return;
  
    const area = areaToDelete;
    setDeletingId(area._id);
  
    try {
      const response = await fetch(
        `/api/admin/research/areas/${area._id}`,
        { method: "DELETE" }
      );
  
      await readResponse(response);
  
      toast.success(
        "Research area deleted. Existing projects were left unchanged."
      );
  
      if (editingId === area._id) resetForm();
  
      setShowDeleteModal(false);
      setAreaToDelete(null);
  
      await loadAreas();
    } catch (error) {
      toast.error(error.message || "Unable to delete research area.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredAreas = areas.filter((area) => {
    const query = search.toLowerCase().trim();

    return (
      !query ||
      area.name?.toLowerCase().includes(query) ||
      area.slug?.toLowerCase().includes(query) ||
      area.shortDescription?.toLowerCase().includes(query)
    );
  });

  const featuredCount = areas.filter((area) => area.isFeatured).length;
  const activeCount = areas.filter((area) => area.status === "active").length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page heading */}
        <section className="relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-8 text-white shadow-xl sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-400/15 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Research management
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Research Areas
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                Organize the department&apos;s research disciplines and control
                how they appear on the public research page.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetForm();
                document.getElementById("area-form")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              <Plus size={18} />
              Add research area
            </button>
          </div>
        </section>

        {/* Summary cards */}
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total areas", value: areas.length },
            { label: "Active areas", value: activeCount },
            { label: "Featured areas", value: featuredCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-blue-950">
                {loading ? "—" : item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Create / edit form */}
        <section
          id="area-form"
          className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                {editingId ? "Edit research area" : "Create research area"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a discipline and its public-facing information.
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <X size={16} />
                Cancel edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Area name *">
                <input
                  required
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  className={inputClass}
                />
              </Field>

              <Field label="URL slug">
                <input
                  value={form.slug}
                  onChange={(event) => updateField("slug", event.target.value)}
                  placeholder={slugify(form.name) || "artificial-intelligence"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Leave blank to generate from the area name.
                </p>
              </Field>

              <Field label="Short description">
                <textarea
                  rows={3}
                  value={form.shortDescription}
                  onChange={(event) =>
                    updateField("shortDescription", event.target.value)
                  }
                  placeholder="A concise introduction shown on area cards."
                  className={inputClass}
                />
              </Field>

              <Field label="Icon">
                <input
                  value={form.icon}
                  onChange={(event) => updateField("icon", event.target.value)}
                  placeholder="e.g. BrainCircuit"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional icon name or identifier for your frontend.
                </p>
              </Field>

              
<div className="md:col-span-2">
  <RichTextEditor
    label="Full description"
    value={form.description || ""}
    onChange={(value) => updateField("description", value)}
    placeholder="Describe the research area, focus, and objectives..."
  />
</div>


              <div className="md:col-span-2">
                <ImageUploader
                  value={form.image}
                  onChange={(url) => updateField("image", url)}
                  folder="research/areas"
                  label="Area image"
                  description="Upload an image representing this research discipline."
                  aspect="video"
                />
              </div>

              <Field label="Display order">
                <input
                  type="number"
                  value={form.order}
                  onChange={(event) =>
                    updateField("order", event.target.value)
                  }
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Lower numbers appear first.
                </p>
              </Field>

              <Field label="Status">
                <select
                  value={form.status}
                  onChange={(event) => updateField("status", event.target.value)}
                  className={inputClass}
                >
                  <option value="active">Active — visible publicly</option>
                  <option value="inactive">Inactive — hidden publicly</option>
                </select>
              </Field>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(event) =>
                  updateField("isFeatured", event.target.checked)
                }
                className="mt-1 h-4 w-4 accent-blue-950"
              />
              <span>
                <span className="block text-sm font-semibold text-blue-950">
                  Feature this research area
                </span>
                <span className="mt-1 block text-sm text-slate-600">
                  Mark this area for prominent placement on the public research
                  page, wherever featured areas are displayed.
                </span>
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Check size={17} />
                )}
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save changes"
                    : "Create area"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                Clear form
              </button>
            </div>
          </form>
        </section>

        {/* Areas list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                Existing research areas
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredAreas.length} of {areas.length} areas
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search areas..."
                  className={`${inputClass} pl-9 sm:w-64`}
                />
              </div>
              <button
                type="button"
                onClick={loadAreas}
                disabled={loading}
                aria-label="Refresh research areas"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-slate-200 p-4"
                >
                  <div className="h-36 rounded-xl bg-slate-100" />
                  <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
                  <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : pageError ? (
            <div className="m-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Could not load research areas</p>
                <p className="mt-1 text-sm">{pageError}</p>
                <button
                  type="button"
                  onClick={loadAreas}
                  className="mt-3 text-sm font-bold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          ) : filteredAreas.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-950">
                <Search size={24} />
              </div>
              <h3 className="mt-4 font-bold text-blue-950">
                {search ? "No matching areas" : "No research areas yet"}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {search
                  ? "Try a different search term."
                  : "Create your first research area using the form above."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
              {filteredAreas.map((area) => (
                <article
                  key={area._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {area.image ? (
                      <img
                        src={area.image}
                        alt={area.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl font-bold text-white/40">
                        {area.name?.charAt(0)?.toUpperCase() || "R"}
                      </div>
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          area.status === "active"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {area.status === "active" ? "Active" : "Inactive"}
                      </span>
                      {area.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                          <Star size={12} fill="currentColor" />
                          Featured
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-3 right-3 rounded-lg bg-blue-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      Order: {area.order ?? 0}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-blue-950">
                      {area.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      /{area.slug}
                    </p>

                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                      {area.shortDescription ||
                        area.description ||
                        "No description has been added yet."}
                    </p>

                    {area.icon && (
                      <p className="mt-3 text-xs text-slate-500">
                        Icon: <span className="font-semibold">{area.icon}</span>
                      </p>
                    )}

                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => startEditing(area)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                      >
                        <Edit3 size={15} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(area)}
                        disabled={deletingId === area._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                      >
                        {deletingId === area._id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      {showDeleteModal && areaToDelete && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    onClick={() => {
      if (!deletingId) {
        setShowDeleteModal(false);
        setAreaToDelete(null);
      }
    }}
  >
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertCircle size={28} />
      </div>

      <h2
        id="delete-modal-title"
        className="mt-5 text-xl font-bold text-slate-900"
      >
        Are you sure you want to delete?
      </h2>

      <p
        id="delete-modal-description"
        className="mt-3 text-sm leading-6 text-slate-600"
      >
        You are about to delete{" "}
        <span className="font-bold text-slate-900">
          "{areaToDelete.name}"
        </span>
        . This action cannot be undone.
      </p>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
        <p className="text-xs leading-5 text-amber-900">
          Existing research projects will not be deleted or changed.
          Their research area text will remain as it is.
        </p>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          disabled={Boolean(deletingId)}
          onClick={() => {
            setShowDeleteModal(false);
            setAreaToDelete(null);
          }}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={Boolean(deletingId)}
          onClick={confirmDelete}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {deletingId ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Trash2 size={16} />
          )}

          {deletingId ? "Deleting..." : "Yes, delete"}
        </button>
      </div>
    </div>
  </div>
)}
    </main>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

````


---

## File: app\admin\(protected)\research\projects\page.js

````text

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Edit3,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "@/components/admin/media/ImageUploader";
import FileUploader from "@/components/admin/media/FileUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const emptyForm = {
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  researchArea: "",
  principalInvestigator: "",
  teamMembersText: "",
  fundingOrganization: "",
  startDate: "",
  endDate: "",
  status: "ongoing",
  image: "",
  documentUrl: "",
  projectUrl: "",
  isFeatured: false,
  order: 0,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function dateForInput(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
}

function displayDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not specified";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

async function readResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || result.error || "Something went wrong."
    );
  }

  return result;
}

function statusClasses(status) {
  switch (status) {
    case "ongoing":
      return "bg-emerald-100 text-emerald-800";
    case "completed":
      return "bg-blue-100 text-blue-800";
    case "planned":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function ResearchProjectsAdminPage() {
  const [projects, setProjects] = useState([]);
  const [areas, setAreas] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
const [projectToDelete, setProjectToDelete] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setPageError("");

    try {
      const [projectResponse, areaResponse] = await Promise.all([
        fetch("/api/admin/research/projects", { cache: "no-store" }),
        fetch("/api/admin/research/areas", { cache: "no-store" }),
      ]);

      const [projectResult, areaResult] = await Promise.all([
        readResponse(projectResponse),
        readResponse(areaResponse),
      ]);

      setProjects(
        Array.isArray(projectResult.data) ? projectResult.data : []
      );
      setAreas(Array.isArray(areaResult.data) ? areaResult.data : []);
    } catch (error) {
      setPageError(error.message || "Unable to load research data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEditing = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title || "",
      slug: project.slug || "",
      shortDescription: project.shortDescription || "",
      description: project.description || "",
      researchArea: project.researchArea || "",
      principalInvestigator: project.principalInvestigator || "",
      teamMembersText: Array.isArray(project.teamMembers)
        ? project.teamMembers.join("\n")
        : "",
      fundingOrganization: project.fundingOrganization || "",
      startDate: dateForInput(project.startDate),
      endDate: dateForInput(project.endDate),
      status: project.status || "ongoing",
      image: project.image || "",
      documentUrl: project.documentUrl || "",
      projectUrl: project.projectUrl || "",
      isFeatured: Boolean(project.isFeatured),
      order: Number(project.order) || 0,
    });

    document.getElementById("project-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      toast.error("Please enter a project title.");
      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate
    ) {
      toast.error("The end date cannot be earlier than the start date.");
      return;
    }

    setSaving(true);

    try {
      const teamMembers = form.teamMembersText
        .split("\n")
        .map((member) => member.trim())
        .filter(Boolean);

      const payload = {
        title: form.title.trim(),
        slug: slugify(form.slug || form.title),
        shortDescription: form.shortDescription.trim(),
        description: form.description,
        researchArea: form.researchArea.trim(),
        principalInvestigator: form.principalInvestigator.trim(),
        teamMembers,
        fundingOrganization: form.fundingOrganization.trim(),
        startDate: form.startDate || null,
        endDate: form.endDate || null,
        status: form.status,
        image: form.image,
        documentUrl: form.documentUrl,
        projectUrl: form.projectUrl.trim(),
        isFeatured: form.isFeatured,
        order: Number(form.order) || 0,
      };

      const response = await fetch(
        editingId
          ? `/api/admin/research/projects/${editingId}`
          : "/api/admin/research/projects",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      await readResponse(response);

      toast.success(
        editingId ? "Research project updated." : "Research project created."
      );

      resetForm();
      await loadData();
    } catch (error) {
      toast.error(error.message || "Unable to save research project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (project) => {
    setProjectToDelete(project);
    setShowDeleteModal(true);
  };
  
  const confirmDelete = async () => {
    if (!projectToDelete) return;
  
    const project = projectToDelete;
    setDeletingId(project._id);
  
    try {
      const response = await fetch(
        `/api/admin/research/projects/${project._id}`,
        { method: "DELETE" }
      );
  
      await readResponse(response);
  
      toast.success("Research project deleted.");
  
      if (editingId === project._id) resetForm();
  
      setShowDeleteModal(false);
      setProjectToDelete(null);
  
      await loadData();
    } catch (error) {
      toast.error(error.message || "Unable to delete research project.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;

      const searchableText = [
        project.title,
        project.slug,
        project.shortDescription,
        project.researchArea,
        project.principalInvestigator,
        project.fundingOrganization,
        ...(Array.isArray(project.teamMembers) ? project.teamMembers : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && (!query || searchableText.includes(query));
    });
  }, [projects, search, statusFilter]);

  const ongoingCount = projects.filter(
    (project) => project.status === "ongoing"
  ).length;

  const completedCount = projects.filter(
    (project) => project.status === "completed"
  ).length;

  const featuredCount = projects.filter(
    (project) => project.isFeatured
  ).length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-8 text-white shadow-xl sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-400/15 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Research management
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Research Projects
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage research initiatives, investigators, funding, project
                timelines, and supporting documents.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetForm();
                document.getElementById("project-form")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              <Plus size={18} />
              Add project
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total projects", value: projects.length },
            { label: "Ongoing", value: ongoingCount },
            { label: "Completed", value: completedCount },
            { label: "Featured", value: featuredCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {item.label}
              </p>
              <p className="mt-2 text-3xl font-bold text-blue-950">
                {loading ? "—" : item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Form */}
        <section
          id="project-form"
          className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                {editingId ? "Edit research project" : "Create research project"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fields marked with * are required.
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <X size={16} />
                Cancel edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 p-6">
            {/* General information */}
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                General information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Project title *">
                  <input
                    required
                    value={form.title}
                    onChange={(event) =>
                      updateField("title", event.target.value)
                    }
                    placeholder="Enter the research project title"
                    className={inputClass}
                  />
                </Field>

                <Field label="URL slug">
                  <input
                    value={form.slug}
                    onChange={(event) =>
                      updateField("slug", event.target.value)
                    }
                    placeholder={slugify(form.title) || "project-title"}
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Leave blank to generate it from the title.
                  </p>
                </Field>

                <Field label="Research area">
                  <select
                    value={form.researchArea}
                    onChange={(event) =>
                      updateField("researchArea", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select a research area</option>
                    {form.researchArea &&
                      !areas.some(
                        (area) => area.name === form.researchArea
                      ) && (
                        <option value={form.researchArea}>
                          {form.researchArea} (existing value)
                        </option>
                      )}
                    {areas.map((area) => (
                      <option key={area._id} value={area.name}>
                        {area.name}
                        {area.status === "inactive" ? " (inactive)" : ""}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-slate-500">
                    Stored as a text value, matching your existing schema.
                  </p>
                </Field>

                <Field label="Project status">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateField("status", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="planned">Planned</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </Field>

                <div className="md:col-span-2">
                  <Field label="Short description">
                    <textarea
                      rows={3}
                      value={form.shortDescription}
                      onChange={(event) =>
                        updateField("shortDescription", event.target.value)
                      }
                      placeholder="A concise summary for the project card."
                      className={inputClass}
                    />
                  </Field>
                </div>

                
<div className="md:col-span-2">
  <RichTextEditor
    label="Full description"
    value={form.description || ""}
    onChange={(value) => updateField("description", value)}
    placeholder="Describe the research objectives, methodology, and expected outcomes..."
  />
</div>

              </div>
            </div>

            {/* People and funding */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                People and funding
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Principal investigator">
                  <input
                    value={form.principalInvestigator}
                    onChange={(event) =>
                      updateField(
                        "principalInvestigator",
                        event.target.value
                      )
                    }
                    placeholder="Lead researcher name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Funding organization">
                  <input
                    value={form.fundingOrganization}
                    onChange={(event) =>
                      updateField("fundingOrganization", event.target.value)
                    }
                    placeholder="e.g. Research council or funding agency"
                    className={inputClass}
                  />
                </Field>

                <div className="md:col-span-2">
                  <Field label="Team members">
                    <textarea
                      rows={4}
                      value={form.teamMembersText}
                      onChange={(event) =>
                        updateField("teamMembersText", event.target.value)
                      }
                      placeholder={"Enter one team member per line\nDr. A. Researcher\nM. Student"}
                      className={inputClass}
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      Each non-empty line will be saved as one team member.
                    </p>
                  </Field>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                Project timeline
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Start date">
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(event) =>
                      updateField("startDate", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="End date">
                  <input
                    type="date"
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(event) =>
                      updateField("endDate", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Display order">
                  <input
                    type="number"
                    value={form.order}
                    onChange={(event) =>
                      updateField("order", event.target.value)
                    }
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Used for manual ordering where supported.
                  </p>
                </Field>

                <div className="flex items-center">
                  <label className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(event) =>
                        updateField("isFeatured", event.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-blue-950"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-blue-950">
                        Featured project
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">
                        Highlight this project on the public research page.
                      </span>
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Media and links */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                Media and resources
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <ImageUploader
                    value={form.image}
                    onChange={(url) => updateField("image", url)}
                    folder="research/projects"
                    label="Project cover image"
                    description="Upload a cover image for the project."
                    aspect="video"
                  />
                </div>

                <div>
                  <FileUploader
                    value={form.documentUrl}
                    fileName=""
                    onChange={({ url }) => updateField("documentUrl", url)}
                    folder="research/projects/documents"
                    label="Project document"
                    description="Upload a project brief, report, or related PDF/document."
                  />
                  {form.documentUrl && (
                    <a
                      href={form.documentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline"
                    >
                      <FileText size={16} />
                      View uploaded document
                    </a>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Field label="External project URL">
                    <input
                      type="url"
                      value={form.projectUrl}
                      onChange={(event) =>
                        updateField("projectUrl", event.target.value)
                      }
                      placeholder="https://example.edu/project"
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Check size={17} />
                )}
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save changes"
                    : "Create project"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                Clear form
              </button>
            </div>
          </form>
        </section>

        {/* Projects list */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                Existing projects
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredProjects.length} of {projects.length} projects
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search projects..."
                  className={`${inputClass} pl-9 sm:w-56`}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className={`${inputClass} sm:w-40`}
                aria-label="Filter by project status"
              >
                <option value="all">All statuses</option>
                <option value="planned">Planned</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>

              <button
                type="button"
                onClick={loadData}
                disabled={loading}
                aria-label="Refresh research projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-slate-200 p-4"
                >
                  <div className="h-36 rounded-xl bg-slate-100" />
                  <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
                  <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : pageError ? (
            <div className="m-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Could not load research projects</p>
                <p className="mt-1 text-sm">{pageError}</p>
                <button
                  type="button"
                  onClick={loadData}
                  className="mt-3 text-sm font-bold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-950">
                <Search size={24} />
              </div>
              <h3 className="mt-4 font-bold text-blue-950">
                {search || statusFilter !== "all"
                  ? "No matching projects"
                  : "No research projects yet"}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {search || statusFilter !== "all"
                  ? "Try changing the search term or status filter."
                  : "Create your first research project using the form above."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl font-bold text-white/40">
                        {project.title?.charAt(0)?.toUpperCase() || "R"}
                      </div>
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusClasses(project.status)}`}
                      >
                        {project.status || "unknown"}
                      </span>
                      {project.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                          <Star size={12} fill="currentColor" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-blue-950">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      /{project.slug}
                    </p>

                    {project.researchArea && (
                      <span className="mt-3 inline-flex rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                        {project.researchArea}
                      </span>
                    )}

                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                      {project.shortDescription ||
                        project.description ||
                        "No project description has been added."}
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      {project.principalInvestigator && (
                        <p>
                          <span className="font-semibold text-slate-700">
                            Investigator:
                          </span>{" "}
                          {project.principalInvestigator}
                        </p>
                      )}

                      {project.fundingOrganization && (
                        <p>
                          <span className="font-semibold text-slate-700">
                            Funding:
                          </span>{" "}
                          {project.fundingOrganization}
                        </p>
                      )}

                      <p>
                        <span className="font-semibold text-slate-700">
                          Timeline:
                        </span>{" "}
                        {displayDate(project.startDate)} –{" "}
                        {displayDate(project.endDate)}
                      </p>

                      {project.documentUrl && (
                        <a
                          href={project.documentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-blue-800 hover:underline"
                        >
                          <FileText size={15} />
                          Project document
                        </a>
                      )}
                    </div>

                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => startEditing(project)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                      >
                        <Edit3 size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(project)}
                        disabled={deletingId === project._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                      >
                        {deletingId === project._id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      
{/* Custom Delete Confirmation Modal */}
{showDeleteModal && projectToDelete && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
    onClick={() => {
      if (!deletingId) {
        setShowDeleteModal(false);
        setProjectToDelete(null);
      }
    }}
  >
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-project-title"
      aria-describedby="delete-project-description"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Warning icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertCircle size={28} />
      </div>

      {/* Title */}
      <h2
        id="delete-project-title"
        className="mt-5 text-xl font-bold text-slate-900"
      >
        Are you sure you want to delete?
      </h2>

      {/* Description */}
      <p
        id="delete-project-description"
        className="mt-3 text-sm leading-6 text-slate-600"
      >
        You are about to delete the research project{" "}
        <span className="font-bold text-slate-900">
          "{projectToDelete.title}"
        </span>
        . This action cannot be undone.
      </p>

      {/* Warning message */}
      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3">
        <p className="text-xs leading-5 text-red-800">
          Deleting this project will permanently remove it from your
          research projects. Make sure you want to continue.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          disabled={Boolean(deletingId)}
          onClick={() => {
            setShowDeleteModal(false);
            setProjectToDelete(null);
          }}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={Boolean(deletingId)}
          onClick={confirmDelete}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {deletingId ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Trash2 size={16} />
          )}

          {deletingId ? "Deleting..." : "Yes, delete"}
        </button>
      </div>
    </div>
  </div>
)}

    </main>
  );
}

````


---

## File: app\admin\(protected)\settings\page.js

````text
import SiteSettingsEditor from "@/components/admin/settings/SiteSettingsEditor";

export default function SettingAdminPage() {
  return <SiteSettingsEditor />;
}
````


---

## File: app\admin\login\page.js

````text
import AdminLoginForm from "@/components/admin/login/AdminLoginForm";

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
````


---

## File: app\api\about\route.js

````text
import { NextResponse } from "next/server";
import { getAboutPage } from "@/lib/data/about";

export async function GET() {
  try {
    const about = await getAboutPage();

    return NextResponse.json({
      success: true,
      data: about,
    });
  } catch (error) {
    console.error("About page API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load about page",
      },
      {
        status: 500,
      }
    );
  }
}
````


---

## File: app\api\admin\about\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import AboutPage from "@/models/AboutPage";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "title",
  "introduction",
  "history",
  "vision",
  "mission",
  "objectives",
  "scope",
  "facilities",
  "pageImage",
];

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    let about = await AboutPage.findOne().lean();

    if (!about) {
      await AboutPage.create({});

      about = await AboutPage.findOne().lean();
    }

    return NextResponse.json({
      success: true,
      data: about,
    });
  } catch (error) {
    console.error("Admin about GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load about page",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();

    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    let about = await AboutPage.findOne();

    if (!about) {
      about = new AboutPage();
    }

    Object.assign(about, updateData);

    await about.save();

    revalidateTag("about-page", "max");

    return NextResponse.json({
      success: true,
      message: "About page updated successfully",
      data: about.toObject(),
    });
  } catch (error) {
    console.error("Admin about PUT error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update about page",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\faculty\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getCurrentUser";
import Faculty from "@/models/Faculty";

const DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
  "Research Officer",
  "Visiting Faculty",
  "Lab Engineer",
  "Lab Instructor",
  "Teaching Assistant",
  "Other",
];

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeEntries(value, fields) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) {
    throw new Error("Research fields must be arrays.");
  }

  return value.map((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new Error("Invalid research entry.");
    }

    const result = {};

    for (const field of fields) {
      if (entry[field] !== undefined) {
        result[field] =
          typeof entry[field] === "string"
            ? entry[field].trim()
            : entry[field];
      }
    }

    if (!result.title || typeof result.title !== "string") {
      throw new Error("Every research entry requires a title.");
    }

    return result;
  });
}

function buildPayload(body) {
  const payload = {};

  const stringFields = [
    "name",
    "slug",
    "designation",
    "qualification",
    "specialization",
    "email",
    "phone",
    "image",
    "bio",
    "office",
    "status",
  ];

  for (const field of stringFields) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string") {
        throw new Error(`${field} must be a string.`);
      }

      payload[field] = body[field].trim();
    }
  }

  if (payload.name !== undefined && !payload.name) {
    throw new Error("Name is required.");
  }

  if (
    payload.designation !== undefined &&
    !DESIGNATIONS.includes(payload.designation)
  ) {
    throw new Error("Invalid designation.");
  }

  if (
    payload.status !== undefined &&
    !["active", "inactive"].includes(payload.status)
  ) {
    throw new Error("Invalid faculty status.");
  }

  if (payload.email) {
    payload.email = payload.email.toLowerCase();
  }

  if (body.order !== undefined) {
    const order = Number(body.order);

    if (!Number.isInteger(order)) {
      throw new Error("Order must be an integer.");
    }

    payload.order = order;
  }

  for (const field of ["isHOD", "isFeatured"]) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "boolean") {
        throw new Error(`${field} must be a boolean.`);
      }

      payload[field] = body[field];
    }
  }

  if (body.researchInterests !== undefined) {
    if (
      !Array.isArray(body.researchInterests) ||
      !body.researchInterests.every(
        (item) => typeof item === "string"
      )
    ) {
      throw new Error("Research interests must be an array of strings.");
    }

    payload.researchInterests = [
      ...new Set(
        body.researchInterests.map((item) => item.trim()).filter(Boolean)
      ),
    ];
  }

  payload.publications = normalizeEntries(body.publications, [
    "title",
    "authors",
    "journal",
    "year",
    "doi",
    "url",
    "type",
  ]);

  payload.researchProjects = normalizeEntries(body.researchProjects, [
    "title",
    "description",
    "role",
    "fundingAgency",
    "startYear",
    "endYear",
    "status",
    "url",
  ]);

  payload.books = normalizeEntries(body.books, [
    "title",
    "authors",
    "publisher",
    "year",
    "isbn",
    "url",
    "type",
  ]);

  for (const field of ["publications", "researchProjects", "books"]) {
    if (payload[field] === undefined) {
      delete payload[field];
    }
  }

  return payload;
}

async function makeUniqueSlug(value) {
  const base = slugify(value) || "faculty";
  let slug = base;
  let counter = 1;

  while (await Faculty.exists({ slug })) {
    slug = `${base}-${counter++}`;
  }

  return slug;
}

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const faculty = await Faculty.find({})
      .sort({ order: 1, name: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(faculty)),
    });
  } catch (error) {
    console.error("Admin faculty GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch faculty." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const payload = buildPayload(body);

    if (!payload.name || !payload.designation) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and designation are required.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    payload.slug = await makeUniqueSlug(payload.slug || payload.name);

    if (payload.isHOD) {
      await Faculty.updateMany(
        { isHOD: true },
        { $set: { isHOD: false } }
      );
    }

    const created = await Faculty.create(payload);

    revalidateTag("faculty", "max");

    return NextResponse.json(
      {
        success: true,
        data: JSON.parse(JSON.stringify(created)),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin faculty POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "That faculty slug already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create faculty member.",
      },
      { status: 400 }
    );
  }
}

````


---

## File: app\api\admin\faculty\[id]\route.js

````text

import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/getCurrentUser";
import Faculty from "@/models/Faculty";

// Keep this validation consistent with the collection route.
const DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
  "Research Officer",
  "Visiting Faculty",
  "Lab Engineer",
  "Lab Instructor",
  "Teaching Assistant",
  "Other",
];

const STRING_FIELDS = [
  "name",
  "slug",
  "designation",
  "qualification",
  "specialization",
  "email",
  "phone",
  "image",
  "bio",
  "office",
  "status",
];

const RESEARCH_FIELDS = {
  publications: [
    "title",
    "authors",
    "journal",
    "year",
    "doi",
    "url",
    "type",
  ],
  researchProjects: [
    "title",
    "description",
    "role",
    "fundingAgency",
    "startYear",
    "endYear",
    "status",
    "url",
  ],
  books: [
    "title",
    "authors",
    "publisher",
    "year",
    "isbn",
    "url",
    "type",
  ],
};

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeEntries(value, fields) {
  if (!Array.isArray(value)) {
    throw new Error("Research fields must be arrays.");
  }

  return value.map((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new Error("Invalid research entry.");
    }

    const result = {};

    for (const field of fields) {
      if (entry[field] !== undefined) {
        result[field] =
          typeof entry[field] === "string"
            ? entry[field].trim()
            : entry[field];
      }
    }

    if (!result.title || typeof result.title !== "string") {
      throw new Error("Every research entry requires a title.");
    }

    return result;
  });
}

function buildPayload(body) {
  const payload = {};

  for (const field of STRING_FIELDS) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "string") {
        throw new Error(`${field} must be a string.`);
      }

      payload[field] = body[field].trim();
    }
  }

  if (payload.name !== undefined && !payload.name) {
    throw new Error("Name cannot be empty.");
  }

  if (
    payload.designation !== undefined &&
    !DESIGNATIONS.includes(payload.designation)
  ) {
    throw new Error("Invalid designation.");
  }

  if (
    payload.status !== undefined &&
    !["active", "inactive"].includes(payload.status)
  ) {
    throw new Error("Invalid faculty status.");
  }

  if (payload.email) {
    payload.email = payload.email.toLowerCase();
  }

  if (payload.slug !== undefined) {
    payload.slug = slugify(payload.slug);

    if (!payload.slug) {
      throw new Error("Slug cannot be empty.");
    }
  }

  if (body.order !== undefined) {
    const order = Number(body.order);

    if (!Number.isInteger(order)) {
      throw new Error("Order must be an integer.");
    }

    payload.order = order;
  }

  for (const field of ["isHOD", "isFeatured"]) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "boolean") {
        throw new Error(`${field} must be a boolean.`);
      }

      payload[field] = body[field];
    }
  }

  if (body.researchInterests !== undefined) {
    if (
      !Array.isArray(body.researchInterests) ||
      !body.researchInterests.every(
        (item) => typeof item === "string"
      )
    ) {
      throw new Error("Research interests must be an array of strings.");
    }

    payload.researchInterests = [
      ...new Set(
        body.researchInterests.map((item) => item.trim()).filter(Boolean)
      ),
    ];
  }

  for (const [field, allowedFields] of Object.entries(RESEARCH_FIELDS)) {
    if (body[field] !== undefined) {
      payload[field] = normalizeEntries(body[field], allowedFields);
    }
  }

  return payload;
}


export async function PUT(request, { params }) {
    try {
      const user = await getCurrentUser();
  
      if (!user) {
        return NextResponse.json(
          { success: false, message: "Unauthorized" },
          { status: 401 }
        );
      }
  
      const { id } = await params;
  
      if (!mongoose.isValidObjectId(id)) {
        return NextResponse.json(
          { success: false, message: "Invalid faculty ID." },
          { status: 400 }
        );
      }
  
      const body = await request.json();
  
      await connectDB();
  
      // Validate and normalize the incoming fields.
      const payload = buildPayload(body);
  
      console.log("Faculty update request:", {
        id,
        fields: Object.keys(payload),
        publications: payload.publications?.length,
        researchProjects: payload.researchProjects?.length,
        books: payload.books?.length,
      });
  
      const existing = await Faculty.findById(id);
  
      if (!existing) {
        return NextResponse.json(
          { success: false, message: "Faculty member not found." },
          { status: 404 }
        );
      }
  
      // Only one faculty member can be HOD.
      if (payload.isHOD === true) {
        await Faculty.updateMany(
          { _id: { $ne: id }, isHOD: true },
          { $set: { isHOD: false } }
        );
      }
  
      // Explicitly assign submitted fields.
      for (const [field, value] of Object.entries(payload)) {
        existing.set(field, value);
      }
  
      // Save the updated document.
      await existing.save();
  
      // Fetch the persisted document again.
      const savedFaculty = await Faculty.findById(id).lean();
  
      if (!savedFaculty) {
        throw new Error("Faculty was updated but could not be retrieved.");
      }
  
      console.log("Faculty saved successfully:", {
        id: savedFaculty._id.toString(),
        publications: savedFaculty.publications?.length,
        researchProjects: savedFaculty.researchProjects?.length,
        books: savedFaculty.books?.length,
      });
  
      revalidateTag("faculty", "max");
  
      return NextResponse.json({
        success: true,
        message: "Faculty profile updated successfully.",
        data: savedFaculty,
      });
    } catch (error) {
      console.error("Admin faculty PUT error:", error);
  
      if (error.code === 11000) {
        return NextResponse.json(
          {
            success: false,
            message: "That faculty slug already exists.",
          },
          { status: 409 }
        );
      }
  
      return NextResponse.json(
        {
          success: false,
          message: error.message || "Failed to update faculty member.",
        },
        { status: 400 }
      );
    }
  }
  

export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid faculty ID." },
        { status: 400 }
      );
    }

    await connectDB();

    const deleted = await Faculty.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Faculty member not found." },
        { status: 404 }
      );
    }

    revalidateTag("faculty", "max");

    return NextResponse.json({
      success: true,
      message: "Faculty member deleted successfully.",
    });
  } catch (error) {
    console.error("Admin faculty DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete faculty member." },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\homepage\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { connectDB } from "@/lib/db";
import HomePage from "@/models/HomePage";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    let homePage = await HomePage.findOne();

    if (!homePage) {
      homePage = await HomePage.create({});
    }

    return NextResponse.json({
      success: true,
      data: homePage.toObject(),
    });
  } catch (error) {
    console.error("Admin homepage GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load homepage",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();

    let homePage = await HomePage.findOne();

    if (!homePage) {
      homePage = new HomePage();
    }

    Object.assign(homePage, body);

    await homePage.save();

    revalidateTag("homepage-data", "max");

    return NextResponse.json({
      success: true,
      message: "Homepage updated successfully",
      data: homePage.toObject(),
    });
  } catch (error) {
    console.error("Admin homepage PUT error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update homepage",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\laboratories\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import Laboratory from "@/models/Laboratory";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "name",
  "slug",
  "shortDescription",
  "description",
  "incharge",
  "location",
  "capacity",
  "facilities",
  "image",
  "gallery",
  "status",
  "isFeatured",
  "order",
];

const slugify = (value = "") =>
  String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function cleanStringArray(value) {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.map((item) => String(item ?? "").trim()).filter(Boolean)
    ),
  ];
}

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const labs = await Laboratory.find()
      .sort({ order: 1, createdAt: -1, _id: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(labs)),
    });
  } catch (error) {
    console.error("Admin laboratories GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load laboratories" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json(
        { success: false, message: "Laboratory name is required" },
        { status: 400 }
      );
    }

    const slug = slugify(body.slug || body.name);

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "A valid slug is required" },
        { status: 400 }
      );
    }

    if (body.status !== undefined && !["active", "inactive"].includes(body.status)) {
      return NextResponse.json(
        { success: false, message: "Invalid laboratory status" },
        { status: 400 }
      );
    }

    const data = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) data[field] = body[field];
    }

    data.name = body.name.trim();
    data.slug = slug;

    if (data.facilities !== undefined) data.facilities = cleanStringArray(data.facilities);
    if (data.gallery !== undefined) data.gallery = cleanStringArray(data.gallery);
    if (data.order !== undefined) data.order = Number(data.order) || 0;

    await connectDB();

    const lab = await Laboratory.create(data);

    revalidateTag("laboratories", "max");
    revalidateTag(`laboratory-${lab.slug}`, "max");

    return NextResponse.json(
      {
        success: true,
        message: "Laboratory created successfully",
        data: lab.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin laboratories POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to create laboratory" },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\laboratories\[id]\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Laboratory from "@/models/Laboratory";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "name",
  "slug",
  "shortDescription",
  "description",
  "incharge",
  "location",
  "capacity",
  "facilities",
  "image",
  "gallery",
  "status",
  "isFeatured",
  "order",
];

const slugify = (value = "") =>
  String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

function cleanStringArray(value) {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.map((item) => String(item ?? "").trim()).filter(Boolean)
    ),
  ];
}

function invalidate(...slugs) {
  revalidateTag("laboratories", "max");
  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidateTag(`laboratory-${slug}`, "max");
  }
}

export async function GET(request, { params }) {
  try {
    if (!(await getCurrentUser())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid laboratory ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const lab = await Laboratory.findById(id).lean();

    if (!lab) {
      return NextResponse.json(
        { success: false, message: "Laboratory not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(lab)),
    });
  } catch (error) {
    console.error("Admin laboratory GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load laboratory" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    if (!(await getCurrentUser())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid laboratory ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) updateData[field] = body[field];
    }

    if (updateData.name !== undefined) {
      if (typeof updateData.name !== "string" || !updateData.name.trim()) {
        return NextResponse.json(
          { success: false, message: "Laboratory name cannot be empty" },
          { status: 400 }
        );
      }
      updateData.name = updateData.name.trim();
    }

    if (updateData.slug !== undefined) {
      updateData.slug = slugify(updateData.slug);

      if (!updateData.slug) {
        return NextResponse.json(
          { success: false, message: "A valid slug is required" },
          { status: 400 }
        );
      }
    }

    if (
      updateData.status !== undefined &&
      !["active", "inactive"].includes(updateData.status)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid laboratory status" },
        { status: 400 }
      );
    }

    if (updateData.facilities !== undefined)
      updateData.facilities = cleanStringArray(updateData.facilities);
    if (updateData.gallery !== undefined)
      updateData.gallery = cleanStringArray(updateData.gallery);
    if (updateData.order !== undefined)
      updateData.order = Number(updateData.order) || 0;

    await connectDB();

    const existing = await Laboratory.findById(id);

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Laboratory not found" },
        { status: 404 }
      );
    }

    const oldSlug = existing.slug;

    Object.assign(existing, updateData);
    await existing.save();

    invalidate(oldSlug, existing.slug);

    return NextResponse.json({
      success: true,
      message: "Laboratory updated successfully",
      data: existing.toObject(),
    });
  } catch (error) {
    console.error("Admin laboratory PUT error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update laboratory" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await getCurrentUser())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid laboratory ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const lab = await Laboratory.findByIdAndDelete(id);

    if (!lab) {
      return NextResponse.json(
        { success: false, message: "Laboratory not found" },
        { status: 404 }
      );
    }

    invalidate(lab.slug);

    return NextResponse.json({
      success: true,
      message: "Laboratory deleted successfully",
    });
  } catch (error) {
    console.error("Admin laboratory DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete laboratory" },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\programs\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import Program from "@/models/Program";
import { getCurrentUser } from "@/lib/getCurrentUser";

const validDegreeTypes = [
  "Undergraduate",
  "Graduate",
  "Postgraduate",
  "Diploma",
  "Certificate",
  "Other",
];

const validStatuses = ["active", "inactive"];

function normalizeSlug(slug) {
  return String(slug || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateProgram(body) {
  if (!body.name?.trim()) {
    return "Program name is required";
  }

  if (!normalizeSlug(body.slug)) {
    return "Program slug is required";
  }

  if (!validDegreeTypes.includes(body.degreeType)) {
    return "Invalid degree type";
  }

  if (
    body.status !== undefined &&
    !validStatuses.includes(body.status)
  ) {
    return "Invalid program status";
  }

  if (
    body.schemeOfStudies !== undefined &&
    !Array.isArray(body.schemeOfStudies)
  ) {
    return "Scheme of studies must be an array";
  }

  for (const scheme of body.schemeOfStudies || []) {
    if (
      !Number.isInteger(Number(scheme.year)) ||
      !Number.isFinite(Number(scheme.year))
    ) {
      return "Each scheme must have a valid year";
    }

    if (!scheme.fileUrl?.trim()) {
      return "Each scheme must have a file URL";
    }

    if (!scheme.fileName?.trim()) {
      return "Each scheme must have a file name";
    }
  }

  return null;
}

const allowedFields = [
  "name",
  "slug",
  "degreeType",
  "shortDescription",
  "duration",
  "eligibility",
  "image",
  "schemeOfStudies",
  "status",
  "isFeatured",
  "order",
];

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const programs = await Program.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: programs,
    });
  } catch (error) {
    console.error("Admin programs GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load programs",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();

    const validationError = validateProgram(body);

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    const slug = normalizeSlug(body.slug);

    const existingProgram = await Program.findOne({ slug });

    if (existingProgram) {
      return NextResponse.json(
        {
          success: false,
          message: "A program with this slug already exists",
        },
        { status: 409 }
      );
    }

    const programData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        programData[field] = body[field];
      }
    }

    programData.slug = slug;
    programData.name = body.name.trim();

    const program = await Program.create(programData);

    revalidateTag("programs", "max");
    revalidateTag(`program-${program.slug}`, "max");

    return NextResponse.json(
      {
        success: true,
        message: "Program created successfully",
        data: program.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin programs POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "A program with this slug already exists",
        },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create program",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\programs\[id]\route.js

````text
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import Program from "@/models/Program";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "name",
  "slug",
  "degreeType",
  "shortDescription",
  "duration",
  "eligibility",
  "image",
  "schemeOfStudies",
  "status",
  "isFeatured",
  "order",
];

const validDegreeTypes = [
  "Undergraduate",
  "Graduate",
  "Postgraduate",
  "Diploma",
  "Certificate",
  "Other",
];

const validStatuses = ["active", "inactive"];

function normalizeSlug(slug) {
  return String(slug || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateProgram(body) {
  if (
    body.name !== undefined &&
    (typeof body.name !== "string" || !body.name.trim())
  ) {
    return "Program name is required";
  }

  if (
    body.slug !== undefined &&
    (typeof body.slug !== "string" || !normalizeSlug(body.slug))
  ) {
    return "A valid program slug is required";
  }

  if (
    body.degreeType !== undefined &&
    !validDegreeTypes.includes(body.degreeType)
  ) {
    return "Invalid degree type";
  }

  if (
    body.status !== undefined &&
    !validStatuses.includes(body.status)
  ) {
    return "Invalid program status";
  }

  if (
    body.schemeOfStudies !== undefined &&
    !Array.isArray(body.schemeOfStudies)
  ) {
    return "Scheme of studies must be an array";
  }

  for (const scheme of body.schemeOfStudies || []) {
    if (
      !Number.isInteger(Number(scheme.year)) ||
      !Number.isFinite(Number(scheme.year)) ||
      !scheme.fileUrl?.trim() ||
      !scheme.fileName?.trim()
    ) {
      return "Each scheme needs a valid year, file URL, and file name";
    }
  }

  return null;
}

async function authorizeAndConnect() {
  const user = await getCurrentUser();

  if (!user) {
    return false;
  }

  await connectDB();

  return true;
}

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function invalidateProgramCache(oldSlug, newSlug) {
  revalidateTag("programs", "max");

  if (oldSlug) {
    revalidateTag(`program-${oldSlug}`, "max");
  }

  if (newSlug && newSlug !== oldSlug) {
    revalidateTag(`program-${newSlug}`, "max");
  }
}

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid program ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const program = await Program.findById(id).lean();

    if (!program) {
      return NextResponse.json(
        { success: false, message: "Program not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: program,
    });
  } catch (error) {
    console.error("Admin program GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load program" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid program ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const body = await request.json();

    const validationError = validateProgram(body);

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    const program = await Program.findById(id);

    if (!program) {
      return NextResponse.json(
        { success: false, message: "Program not found" },
        { status: 404 }
      );
    }

    const oldSlug = program.slug;
    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    if (body.slug !== undefined) {
      updateData.slug = normalizeSlug(body.slug);
    }

    if (body.name !== undefined) {
      updateData.name = body.name.trim();
    }

    Object.assign(program, updateData);

    await program.save();

    invalidateProgramCache(oldSlug, program.slug);

    return NextResponse.json({
      success: true,
      message: "Program updated successfully",
      data: program.toObject(),
    });
  } catch (error) {
    console.error("Admin program PUT error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "A program with this slug already exists",
        },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update program" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid program ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const program = await Program.findById(id);

    if (!program) {
      return NextResponse.json(
        { success: false, message: "Program not found" },
        { status: 404 }
      );
    }

    const oldSlug = program.slug;

    await program.deleteOne();

    invalidateProgramCache(oldSlug);

    return NextResponse.json({
      success: true,
      message: "Program deleted successfully",
    });
  } catch (error) {
    console.error("Admin program DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete program" },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\publications\route.js

````text
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { revalidateTag } from "next/cache";

import { connectDB } from "@/lib/db";
import Publication from "@/models/Publication";
import { getCurrentUser } from "@/lib/getCurrentUser";   
import {
  PUBLICATIONS_TAG,
  getPublicationTag,
} from "@/lib/data/publication-cache";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const TYPES = [
  "Journal Article",
  "Conference Paper",
  "Book Chapter",
  "Book",
  "Thesis",
  "Technical Report",
  "Other",
];

const STATUSES = ["published", "draft"];

/* -------------------------------------------------- */
/* Helpers                                            */
/* -------------------------------------------------- */

function jsonResponse(body, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

async function requireAdmin() {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      status: 401,
      message: "You are not authenticated. Please log in again.",
    };
  }

  if (user.role !== "admin") {
    return {
      authorized: false,
      status: 403,
      message: "You do not have permission to manage publications.",
    };
  }

  return { authorized: true, user };
}

function normalizeSlug(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function invalidatePublicationCaches(...slugs) {
  revalidateTag(PUBLICATIONS_TAG, "max");

  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidateTag(getPublicationTag(slug), "max");
  }
}

function validatePublication(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Invalid request body.";
  }

  if (typeof body.title !== "string" || !body.title.trim()) {
    return "Title is required.";
  }

  if (!normalizeSlug(body.slug)) {
    return "A valid slug is required.";
  }

  if (
    body.publicationType !== undefined &&
    !TYPES.includes(body.publicationType)
  ) {
    return "Invalid publication type.";
  }

  if (
    body.status !== undefined &&
    !STATUSES.includes(body.status)
  ) {
    return "Invalid publication status.";
  }

  if (
    body.publicationDate !== undefined &&
    body.publicationDate !== null &&
    body.publicationDate !== "" &&
    Number.isNaN(Date.parse(body.publicationDate))
  ) {
    return "Invalid publication date.";
  }

  if (
    body.authors !== undefined &&
    (!Array.isArray(body.authors) ||
      body.authors.some((author) => typeof author !== "string"))
  ) {
    return "Authors must be an array of strings.";
  }

  if (
    body.isFeatured !== undefined &&
    ![true, false, "true", "false"].includes(body.isFeatured)
  ) {
    return "Featured must be a boolean.";
  }

  if (
    body.order !== undefined &&
    (body.order === "" || !Number.isFinite(Number(body.order)))
  ) {
    return "Order must be a number.";
  }

  return null;
}

function buildPayload(body) {
  return {
    title: String(body.title || "").trim(),

    slug: normalizeSlug(body.slug),

    authors: Array.isArray(body.authors)
      ? body.authors
          .map((author) => author.trim())
          .filter(Boolean)
      : [],

    publicationType: body.publicationType || "Other",

    journalOrConference: String(
      body.journalOrConference || ""
    ).trim(),

    publisher: String(body.publisher || "").trim(),

    publicationDate:
      body.publicationDate && body.publicationDate !== ""
        ? new Date(body.publicationDate)
        : null,

    abstract: String(body.abstract || "").trim(),

    doi: String(body.doi || "").trim(),

    externalUrl: String(body.externalUrl || "").trim(),

    pdfUrl: String(body.pdfUrl || "").trim(),

    researchArea: String(body.researchArea || "").trim(),

    status: body.status || "draft",

    isFeatured:
      body.isFeatured === true || body.isFeatured === "true",

    order:
      body.order !== undefined && body.order !== ""
        ? Number(body.order)
        : 0,
  };
}

/* -------------------------------------------------- */
/* GET: Fetch all publications for admin              */
/* -------------------------------------------------- */

export async function GET() {
  try {
    const user = await requireAdmin();

    if (!user) {
      return jsonResponse(
        { success: false, message: "Unauthorized." },
        401
      );
    }

    await connectDB();

    const publications = await Publication.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return jsonResponse({
      success: true,
      data: publications.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
    });
  } catch (error) {
    console.error("Admin publications GET error:", error);

    return jsonResponse(
      {
        success: false,
        message: "Failed to fetch publications.",
      },
      500
    );
  }
}

/* -------------------------------------------------- */
/* POST: Create publication                           */
/* -------------------------------------------------- */

export async function POST(request) {
  try {
    const user = await requireAdmin();

    if (!user) {
      return jsonResponse(
        { success: false, message: "Unauthorized." },
        401
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { success: false, message: "Invalid JSON request body." },
        400
      );
    }

    const validationError = validatePublication(body);

    if (validationError) {
      return jsonResponse(
        { success: false, message: validationError },
        400
      );
    }

    await connectDB();

    const payload = buildPayload(body);

    const existing = await Publication.findOne({
      slug: payload.slug,
    }).lean();

    if (existing) {
      return jsonResponse(
        {
          success: false,
          message: "A publication with this slug already exists.",
        },
        409
      );
    }

    const publication = await Publication.create(payload);

    invalidatePublicationCaches(publication.slug);

    return jsonResponse(
      {
        success: true,
        message: "Publication created successfully.",
        data: publication,
      },
      201
    );
  } catch (error) {
    console.error("Admin publications POST error:", error);

    if (error?.code === 11000) {
      return jsonResponse(
        {
          success: false,
          message: "A publication with this slug already exists.",
        },
        409
      );
    }

    return jsonResponse(
      {
        success: false,
        message: "Failed to create publication.",
      },
      500
    );
  }
}

/* -------------------------------------------------- */
/* PUT: Update publication                            */
/* -------------------------------------------------- */

export async function PUT(request) {
  try {
    const user = await requireAdmin();

    if (!user) {
      return jsonResponse(
        { success: false, message: "Unauthorized." },
        401
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { success: false, message: "Invalid JSON request body." },
        400
      );
    }

    const { id } = body || {};

    if (!id) {
      return jsonResponse(
        {
          success: false,
          message: "Publication ID is required.",
        },
        400
      );
    }

    if (!mongoose.isValidObjectId(id)) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid publication ID.",
        },
        400
      );
    }

    const validationError = validatePublication(body);

    if (validationError) {
      return jsonResponse(
        { success: false, message: validationError },
        400
      );
    }

    await connectDB();

    const current = await Publication.findById(id);

    if (!current) {
      return jsonResponse(
        {
          success: false,
          message: "Publication not found.",
        },
        404
      );
    }

    const payload = buildPayload(body);

    const duplicate = await Publication.findOne({
      slug: payload.slug,
      _id: { $ne: current._id },
    }).lean();

    if (duplicate) {
      return jsonResponse(
        {
          success: false,
          message: "A publication with this slug already exists.",
        },
        409
      );
    }

    const oldSlug = current.slug;

    Object.assign(current, payload);

    await current.save();

    invalidatePublicationCaches(oldSlug, current.slug);

    return jsonResponse({
      success: true,
      message: "Publication updated successfully.",
      data: current,
    });
  } catch (error) {
    console.error("Admin publications PUT error:", error);

    if (error?.code === 11000) {
      return jsonResponse(
        {
          success: false,
          message: "A publication with this slug already exists.",
        },
        409
      );
    }

    return jsonResponse(
      {
        success: false,
        message: "Failed to update publication.",
      },
      500
    );
  }
}

/* -------------------------------------------------- */
/* DELETE: Delete publication                         */
/* -------------------------------------------------- */

export async function DELETE(request) {
  try {
    const user = await requireAdmin();

    if (!user) {
      return jsonResponse(
        { success: false, message: "Unauthorized." },
        401
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return jsonResponse(
        {
          success: false,
          message: "Publication ID is required.",
        },
        400
      );
    }

    if (!mongoose.isValidObjectId(id)) {
      return jsonResponse(
        {
          success: false,
          message: "Invalid publication ID.",
        },
        400
      );
    }

    await connectDB();

    const publication = await Publication.findById(id);

    if (!publication) {
      return jsonResponse(
        {
          success: false,
          message: "Publication not found.",
        },
        404
      );
    }

    const slug = publication.slug;

    await publication.deleteOne();

    invalidatePublicationCaches(slug);

    return jsonResponse({
      success: true,
      message: "Publication deleted successfully.",
    });
  } catch (error) {
    console.error("Admin publications DELETE error:", error);

    return jsonResponse(
      {
        success: false,
        message: "Failed to delete publication.",
      },
      500
    );
  }
}
````


---

## File: app\api\admin\research\areas\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import ResearchArea from "@/models/ResearchArea";
import { getCurrentUser } from "@/lib/getCurrentUser";

const slugify = (value = "") =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const areas = await ResearchArea.find()
      .sort({ order: 1, createdAt: -1, _id: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(areas)),
    });
  } catch (error) {
    console.error("Admin research areas GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load research areas" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (typeof body.name !== "string" || !body.name.trim()) {
      return NextResponse.json(
        { success: false, message: "Research area name is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const slug = slugify(body.slug || body.name);

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "A valid slug is required" },
        { status: 400 }
      );
    }

    const area = await ResearchArea.create({
      name: body.name.trim(),
      slug,
      shortDescription: body.shortDescription ?? "",
      description: body.description ?? "",
      image: body.image ?? "",
      icon: body.icon ?? "",
      status: body.status ?? "active",
      isFeatured: body.isFeatured ?? false,
      order: body.order ?? 0,
    });

    revalidateTag("research-areas", "max");

    return NextResponse.json(
      {
        success: true,
        message: "Research area created successfully",
        data: area.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin research areas POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to create research area" },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\research\areas\[id]\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import ResearchArea from "@/models/ResearchArea";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "name",
  "slug",
  "shortDescription",
  "description",
  "image",
  "icon",
  "status",
  "isFeatured",
  "order",
];

const slugify = (value = "") =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function authorize() {
  return Boolean(await getCurrentUser());
}

function invalidId(id) {
  return !mongoose.isValidObjectId(id);
}

export async function PUT(request, { params }) {
  try {
    if (!(await authorize())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (invalidId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid research area ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    if (updateData.name !== undefined) {
      if (
        typeof updateData.name !== "string" ||
        !updateData.name.trim()
      ) {
        return NextResponse.json(
          { success: false, message: "Name cannot be empty" },
          { status: 400 }
        );
      }

      updateData.name = updateData.name.trim();
    }

    if (updateData.slug !== undefined) {
      updateData.slug = slugify(updateData.slug);

      if (!updateData.slug) {
        return NextResponse.json(
          { success: false, message: "A valid slug is required" },
          { status: 400 }
        );
      }
    }

    await connectDB();

    const area = await ResearchArea.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!area) {
      return NextResponse.json(
        { success: false, message: "Research area not found" },
        { status: 404 }
      );
    }

    revalidateTag("research-areas", "max");

    return NextResponse.json({
      success: true,
      message: "Research area updated successfully",
      data: area.toObject(),
    });
  } catch (error) {
    console.error("Admin research area PUT error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update research area" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await authorize())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (invalidId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid research area ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const area = await ResearchArea.findByIdAndDelete(id);

    if (!area) {
      return NextResponse.json(
        { success: false, message: "Research area not found" },
        { status: 404 }
      );
    }

    revalidateTag("research-areas", "max");

    return NextResponse.json({
      success: true,
      message: "Research area deleted successfully",
    });
  } catch (error) {
    console.error("Admin research area DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete research area" },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\research\projects\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import ResearchProject from "@/models/ResearchProjects";
import { getCurrentUser } from "@/lib/getCurrentUser";

const slugify = (value = "") =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const allowedFields = [
  "title",
  "slug",
  "shortDescription",
  "description",
  "researchArea",
  "principalInvestigator",
  "teamMembers",
  "fundingOrganization",
  "startDate",
  "endDate",
  "status",
  "image",
  "documentUrl",
  "projectUrl",
  "isFeatured",
  "order",
];

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const projects = await ResearchProject.find()
      .sort({ order: 1, createdAt: -1, _id: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(projects)),
    });
  } catch (error) {
    console.error("Admin research projects GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load research projects" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (typeof body.title !== "string" || !body.title.trim()) {
      return NextResponse.json(
        { success: false, message: "Project title is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const slug = slugify(body.slug || body.title);

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "A valid slug is required" },
        { status: 400 }
      );
    }

    const data = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        data[field] = body[field];
      }
    }

    data.title = body.title.trim();
    data.slug = slug;

    const project = await ResearchProject.create(data);

    revalidateTag("research-projects", "max");

    return NextResponse.json(
      {
        success: true,
        message: "Research project created successfully",
        data: project.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin research projects POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to create research project" },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\research\projects\[id]\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import ResearchProject from "@/models/ResearchProjects";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "title",
  "slug",
  "shortDescription",
  "description",
  "researchArea",
  "principalInvestigator",
  "teamMembers",
  "fundingOrganization",
  "startDate",
  "endDate",
  "status",
  "image",
  "documentUrl",
  "projectUrl",
  "isFeatured",
  "order",
];

const slugify = (value = "") =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function authorize() {
  return Boolean(await getCurrentUser());
}

export async function PUT(request, { params }) {
  try {
    if (!(await authorize())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid research project ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updateData = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    }

    if (updateData.title !== undefined) {
      if (
        typeof updateData.title !== "string" ||
        !updateData.title.trim()
      ) {
        return NextResponse.json(
          { success: false, message: "Project title cannot be empty" },
          { status: 400 }
        );
      }

      updateData.title = updateData.title.trim();
    }

    if (updateData.slug !== undefined) {
      updateData.slug = slugify(updateData.slug);

      if (!updateData.slug) {
        return NextResponse.json(
          { success: false, message: "A valid slug is required" },
          { status: 400 }
        );
      }
    }

    await connectDB();

    const project = await ResearchProject.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Research project not found" },
        { status: 404 }
      );
    }

    revalidateTag("research-projects", "max");

    return NextResponse.json({
      success: true,
      message: "Research project updated successfully",
      data: project.toObject(),
    });
  } catch (error) {
    console.error("Admin research project PUT error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This slug is already in use" },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update research project" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await authorize())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid research project ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const project = await ResearchProject.findByIdAndDelete(id);

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Research project not found" },
        { status: 404 }
      );
    }

    revalidateTag("research-projects", "max");

    return NextResponse.json({
      success: true,
      message: "Research project deleted successfully",
    });
  } catch (error) {
    console.error("Admin research project DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete research project" },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\settings\route.js

````text
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import SiteSettings from "@/models/SiteSettings";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    let settings = await SiteSettings.findOne().lean();

    if (!settings) {
      settings = await SiteSettings.create({});
      settings = settings.toObject();
    }

    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Admin settings GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load settings",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();

    let settings = await SiteSettings.findOne();

    if (!settings) {
      settings = new SiteSettings();
    }

    /*
     * Only accept fields that belong to SiteSettings.
     * This prevents arbitrary request fields from being saved.
     */
    const allowedFields = [
      "universityName",
      "departmentName",
      "facultyName",
      "logo",
      "favicon",
      "email",
      "phone",
      "address",
      "websiteUrl",
      "socialLinks",
      "footerDescription",
      "copyrightText",
      "seo",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        settings[field] = body[field];
      }
    }

    await settings.save();

    /*
     * Invalidate the cached public SiteSettings response.
     */
    revalidateTag("site-settings", "max");

    return NextResponse.json({
      success: true,
      message: "Site settings updated successfully",
      data: settings,
    });
  } catch (error) {
    console.error("Admin settings PUT error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update settings",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\student-projects\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";

import { connectDB } from "@/lib/db";
import StudentProject from "@/models/StudentProject";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "title",
  "slug",
  "image",
  "shortDescription",
  "description",
  "students",
  "supervisor",
  "category",
  "technologies",
  "projectUrl",
  "githubUrl",
  "year",
  "status",
  "isFeatured",
  "order",
];

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeRegex(value = "") {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pickAllowedFields(body) {
  const data = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  if (data.title !== undefined) {
    data.title = String(data.title).trim();
  }

  if (data.slug !== undefined) {
    data.slug = slugify(String(data.slug));
  }

  if (data.students !== undefined) {
    if (!Array.isArray(data.students)) {
      throw new Error("Students must be an array");
    }

    data.students = data.students.map((student) => ({
      name: String(student?.name ?? "").trim(),
      registrationNumber: String(
        student?.registrationNumber ?? ""
      ).trim(),
    }));
  }

  if (data.technologies !== undefined) {
    if (!Array.isArray(data.technologies)) {
      throw new Error("Technologies must be an array");
    }

    data.technologies = data.technologies
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  return data;
}

export async function GET(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const status = searchParams.get("status") || "";
    const year = searchParams.get("year");
    const featured = searchParams.get("featured");
    const page = Math.max(
      1,
      parseInt(searchParams.get("page") || "1", 10) || 1
    );
    const limit = Math.min(
      100,
      Math.max(
        1,
        parseInt(searchParams.get("limit") || "10", 10) || 10
      )
    );

    const filter = {};

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");

      filter.$or = [
        { title: regex },
        { slug: regex },
        { shortDescription: regex },
        { supervisor: regex },
        { category: regex },
        { "students.name": regex },
        { technologies: regex },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (["ongoing", "completed"].includes(status)) {
      filter.status = status;
    }

    if (year && Number.isInteger(Number(year))) {
      filter.year = Number(year);
    }

    if (featured === "true") {
      filter.isFeatured = true;
    } else if (featured === "false") {
      filter.isFeatured = false;
    }

    const [projects, total] = await Promise.all([
      StudentProject.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      StudentProject.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Admin student projects GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load student projects",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const data = pickAllowedFields(body);

    data.title = String(data.title || "").trim();

    if (!data.title) {
      return NextResponse.json(
        { success: false, message: "Project title is required" },
        { status: 400 }
      );
    }

    data.slug = slugify(data.slug || data.title);

    if (!data.slug) {
      return NextResponse.json(
        { success: false, message: "A valid project slug is required" },
        { status: 400 }
      );
    }

    if (
      data.year === undefined ||
      !Number.isInteger(Number(data.year)) ||
      Number(data.year) < 1900 ||
      Number(data.year) > 9999
    ) {
      return NextResponse.json(
        { success: false, message: "A valid project year is required" },
        { status: 400 }
      );
    }

    data.year = Number(data.year);

    if (
      data.students?.some((student) => !student.name)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Every student must have a name",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const existingProject = await StudentProject.findOne({
      slug: data.slug,
    }).lean();

    if (existingProject) {
      return NextResponse.json(
        {
          success: false,
          message: "A project with this slug already exists",
        },
        { status: 409 }
      );
    }

    const project = await StudentProject.create(data);

    revalidateTag("student-projects", "max");

    return NextResponse.json(
      {
        success: true,
        message: "Student project created successfully",
        data: project.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin student projects POST error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "A project with this slug already exists",
        },
        { status: 409 }
      );
    }

    if (error.name === "ValidationError" || error.message === "Students must be an array" || error.message === "Technologies must be an array") {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create student project",
      },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\student-projects\[id]\route.js

````text

import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import mongoose from "mongoose";

import { connectDB } from "@/lib/db";
import StudentProject from "@/models/StudentProject";
import { getCurrentUser } from "@/lib/getCurrentUser";

const allowedFields = [
  "title",
  "slug",
  "image",
  "shortDescription",
  "description",
  "students",
  "supervisor",
  "category",
  "technologies",
  "projectUrl",
  "githubUrl",
  "year",
  "status",
  "isFeatured",
  "order",
];

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function pickAllowedFields(body) {
  const data = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }

  if (data.title !== undefined) {
    data.title = String(data.title).trim();
  }

  if (data.slug !== undefined) {
    data.slug = slugify(String(data.slug));
  }

  if (data.students !== undefined) {
    if (!Array.isArray(data.students)) {
      throw new Error("Students must be an array");
    }

    data.students = data.students.map((student) => ({
      name: String(student?.name ?? "").trim(),
      registrationNumber: String(
        student?.registrationNumber ?? ""
      ).trim(),
    }));
  }

  if (data.technologies !== undefined) {
    if (!Array.isArray(data.technologies)) {
      throw new Error("Technologies must be an array");
    }

    data.technologies = data.technologies
      .map((item) => String(item).trim())
      .filter(Boolean);
  }

  return data;
}

function validateProjectData(data) {
  if (data.title !== undefined && !data.title) {
    return "Project title cannot be empty";
  }

  if (data.slug !== undefined && !data.slug) {
    return "Project slug cannot be empty";
  }

  if (
    data.year !== undefined &&
    (
      !Number.isInteger(Number(data.year)) ||
      Number(data.year) < 1900 ||
      Number(data.year) > 9999
    )
  ) {
    return "A valid project year is required";
  }

  if (
    data.students?.some((student) => !student.name)
  ) {
    return "Every student must have a name";
  }

  if (
    data.status !== undefined &&
    !["ongoing", "completed"].includes(data.status)
  ) {
    return "Invalid project status";
  }

  return null;
}

async function authorizeAndConnect() {
  const user = await getCurrentUser();

  if (!user) {
    return false;
  }

  await connectDB();
  return true;
}

export async function GET(request, { params }) {
  try {
    if (!(await authorizeAndConnect())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const project = await StudentProject.findById(id).lean();

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Admin student project GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load project" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    if (!(await authorizeAndConnect())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const data = pickAllowedFields(body);

    if (data.year !== undefined) {
      data.year = Number(data.year);
    }

    const validationError = validateProjectData(data);

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    const currentProject = await StudentProject.findById(id);

    if (!currentProject) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    if (data.slug !== undefined) {
      const duplicate = await StudentProject.findOne({
        slug: data.slug,
        _id: { $ne: id },
      }).lean();

      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            message: "A project with this slug already exists",
          },
          { status: 409 }
        );
      }
    }

    Object.assign(currentProject, data);
    await currentProject.save();

    revalidateTag("student-projects", "max");

    return NextResponse.json({
      success: true,
      message: "Student project updated successfully",
      data: currentProject.toObject(),
    });
  } catch (error) {
    console.error("Admin student project PUT error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "A project with this slug already exists",
        },
        { status: 409 }
      );
    }

    if (
      error.name === "ValidationError" ||
      error.message === "Students must be an array" ||
      error.message === "Technologies must be an array"
    ) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await authorizeAndConnect())) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid project ID" },
        { status: 400 }
      );
    }

    const project = await StudentProject.findByIdAndDelete(id);

    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    revalidateTag("student-projects", "max");

    return NextResponse.json({
      success: true,
      message: "Student project deleted successfully",
    });
  } catch (error) {
    console.error("Admin student project DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete project" },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\admin\upload\route.js

````text
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

import cloudinary from "@/lib/cloudinary";
import { getCurrentUser } from "@/lib/getCurrentUser";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "cs-department";

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No file provided",
        },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid file",
        },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: "Only JPG, PNG, WEBP and GIF images are allowed",
        },
        { status: 400 }
      );
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      return NextResponse.json(
        {
          success: false,
          message: "Image size must be less than 5MB",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `cs-department/${folder}`,
          public_id: uuidv4(),
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      uploadStream.end(buffer);
    });

    return NextResponse.json({
      success: true,
      message: "Image uploaded successfully",
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      },
    });
  } catch (error) {
    console.error("Cloudinary upload error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to upload image",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\admin\upload-file\route.js

````text
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import path from "node:path";

import cloudinary from "@/lib/cloudinary";
import { getCurrentUser } from "@/lib/getCurrentUser";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "documents";

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select a valid, non-empty file",
        },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "text/plain",
    ];

    const allowedExtensions = [
      ".pdf",
      ".doc",
      ".docx",
      ".xls",
      ".xlsx",
      ".ppt",
      ".pptx",
      ".txt",
    ];

    const extension = path.extname(file.name).toLowerCase();

    if (
      !allowedExtensions.includes(extension) ||
      !allowedTypes.includes(file.type)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Only PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX and TXT files are allowed",
        },
        { status: 400 }
      );
    }

    const maxSize = 20 * 1024 * 1024;

    if (file.size > maxSize) {
      return NextResponse.json(
        {
          success: false,
          message: "File size must be less than 20MB",
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Include the extension in the public ID for raw files.
    const publicId = `${uuidv4()}${extension}`;

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: `cs-department/${folder}`,
          public_id: publicId,
          resource_type: "raw",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else if (!result) {
            reject(new Error("Cloudinary returned no upload result"));
          } else {
            resolve(result);
          }
        }
      );

      uploadStream.end(buffer);
    });

    return NextResponse.json({
      success: true,
      message: "File uploaded successfully",
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        originalName: path.basename(file.name),
        format: result.format,
        size: file.size,
      },
    });
  } catch (error) {
    console.error("Cloudinary file upload error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to upload file",
      },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\auth\login\route.js

````text
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createToken } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request) {
  try {
    const body = await request.json();

    const email = body.email?.trim().toLowerCase();
    const password = body.password;

    if (!email || !password) {
      return Response.json(
        {
          success: false,
          message: "Email and password are required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });

    if (!user || !user.isActive) {
      return Response.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordMatch) {
      return Response.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = createToken(user._id.toString());

    const response = Response.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    response.headers.append(
      "Set-Cookie",
      [
        `admin_token=${token}`,
        "HttpOnly",
        "Path=/",
        "SameSite=Lax",
        "Max-Age=604800",
        process.env.NODE_ENV === "production" ? "Secure" : "",
      ]
        .filter(Boolean)
        .join("; ")
    );

    return response;
  } catch (error) {
    console.error("Login error:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\auth\logout\route.js

````text
export async function POST() {
    const response = Response.json({
      success: true,
      message: "Logged out successfully",
    });
  
    response.headers.append(
      "Set-Cookie",
      [
        "admin_token=",
        "HttpOnly",
        "Path=/",
        "SameSite=Lax",
        "Max-Age=0",
        process.env.NODE_ENV === "production" ? "Secure" : "",
      ]
        .filter(Boolean)
        .join("; ")
    );
  
    return response;
  }
````


---

## File: app\api\auth\me\route.js

````text
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return Response.json(
      {
        success: false,
        message: "Unauthorized",
      },
      { status: 401 }
    );
  }

  return Response.json({
    success: true,
    user,
  });
}
````


---

## File: app\api\faculty\route.js

````text

import { NextResponse } from "next/server";
import { getFaculty } from "@/lib/data/faculty";

export async function GET() {
  try {
    const faculty = await getFaculty();

    return NextResponse.json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    console.error("Faculty API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load faculty",
      },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\homepage\route.js

````text
import { NextResponse } from "next/server";
import { getDepartmentData } from "@/lib/data/homepage";

export async function GET() {
  try {
    const data = await getDepartmentData();

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Homepage API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load homepage data",
      },
      {
        status: 500,
      }
    );
  }
}
````


---

## File: app\api\laboratories\route.js

````text
import { NextResponse } from "next/server";
import { getLaboratories } from "@/lib/data/laboratories";

export async function GET() {
  try {
    const labs = await getLaboratories();
    return NextResponse.json({ success: true, data: labs });
  } catch (error) {
    console.error("Laboratories API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load laboratories" },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\programs\route.js

````text
import { NextResponse } from "next/server";
import { getPrograms } from "@/lib/data/programs";

export async function GET() {
  try {
    const programs = await getPrograms();

    return NextResponse.json({
      success: true,
      data: programs,
    });
  } catch (error) {
    console.error("Public programs GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load programs",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\programs\[slug]\route.js

````text
import { NextResponse } from "next/server";
import { getProgramBySlug } from "@/lib/data/programs";

export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    const program = await getProgramBySlug(slug);

    if (!program) {
      return NextResponse.json(
        {
          success: false,
          message: "Program not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: program,
    });
  } catch (error) {
    console.error("Public program GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load program",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\research\areas\route.js

````text

import { NextResponse } from "next/server";
import { getResearchAreas } from "@/lib/data/researchAreas";

export async function GET() {
  try {
    const areas = await getResearchAreas();

    return NextResponse.json({
      success: true,
      data: areas,
    });
  } catch (error) {
    console.error("Research areas API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load research areas",
      },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\research\projects\route.js

````text
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ResearchProject from "@/models/ResearchProjects";

export const dynamic = "force-dynamic";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function safePositiveInteger(value, fallback, maximum = 100) {
  const parsed = Number.parseInt(value, 10);

  if (!Number.isFinite(parsed) || parsed < 1) return fallback;

  return Math.min(parsed, maximum);
}

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = (searchParams.get("search") || "").trim();
    const status = (searchParams.get("status") || "all").trim().toLowerCase();
    const researchArea = (searchParams.get("researchArea") || "all").trim();
    const sort = (searchParams.get("sort") || "newest").trim().toLowerCase();

    const page = safePositiveInteger(searchParams.get("page"), 1);
    const limit = safePositiveInteger(searchParams.get("limit"), 9, 100);

    const filter = {};

    // Apply status only when a specific valid status is selected.
    const validStatuses = ["planned", "ongoing", "completed"];

    if (validStatuses.includes(status)) {
      filter.status = status;
    } else if (status !== "all") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid project status filter.",
        },
        { status: 400 }
      );
    }

    // researchArea is a STRING in the current schema, not an ObjectId.
    if (researchArea && researchArea.toLowerCase() !== "all") {
      filter.researchArea = {
        $regex: `^${escapeRegex(researchArea)}$`,
        $options: "i",
      };
    }

    if (search) {
      const searchRegex = {
        $regex: escapeRegex(search),
        $options: "i",
      };

      filter.$or = [
        { title: searchRegex },
        { shortDescription: searchRegex },
        { description: searchRegex },
        { researchArea: searchRegex },
        { principalInvestigator: searchRegex },
        { fundingOrganization: searchRegex },
        { teamMembers: searchRegex },
      ];
    }

    // Matches the server loader in lib/data/researchProjects.js
    let sortOption;

    switch (sort) {
      case "oldest":
        sortOption = { startDate: 1, createdAt: 1, _id: 1 };
        break;
      case "title":
        sortOption = { title: 1, _id: 1 };
        break;
      case "newest":
      default:
        sortOption = { startDate: -1, createdAt: -1, _id: -1 };
        break;
    }

    const total = await ResearchProject.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);
    const safePage = totalPages > 0 ? Math.min(page, totalPages) : 1;

    const projects = await ResearchProject.find(filter)
      .sort(sortOption)
      .skip((safePage - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({
      success: true,
      projects: JSON.parse(JSON.stringify(projects)),
      total,
      page: safePage,
      limit,
      totalPages,
    });
  } catch (error) {
    console.error("GET /api/research/projects failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load research projects.",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\api\research\publications\route.js

````text

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Publication from "@/models/Publication";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const noCacheHeaders = {
  "Cache-Control": "no-store, max-age=0",
};

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    // Read and normalize query parameters.
    const search = (searchParams.get("search") || "").trim();
    const type = (searchParams.get("type") || "").trim();
    const area = (searchParams.get("area") || "").trim();
    const year = (searchParams.get("year") || "").trim();
    const featured = (searchParams.get("featured") || "").trim();

    const requestedPage = Number.parseInt(
      searchParams.get("page") || "1",
      10
    );

    const requestedLimit = Number.parseInt(
      searchParams.get("limit") || "9",
      10
    );

    const page =
      Number.isFinite(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1;

    const limit =
      Number.isFinite(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 50)
        : 9;

    // Only published publications are visible on the public website.
    const baseFilter = { status: "published" };

    // Load filter options and the total published count.
    const [totalPublished, areas, yearResults, types] =
      await Promise.all([
        Publication.countDocuments(baseFilter),

        Publication.distinct("researchArea", {
          ...baseFilter,
          researchArea: { $nin: ["", null] },
        }),

        Publication.aggregate([
          {
            $match: {
              ...baseFilter,
              publicationDate: { $type: "date" },
            },
          },
          {
            $project: {
              year: { $year: "$publicationDate" },
            },
          },
          {
            $group: {
              _id: "$year",
            },
          },
          {
            $sort: { _id: -1 },
          },
        ]),

        Publication.distinct("publicationType", baseFilter),
      ]);

    const availableAreas = areas
      .filter((item) => typeof item === "string" && item.trim())
      .sort((a, b) => a.localeCompare(b));

    const availableYears = yearResults.map((item) => item._id);

    const availableTypes = types
      .filter((item) => typeof item === "string" && item.trim())
      .sort((a, b) => a.localeCompare(b));

    // Return an empty result if no published records exist.
    if (totalPublished === 0) {
      return NextResponse.json(
        {
          success: true,
          data: {
            publications: [],
            total: 0,
            page,
            limit,
            totalPages: 0,
            totalPublished: 0,
            areas: [],
            years: [],
            types: [],
          },
        },
        { headers: noCacheHeaders }
      );
    }

    // Start with the published-only filter.
    const filter = { ...baseFilter };

    // Search publication fields.
    if (search) {
      const safeSearch = escapeRegex(search);

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { abstract: { $regex: safeSearch, $options: "i" } },
        { authors: { $regex: safeSearch, $options: "i" } },
        { researchArea: { $regex: safeSearch, $options: "i" } },
        {
          journalOrConference: {
            $regex: safeSearch,
            $options: "i",
          },
        },
        { publisher: { $regex: safeSearch, $options: "i" } },
      ];
    }

    // "all", empty, or missing means no publication type filter.
    if (type && type !== "all") {
      filter.publicationType = type;
    }

    // "all", empty, or missing means no research area filter.
    if (area && area !== "all") {
      filter.researchArea = area;
    }

    // IMPORTANT:
    // featured=true means featured publications only.
    // featured=false or missing means ALL published publications.
    // Do not set isFeatured=false for an unchecked checkbox.
    if (featured === "true") {
      filter.isFeatured = true;
    }

    // Filter by year only when a valid four-digit year is supplied.
    if (/^\d{4}$/.test(year)) {
      const numericYear = Number(year);

      if (numericYear >= 1000 && numericYear <= 9999) {
        const start = new Date(
          `${numericYear}-01-01T00:00:00.000Z`
        );

        const end = new Date(
          `${numericYear + 1}-01-01T00:00:00.000Z`
        );

        filter.publicationDate = {
          $gte: start,
          $lt: end,
        };
      }
    }

    // Count matching records and fetch the requested page.
    const [publications, total] = await Promise.all([
      Publication.find(filter)
        .sort({
          isFeatured: -1,
          order: 1,
          publicationDate: -1,
          createdAt: -1,
        })
        .skip((page - 1) * limit)
        .limit(limit)
        .select(
          [
            "title",
            "slug",
            "authors",
            "publicationType",
            "journalOrConference",
            "publisher",
            "publicationDate",
            "abstract",
            "doi",
            "externalUrl",
            "pdfUrl",
            "researchArea",
            "isFeatured",
            "order",
          ].join(" ")
        )
        .lean(),

      Publication.countDocuments(filter),
    ]);

    // Serialize MongoDB documents for JSON.
    const serialized = publications.map((item) => ({
      ...item,
      _id: item._id.toString(),
      publicationDate: item.publicationDate
        ? new Date(item.publicationDate).toISOString()
        : null,
    }));

    return NextResponse.json(
      {
        success: true,
        data: {
          publications: serialized,
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          totalPublished,
          areas: availableAreas,
          years: availableYears,
          types: availableTypes,
        },
      },
      { headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("Publications API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch publications.",
        ...(process.env.NODE_ENV === "development"
          ? { error: error.message }
          : {}),
      },
      {
        status: 500,
        headers: noCacheHeaders,
      }
    );
  }
}

````


---

## File: app\api\site-settings\route.js

````text
import { NextResponse } from "next/server";
import { getSiteSettings } from "@/lib/data/site-settings";

export async function GET() {
  try {
    const settings = await getSiteSettings();

    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Site settings API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load site settings",
      },
      {
        status: 500,
      }
    );
  }
}
````


---

## File: app\api\student-projects\route.js

````text

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import StudentProject from "@/models/StudentProject";

export const dynamic = "force-dynamic";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = (searchParams.get("search") || "").trim();
    const yearParam = searchParams.get("year") || "all";
    const statusParam = searchParams.get("status") || "all";
    const sortParam = searchParams.get("sort") || "newest";

    const requestedPage = Number.parseInt(
      searchParams.get("page") || "1",
      10
    );
    const requestedLimit = Number.parseInt(
      searchParams.get("limit") || "9",
      10
    );

    const page = Number.isFinite(requestedPage)
      ? Math.max(1, requestedPage)
      : 1;

    // Cap page size to prevent unnecessarily large responses.
    const limit = Number.isFinite(requestedLimit)
      ? Math.min(24, Math.max(1, requestedLimit))
      : 9;

    const publicFilter = {
      status: { $in: ["ongoing", "completed"] },
    };

    const filter = { ...publicFilter };

    if (yearParam !== "all") {
      const year = Number(yearParam);

      if (!Number.isInteger(year) || year < 1900 || year > 2200) {
        return NextResponse.json(
          { message: "Invalid year." },
          { status: 400 }
        );
      }

      filter.year = year;
    }

    if (statusParam !== "all") {
      if (!["ongoing", "completed"].includes(statusParam)) {
        return NextResponse.json(
          { message: "Invalid status." },
          { status: 400 }
        );
      }

      filter.status = statusParam;
    }

    if (search) {
      // Escape special regex characters so user input is treated literally.
      const searchRegex = new RegExp(escapeRegex(search), "i");

      filter.$or = [
        { title: searchRegex },
        { slug: searchRegex },
        { shortDescription: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { supervisor: searchRegex },
        { "students.name": searchRegex },
        { "students.registrationNumber": searchRegex },
        { technologies: searchRegex },
      ];
    }

    let sort = { order: 1, year: -1, title: 1, _id: 1 };

    if (sortParam === "oldest") {
      sort = { year: 1, order: 1, title: 1, _id: 1 };
    } else if (sortParam === "title") {
      sort = { title: 1, _id: 1 };
    } else if (sortParam !== "newest") {
      return NextResponse.json(
        { message: "Invalid sort option." },
        { status: 400 }
      );
    }

    const [total, projects, yearValues] = await Promise.all([
      StudentProject.countDocuments(filter),

      StudentProject.find(filter)
        .select(
          "title slug image shortDescription description students supervisor category technologies projectUrl githubUrl year status isFeatured order"
        )
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      StudentProject.distinct("year", publicFilter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      projects: JSON.parse(JSON.stringify(projects)),
      total,
      page,
      limit,
      totalPages,
      years: yearValues
        .filter(
          (value) =>
            Number.isInteger(value) &&
            value >= 1900 &&
            value <= 2200
        )
        .sort((a, b) => b - a),
    });
  } catch (error) {
    console.error("Public student projects API error:", error);

    return NextResponse.json(
      { message: "Unable to load student projects." },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\student-projects\[slug]\route.js

````text

import { NextResponse } from "next/server";

import { connectDB } from "@/lib/db";
import StudentProject from "@/models/StudentProject";

export async function GET(request, { params }) {
  try {
    const { slug } = await params;

    if (!slug || typeof slug !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Project slug is required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const project = await StudentProject.findOne({
      slug: slug.toLowerCase().trim(),
    }).lean();

    if (!project) {
      return NextResponse.json(
        {
          success: false,
          message: "Project not found",
        },
        { status: 404 }
      );
    }

    console.log("🔥 DATABASE HIT: getStudentProjectBySlug")

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Public student project GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load project",
      },
      { status: 500 }
    );
  }
}

````


---

## File: app\api\test-db\route.js

````text
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    await connectDB();

    return Response.json({
      success: true,
      message: "MongoDB connected successfully",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    return Response.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
````


---

## File: app\globals.css

````text
@import "tailwindcss";

````


---

## File: app\layout.js

````text
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Computer Science Department",
  description: "Department of Computer Science",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
````


---

## File: app\not-found.js

````text
"use client";

import Link from "next/link";
import { GraduationCap, Home, ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-linear-to-b from-blue-50/50 via-white to-sky-50/40 font-sans relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/4 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full text-center relative z-10 bg-white/85 backdrop-blur-xl border border-blue-100 shadow-2xl rounded-3xl p-8 sm:p-12">
        {/* Glowing Icon Header */}
        <div className="mx-auto w-20 h-20 rounded-2xl bg-[#0c3559] text-amber-400 flex items-center justify-center shadow-lg border border-blue-800 mb-6 relative group">
          <div className="absolute inset-0 rounded-2xl bg-amber-400/20 blur-md opacity-0 group-hover:opacity-100 transition" />
          <SearchX size={36} className="relative z-10" />
        </div>

        {/* 404 Badge */}
        <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-900 font-mono text-xs font-bold tracking-widest uppercase border border-blue-200 mb-4">
          Error 404 • Page Not Found
        </span>

        {/* Title & Description */}
        <h1 className="text-3xl sm:text-4xl font-black text-[#0c3559] tracking-tight mb-3">
          Oops! Lost in Cyberspace
        </h1>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0c3559] text-white font-medium text-sm shadow-lg hover:bg-blue-900 transition tracking-wide"
          >
            <Home size={16} className="text-amber-400" />
            <span>Back to Home</span>
          </Link>

          <button
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                window.location.href = "/";
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium text-sm hover:bg-gray-200 transition border border-gray-200 tracking-wide cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Previous Page</span>
          </button>
        </div>

        {/* Footer University Tag */}
        <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-500">
          <GraduationCap size={16} className="text-[#0c3559]" />
          <span className="font-semibold text-blue-950">
            Department of Computer Science • MNSUAM
          </span>
        </div>
      </div>
    </div>
  );
}

````


---

## File: components\about\AboutFacilities.js

````text
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutFacilities({
  facilities,
}) {
  if (!facilities?.length) {
    return null;
  }

  const sortedFacilities = [...facilities].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">

        {/* Section Header with Motion */}
        <motion.div 
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
            Campus Resources
          </p>

          <h2 className="mt-2 text-2xl font-black text-blue-950 sm:text-3xl">
            Facilities
          </h2>
        </motion.div>

        {/* Grid Container with Staggered Children Animation */}
        <motion.div 
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {sortedFacilities.map((facility, index) => (
            <motion.article
              key={`${facility.title}-${index}`}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md"
            >
              {facility.image && (
                <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              )}

              <div className="p-6">
                <h3 className="text-lg font-black text-blue-950">
                  {facility.title}
                </h3>

                {facility.description && (
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {facility.description}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
````


---

## File: components\about\AboutHero.js

````text
"use client";

export default function AboutHero({ title }) {
  return (
    <section className="hero-section relative isolate overflow-hidden bg-blue-950 px-5 py-16 text-white sm:py-20">
      {/* Grid Texture */}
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

      {/* Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
      />

      {/* Amber Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
      />

      {/* Hero Content */}
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
            Who We Are
          </p>

          {/* Main Heading */}
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            {title || "About the Department"}
          </h1>

          {/* Supporting Text */}
          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Discover our academic journey, vision, mission, and commitment to
            excellence in computer science education, research, and innovation.
          </p>

          {/* Decorative Accent */}
          <div className="mt-6 h-1 w-16 rounded-full bg-amber-400" />
        </div>
      </div>
    </section>
  );
}
````


---

## File: components\about\AboutHistory.js

````text
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutHistory({ history }) {
  if (!history) {
    return null;
  }

  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 md:grid-cols-2 md:items-center md:py-20">
        
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ x: -30 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
            Our Background
          </p>

          <h2 className="mt-2 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
            {history.title || "History"}
          </h2>

          <div className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
            {history.content}
          </div>
        </motion.div>

        {/* Right Column: Image */}
        {history.image && (
          <motion.div
          initial={{ x: 30 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="relative aspect-4/3 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <Image
              src={history.image}
              alt={history.title || "Department history"}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition duration-500 hover:scale-105"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
````


---

## File: components\about\AboutIntroduction.js

````text
export default function AboutIntroduction({ content }) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Introduction
              </p>
  
              <h2 className="mt-2 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                About Our Department
              </h2>
            </div>
  
            <div className="text-sm leading-8 text-gray-600 sm:text-base">
              {content}
            </div>
          </div>
        </div>
      </section>
    );
  }
````


---

## File: components\about\AboutObjectives.js

````text
import {
    Target,
    CheckCircle2,
  } from "lucide-react";
  
  export default function AboutObjectives({ objectives }) {
    if (!objectives?.length) {
      return null;
    }
  
    return (
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">
          
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-950 text-amber-400">
                <Target size={20} />
              </div>
  
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                  Our Goals
                </p>
  
                <h2 className="mt-1 text-2xl font-black text-blue-950 sm:text-3xl">
                  Objectives
                </h2>
              </div>
            </div>
  
            <div className="mt-8 space-y-3">
              {objectives.map((objective, index) => (
                <div
                  key={`${objective}-${index}`}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-900"
                  />
  
                  <p className="text-sm leading-6 text-gray-600">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
````


---

## File: components\about\AboutScope.js

````text
export default function AboutScope({ scope }) {
    return (
      <section className="bg-[#0c3559] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Academic & Professional Reach
            </p>
  
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Scope of the Department
            </h2>
  
            <div className="mx-auto mt-6 h-1 w-14 rounded-full bg-amber-400" />
  
            <p className="mt-8 text-sm leading-8 text-blue-100 sm:text-base">
              {scope}
            </p>
          </div>
        </div>
      </section>
    );
  }
````


---

## File: components\about\AboutVisionMission.js

````text
export default function AboutVisionMission({
    vision,
    mission,
  }) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-20">
          
          <div className="mb-10 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              Our Direction
            </p>
  
            <h2 className="mt-2 text-2xl font-black text-blue-950 sm:text-3xl">
              Vision & Mission
            </h2>
          </div>
  
          <div className="grid gap-6 md:grid-cols-2">
            
            {vision && (
              <article className="rounded-2xl border border-blue-100 bg-blue-50/50 p-7">
                <h3 className="text-xl font-black text-blue-950">
                  Vision
                </h3>
  
                <div className="mt-4 text-sm leading-7 text-gray-600">
                  {vision}
                </div>
              </article>
            )}
  
            {mission && (
              <article className="rounded-2xl border border-amber-100 bg-amber-50/50 p-7">
                <h3 className="text-xl font-black text-blue-950">
                  Mission
                </h3>
  
                <div className="mt-4 text-sm leading-7 text-gray-600">
                  {mission}
                </div>
              </article>
            )}
  
          </div>
        </div>
      </section>
    );
  }
````


---

## File: components\admin\about\AboutEditor.js

````text

"use client";

import { useEffect, useState } from "react";
import {
  Save,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  GripVertical,
  FileText,
  History,
  Target,
  Building2,
  Eye,
  Compass,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "../media/ImageUploader";

const defaultData = {
  title: "About the Department",
  introduction: "",
  history: {
    title: "History",
    content: "",
    image: "",
  },
  vision: "",
  mission: "",
  objectives: [],
  scope: "",
  facilities: [],
  pageImage: "",
};

function SectionHeader({
  icon: Icon,
  title,
  description,
  open,
  onToggle,
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-4 bg-gray-50/50 px-6 py-4 text-left transition hover:bg-gray-50"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
          <Icon size={18} />
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold text-gray-900">
            {title}
          </h2>

          {description && (
            <p className="mt-0.5 text-xs text-gray-500">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-400 transition hover:text-gray-700">
        {open ? (
          <ChevronUp size={17} />
        ) : (
          <ChevronDown size={17} />
        )}
      </div>
    </button>
  );
}

function FieldLabel({ children, optional = false }) {
  return (
    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
      {children}

      {optional && (
        <span className="ml-1 font-normal text-gray-400">
          (optional)
        </span>
      )}
    </label>
  );
}

function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 5,
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
    />
  );
}

export default function AboutEditor() {
  const [formData, setFormData] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [openSections, setOpenSections] = useState({
    general: true,
    introduction: true,
    history: true,
    visionMission: true,
    objectives: true,
    scope: true,
    facilities: true,
  });

  useEffect(() => {
    loadAbout();
  }, []);

  async function loadAbout() {
    try {
      setLoading(true);

      const response = await fetch("/api/admin/about", {
        method: "GET",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || "Failed to load About page"
        );
      }

      const data = result.data || {};

      setFormData({
        title: data.title || "About the Department",
        introduction: data.introduction || "",

        history: {
          title: data.history?.title || "History",
          content: data.history?.content || "",
          image: data.history?.image || "",
        },

        vision: data.vision || "",
        mission: data.mission || "",

        objectives: Array.isArray(data.objectives)
          ? data.objectives
          : [],

        scope: data.scope || "",

        facilities: Array.isArray(data.facilities)
          ? [...data.facilities]
              .sort(
                (a, b) =>
                  (a.order || 0) - (b.order || 0)
              )
              .map((facility, index) => ({
                title: facility.title || "",
                description: facility.description || "",
                image: facility.image || "",
                order:
                  typeof facility.order === "number"
                    ? facility.order
                    : index,
              }))
          : [],

        pageImage: data.pageImage || "",
      });
    } catch (error) {
      console.error("Load about page error:", error);

      toast.error(
        error.message || "Failed to load About page"
      );
    } finally {
      setLoading(false);
    }
  }

  function toggleSection(section) {
    setOpenSections((previous) => ({
      ...previous,
      [section]: !previous[section],
    }));
  }

  function updateField(field, value) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function updateHistory(field, value) {
    setFormData((previous) => ({
      ...previous,
      history: {
        ...previous.history,
        [field]: value,
      },
    }));
  }

  function addObjective() {
    setFormData((previous) => ({
      ...previous,
      objectives: [...previous.objectives, ""],
    }));
  }

  function updateObjective(index, value) {
    setFormData((previous) => {
      const objectives = [...previous.objectives];
      objectives[index] = value;

      return {
        ...previous,
        objectives,
      };
    });
  }

  function removeObjective(index) {
    setFormData((previous) => ({
      ...previous,
      objectives: previous.objectives.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  }

  function addFacility() {
    setFormData((previous) => ({
      ...previous,
      facilities: [
        ...previous.facilities,
        {
          title: "",
          description: "",
          image: "",
          order: previous.facilities.length,
        },
      ],
    }));
  }

  function updateFacility(index, field, value) {
    setFormData((previous) => {
      const facilities = [...previous.facilities];

      facilities[index] = {
        ...facilities[index],
        [field]: value,
      };

      return {
        ...previous,
        facilities,
      };
    });
  }

  function removeFacility(index) {
    setFormData((previous) => ({
      ...previous,
      facilities: previous.facilities
        .filter((_, itemIndex) => itemIndex !== index)
        .map((facility, itemIndex) => ({
          ...facility,
          order: itemIndex,
        })),
    }));
  }

  function moveFacility(index, direction) {
    setFormData((previous) => {
      const facilities = [...previous.facilities];

      const targetIndex =
        direction === "up" ? index - 1 : index + 1;

      if (
        targetIndex < 0 ||
        targetIndex >= facilities.length
      ) {
        return previous;
      }

      [
        facilities[index],
        facilities[targetIndex],
      ] = [
        facilities[targetIndex],
        facilities[index],
      ];

      return {
        ...previous,
        facilities: facilities.map(
          (facility, itemIndex) => ({
            ...facility,
            order: itemIndex,
          })
        ),
      };
    });
  }

  async function handleSave(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Page title is required.");
      return;
    }

    const objectives = formData.objectives
      .map((objective) => objective.trim())
      .filter(Boolean);

    const facilities = formData.facilities
      .map((facility, index) => ({
        title: facility.title?.trim() || "",
        description: facility.description?.trim() || "",
        image: facility.image?.trim() || "",
        order: index,
      }))
      .filter((facility) => facility.title);

    const payload = {
      title: formData.title.trim(),
      introduction: formData.introduction.trim(),

      history: {
        title: formData.history.title?.trim() || "History",
        content: formData.history.content?.trim() || "",
        image: formData.history.image?.trim() || "",
      },

      vision: formData.vision.trim(),
      mission: formData.mission.trim(),
      objectives,
      scope: formData.scope.trim(),
      facilities,
      pageImage: formData.pageImage.trim(),
    };

    try {
      setSaving(true);

      const response = await fetch("/api/admin/about", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || "Failed to save About page"
        );
      }

      const saved = result.data || {};

      setFormData({
        title: saved.title || payload.title,
        introduction:
          saved.introduction || payload.introduction,

        history: {
          title:
            saved.history?.title || payload.history.title,
          content:
            saved.history?.content || payload.history.content,
          image:
            saved.history?.image || payload.history.image,
        },

        vision: saved.vision ?? payload.vision,
        mission: saved.mission ?? payload.mission,

        objectives: Array.isArray(saved.objectives)
          ? saved.objectives
          : objectives,

        scope: saved.scope ?? payload.scope,

        facilities: Array.isArray(saved.facilities)
          ? [...saved.facilities].sort(
              (a, b) =>
                (a.order || 0) - (b.order || 0)
            )
          : facilities,

        pageImage: saved.pageImage ?? payload.pageImage,
      });

      toast.success("About page updated successfully.");
    } catch (error) {
      console.error("Save about page error:", error);

      toast.error(
        error.message || "Failed to save About page."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl pb-12">
        <div className="flex min-h-100 items-center justify-center">
          <div className="w-full rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xs">
            <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

            <p className="text-sm font-medium text-gray-600">
              Loading About page settings...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="mx-auto max-w-5xl space-y-6 pb-12"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-xl font-bold tracking-tight text-gray-900">
            About Page Management
          </h1>

          <p className="mt-0.5 text-xs text-gray-500">
            Manage the content and sections displayed on the
            public About Department page.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={16} />
          {saving ? "Saving Changes..." : "Save Changes"}
        </button>
      </div>

      <div className="space-y-6">
        {/* General */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={FileText}
            title="General"
            description="Page title and main page image"
            open={openSections.general}
            onToggle={() => toggleSection("general")}
          />

          {openSections.general && (
            <div className="border-t border-gray-100 p-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <FieldLabel>Page Title</FieldLabel>

                  <TextInput
                    value={formData.title}
                    onChange={(value) =>
                      updateField("title", value)
                    }
                    placeholder="About the Department"
                  />
                </div>

                <ImageUploader
                  value={formData.pageImage}
                  onChange={(value) =>
                    updateField("pageImage", value)
                  }
                  folder="about/page"
                  label="Page Image"
                  description="Used as the main About page hero image."
                  aspect="aspect-[16/7]"
                />
              </div>
            </div>
          )}
        </section>

        {/* Introduction */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={FileText}
            title="Introduction"
            description="Main introductory content"
            open={openSections.introduction}
            onToggle={() => toggleSection("introduction")}
          />

          {openSections.introduction && (
            <div className="border-t border-gray-100 p-6">
              <FieldLabel>Introduction</FieldLabel>

              <TextArea
                value={formData.introduction}
                onChange={(value) =>
                  updateField("introduction", value)
                }
                placeholder="Write an introduction to the department..."
                rows={8}
              />

              <p className="mt-2 text-xs text-gray-400">
                This content appears near the beginning of the
                public About page.
              </p>
            </div>
          )}
        </section>

        {/* History */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={History}
            title="History"
            description="Department history and supporting image"
            open={openSections.history}
            onToggle={() => toggleSection("history")}
          />

          {openSections.history && (
            <div className="space-y-5 border-t border-gray-100 p-6">
              <div>
                <FieldLabel>Section Title</FieldLabel>

                <TextInput
                  value={formData.history.title}
                  onChange={(value) =>
                    updateHistory("title", value)
                  }
                  placeholder="History"
                />
              </div>

              <div>
                <FieldLabel>History Content</FieldLabel>

                <TextArea
                  value={formData.history.content}
                  onChange={(value) =>
                    updateHistory("content", value)
                  }
                  placeholder="Describe the history of the department..."
                  rows={10}
                />
              </div>

              <div className="max-w-md">
                <ImageUploader
                  value={formData.history.image}
                  onChange={(value) =>
                    updateHistory("image", value)
                  }
                  folder="about/history"
                  label="History Image"
                  description="Optional image displayed alongside the history."
                  aspect="aspect-[4/3]"
                />
              </div>
            </div>
          )}
        </section>

        {/* Vision & Mission */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={Compass}
            title="Vision & Mission"
            description="Department vision and mission"
            open={openSections.visionMission}
            onToggle={() => toggleSection("visionMission")}
          />

          {openSections.visionMission && (
            <div className="grid gap-5 border-t border-gray-100 p-6 md:grid-cols-2">
              <div>
                <FieldLabel>Vision</FieldLabel>

                <TextArea
                  value={formData.vision}
                  onChange={(value) =>
                    updateField("vision", value)
                  }
                  placeholder="Describe the department's vision..."
                  rows={8}
                />
              </div>

              <div>
                <FieldLabel>Mission</FieldLabel>

                <TextArea
                  value={formData.mission}
                  onChange={(value) =>
                    updateField("mission", value)
                  }
                  placeholder="Describe the department's mission..."
                  rows={8}
                />
              </div>
            </div>
          )}
        </section>

        {/* Objectives */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={Target}
            title="Objectives"
            description="Manage department objectives"
            open={openSections.objectives}
            onToggle={() => toggleSection("objectives")}
          />

          {openSections.objectives && (
            <div className="border-t border-gray-100 p-6">
              <div className="space-y-3">
                {formData.objectives.length === 0 && (
                  <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-8 text-center">
                    <Target
                      size={28}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-2 text-sm font-medium text-gray-500">
                      No objectives added yet.
                    </p>
                  </div>
                )}

                {formData.objectives.map((objective, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-4"
                  >
                    <div className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-gray-600 ring-1 ring-gray-200">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-1.5 text-xs font-semibold text-gray-700">
                        Objective {index + 1}
                      </p>

                      <textarea
                        value={objective}
                        onChange={(event) =>
                          updateObjective(index, event.target.value)
                        }
                        rows={2}
                        placeholder="Enter objective..."
                        className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm leading-relaxed outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      title="Remove objective"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addObjective}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Plus size={15} />
                Add Objective
              </button>
            </div>
          )}
        </section>

        {/* Scope */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={Eye}
            title="Scope"
            description="Department scope and academic reach"
            open={openSections.scope}
            onToggle={() => toggleSection("scope")}
          />

          {openSections.scope && (
            <div className="border-t border-gray-100 p-6">
              <FieldLabel>Scope</FieldLabel>

              <TextArea
                value={formData.scope}
                onChange={(value) =>
                  updateField("scope", value)
                }
                placeholder="Describe the scope of the department..."
                rows={8}
              />
            </div>
          )}
        </section>

        {/* Facilities */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <SectionHeader
            icon={Building2}
            title="Facilities"
            description="Manage department facilities and resources"
            open={openSections.facilities}
            onToggle={() => toggleSection("facilities")}
          />

          {openSections.facilities && (
            <div className="border-t border-gray-100 p-6">
              <div className="space-y-4">
                {formData.facilities.length === 0 && (
                  <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-10 text-center">
                    <Building2
                      size={30}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-2 text-sm font-medium text-gray-600">
                      No facilities added yet.
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Add facilities such as laboratories,
                      libraries, classrooms, or research centers.
                    </p>
                  </div>
                )}

                {formData.facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                  >
                    {/* Facility Header */}
                    <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/50 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-xs font-bold text-blue-700">
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            Facility {index + 1}
                          </h3>

                          <p className="text-xs text-gray-500">
                            Manage facility details and image
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveFacility(index, "up")}
                          disabled={index === 0}
                          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-500 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                          title="Move up"
                        >
                          <ChevronUp size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => moveFacility(index, "down")}
                          disabled={
                            index === formData.facilities.length - 1
                          }
                          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-500 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                          title="Move down"
                        >
                          <ChevronDown size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFacility(index)}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                          title="Remove facility"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-2">
                      <div>
                        <FieldLabel>Facility Title</FieldLabel>

                        <TextInput
                          value={facility.title}
                          onChange={(value) =>
                            updateFacility(index, "title", value)
                          }
                          placeholder="e.g. Software Engineering Lab"
                        />
                      </div>

                      <ImageUploader
                        value={facility.image}
                        onChange={(value) =>
                          updateFacility(index, "image", value)
                        }
                        folder="about/facilities"
                        label="Facility Image"
                        aspect="aspect-[16/10]"
                      />

                      <div className="lg:col-span-2">
                        <FieldLabel>Description</FieldLabel>

                        <TextArea
                          value={facility.description}
                          onChange={(value) =>
                            updateFacility(
                              index,
                              "description",
                              value
                            )
                          }
                          placeholder="Describe this facility..."
                          rows={5}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addFacility}
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Plus size={15} />
                Add Facility
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Bottom Save Bar */}
      <div className=" bottom-0 z-20 mt-6 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-sm backdrop-blur sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="hidden text-xs text-gray-500 sm:block">
            Changes are saved to the public About page.
          </p>

          <button
            type="submit"
            disabled={saving}
            className="ml-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </div>
    </form>
  );
}

````


---

## File: components\admin\AdminShell.js

````text
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Home,
  Info,
  Settings,
  Users,
  GraduationCap,
  FolderKanban,
  Trophy,
  FlaskConical,
  Search,
  BookOpen,
  Building2,
  Newspaper,
  CalendarDays,
  Bell,
  Images,
  Mail,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ShieldAlert,
  Activity,
} from "lucide-react";
import { toast } from "sonner";

const navigation = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Website",
    items: [
      {
        label: "Homepage",
        href: "/admin/homepage",
        icon: Home,
      },
      {
        label: "About Department",
        href: "/admin/about",
        icon: Info,
      },
      {
        label: "Site Settings",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
  {
    title: "Academic",
    items: [
      {
        label: "Faculty",
        href: "/admin/faculty",
        icon: Users,
      },
      {
        label: "Programs",
        href: "/admin/programs",
        icon: GraduationCap,
      },
      {
        label: "Student Projects",
        href: "/admin/projects",
        icon: FolderKanban,
      },
    ],
  },
  {
    title: "Research",
    items: [
      {
        label: "Research Areas",
        href: "/admin/research/areas",
        icon: Search,
      },
      {
        label: "Research Projects",
        href: "/admin/research/projects",
        icon: FlaskConical,
      },
      {
        label: "Publications",
        href: "/admin/publications",
        icon: BookOpen,
      },
      {
        label: "Laboratories",
        href: "/admin/laboratories",
        icon: Building2,
      },
    ],
  },
  {
    title: "Content",
    items: [
      {
        label: "Achievements",
        href: "/admin/achievements",
        icon: Trophy,
      },
      {
        label: "News",
        href: "/admin/news",
        icon: Newspaper,
      },
      {
        label: "Events",
        href: "/admin/events",
        icon: CalendarDays,
      },
      {
        label: "Notices",
        href: "/admin/notices",
        icon: Bell,
      },
      {
        label: "Gallery",
        href: "/admin/gallery",
        icon: Images,
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        label: "Messages",
        href: "/admin/messages",
        icon: Mail,
      },
    ],
  },
];

export default function AdminShell({ children, user }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  // Enterprise version & environment configuration
  const appVersion = process.env.NEXT_PUBLIC_VERSION || "1.0.0";
  const nodeEnv = process.env.NODE_ENV || "development";

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Logout failed");
        return;
      }

      toast.success("Logged out successfully");

      router.push("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Something went wrong");
    }
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }

        .animate-pulse-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
      `}</style>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-5 bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600">
              <ShieldAlert size={18} />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-gray-900 font-sans">
                CS Department
              </h1>
              <p className="text-[11px] text-gray-500">Admin Console</p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 custom-scrollbar">
          <div className="space-y-6">
            {navigation.map((section) => {
              if (section.href) {
                const Icon = section.icon;
                const active = pathname === section.href;

                return (
                  <Link
                    key={section.href}
                    href={section.href}
                    onClick={closeSidebar}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-100"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon size={18} />
                    {section.label}
                  </Link>
                );
              }

              return (
                <div key={section.title}>
                  <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                    {section.title}
                  </p>

                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeSidebar}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                            active
                              ? "bg-blue-600 font-semibold text-white shadow-sm shadow-blue-100"
                              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                          }`}
                        >
                          <Icon size={17} />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {user?.role === "super_admin" && (
              <div>
                <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                  System
                </p>

                <Link
                  href="/admin/users"
                  onClick={closeSidebar}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                    pathname.startsWith("/admin/users")
                      ? "bg-blue-600 font-semibold text-white shadow-sm shadow-blue-100"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <Users size={17} />
                  Users
                </Link>
              </div>
            )}
          </div>
        </nav>

        <div className="shrink-0 border-t border-gray-200 p-3 bg-gray-50/50">
          <div className="mb-3 rounded-lg bg-white border border-gray-200 p-3 shadow-xs">
            <p className="truncate text-xs font-semibold text-gray-900">
              {user?.name}
            </p>

            <p className="truncate text-[11px] text-gray-500 mt-0.5">
              {user?.email}
            </p>

            <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wide bg-blue-50 text-blue-700 border border-blue-100">
              {user?.role?.replace("_", " ")}
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700"
          >
            <LogOut size={17} />
            Logout Session
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-md px-4 lg:px-6 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-gray-900 font-sans uppercase tracking-wider flex items-center gap-2">
                Management Dashboard
              </h2>
            </div>
          </div>

          {/* Enterprise System Badge & Status (Modern Look) */}
          <div className="hidden md:flex items-center gap-3 bg-gray-100/80 border border-gray-200/80 px-3 py-1.5 rounded-full shadow-inner">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-mono font-medium text-gray-700 capitalize">
                {nodeEnv}
              </span>
            </div>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-600">
              <Activity size={12} className="animate-pulse-glow" />
              <span>v{appVersion}</span>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 hover:bg-gray-100 transition"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-inner">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-gray-900">
                  {user?.name}
                </p>
                <p className="text-[10px] font-mono text-gray-500 uppercase">
                  {user?.role?.replace("_", " ")}
                </p>
              </div>

              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white p-1.5 shadow-lg">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition"
                >
                  <LogOut size={15} />
                  Logout Session
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="p-4 lg:p-8 flex-1 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
````


---

## File: components\admin\faculty\FacultyForm.js

````text

"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Save,
  X,
  ChevronDown,
  Search,
  BookOpen,
  FolderKanban,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "../media/ImageUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Lecturer",
  "Research Officer",
  "Visiting Faculty",
  "Lab Engineer",
  "Lab Instructor",
  "Teaching Assistant",
  "Other",
];

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100";

const emptyPublication = () => ({
  title: "",
  authors: "",
  journal: "",
  year: "",
  doi: "",
  url: "",
  type: "Journal Article",
});

const emptyProject = () => ({
  title: "",
  description: "",
  role: "",
  fundingAgency: "",
  startYear: "",
  endYear: "",
  status: "Ongoing",
  url: "",
});

const emptyBook = () => ({
  title: "",
  authors: "",
  publisher: "",
  year: "",
  isbn: "",
  url: "",
  type: "Book",
});

const asArray = (value) => (Array.isArray(value) ? value : []);

function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function yearValue(value) {
  if (value === "" || value == null) return null;

  const year = Number(value);

  return Number.isInteger(year) && year >= 1000 && year <= 3000
    ? year
    : null;
}

function normalizeFaculty(faculty) {
  const data =
    faculty && typeof faculty === "object" && !Array.isArray(faculty)
      ? faculty
      : {};

  return {
    name: "",
    slug: "",
    designation: "Lecturer",
    qualification: "",
    specialization: "",
    researchInterests: [],
    email: "",
    phone: "",
    image: "",
    bio: "",
    office: "",
    publications: [],
    researchProjects: [],
    books: [],
    isHOD: false,
    isFeatured: false,
    status: "active",
    order: 0,
    ...data,

    researchInterests: asArray(data.researchInterests).filter(
      (item) => typeof item === "string"
    ),

    publications: asArray(data.publications)
      .filter(
        (item) =>
          item && typeof item === "object" && !Array.isArray(item)
      )
      .map((item) => ({
        ...emptyPublication(),
        ...item,
        year: item.year ?? "",
      })),

    researchProjects: asArray(data.researchProjects)
      .filter(
        (item) =>
          item && typeof item === "object" && !Array.isArray(item)
      )
      .map((item) => ({
        ...emptyProject(),
        ...item,
        startYear: item.startYear ?? "",
        endYear: item.endYear ?? "",
      })),

    books: asArray(data.books)
      .filter(
        (item) =>
          item && typeof item === "object" && !Array.isArray(item)
      )
      .map((item) => ({
        ...emptyBook(),
        ...item,
        year: item.year ?? "",
      })),
  };
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}
      </span>
      {children}
    </label>
  );
}

function TextInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) {
  return (
    <Field label={label}>
      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </Field>
  );
}

function TextArea({ label, value, onChange, placeholder = "" }) {
  return (
    <Field label={label}>
      <textarea
        rows={3}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`${inputClass} resize-y`}
      />
    </Field>
  );
}

function SelectInput({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      >
        {asArray(options).map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function Section({
  title,
  description,
  onAdd,
  addLabel,
  children,
  count,
  defaultOpen = true,
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
              open
                ? "bg-blue-950 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            <ChevronDown
              size={17}
              className={`transition-transform ${
                open ? "" : "-rotate-90"
              }`}
            />
          </span>

          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-gray-900">
              {title}

              {typeof count === "number" && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">
                  {count}
                </span>
              )}
            </span>

            {description && (
              <span className="mt-1 block text-xs leading-5 text-gray-500">
                {description}
              </span>
            )}
          </span>
        </button>

        {onAdd && (
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              onAdd();
            }}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-blue-950 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-900 sm:self-center"
          >
            <Plus size={14} />
            {addLabel || "Add item"}
          </button>
        )}
      </div>

      {open && (
        <div className="space-y-4 p-4 sm:p-5">{children}</div>
      )}
    </section>
  );
}

function RemoveButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
    >
      <Trash2 size={14} />
      Remove
    </button>
  );
}

function EntryCard({
  title,
  subtitle,
  number,
  icon: Icon,
  children,
  onRemove,
  defaultOpen = false,
}) {
  return (
    <details
      key={number}
      open={defaultOpen || undefined}
      className="group overflow-hidden rounded-xl border border-gray-200 bg-white"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5 transition hover:bg-gray-50 sm:p-4 [&::-webkit-details-marker]:hidden">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-950">
          <Icon size={18} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-gray-900">
            {title || `${number}`}
          </span>

          <span className="mt-1 block truncate text-xs text-gray-500">
            {subtitle || "Complete the details below"}
          </span>
        </span>

        <span className="hidden text-xs font-medium text-blue-800 sm:block">
          Edit
        </span>

        <ChevronDown
          size={17}
          className="shrink-0 text-gray-500 transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="space-y-4 border-t border-gray-100 bg-gray-50/60 p-3.5 sm:p-4">
        <div className="flex justify-end">
          {onRemove && onRemove}
        </div>

        {children}
      </div>
    </details>
  );
}

export default function FacultyForm({ faculty, onSaved, onCancel }) {
  const [form, setForm] = useState(() => normalizeFaculty(faculty));
  const [interestInput, setInterestInput] = useState("");
  const [publicationSearch, setPublicationSearch] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(normalizeFaculty(faculty));
    setInterestInput("");
    setPublicationSearch("");
  }, [faculty]);

  function update(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function updateEntry(field, index, key, value) {
    setForm((previous) => {
      const entries = asArray(previous[field]);

      return {
        ...previous,
        [field]: entries.map((entry, i) =>
          i === index ? { ...entry, [key]: value } : entry
        ),
      };
    });
  }

  function addInterest() {
    const value = interestInput.trim();

    if (!value) return;

    const interests = asArray(form.researchInterests);

    if (
      interests.some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      toast.error("This research interest already exists.");
      return;
    }

    update("researchInterests", [...interests, value]);
    setInterestInput("");
  }

  function validateEntries(entries, label) {
    for (const item of asArray(entries)) {
      if (!item.title?.trim()) {
        throw new Error(
          `${label} titles are required. Fill in or remove blank entries.`
        );
      }
    }
  }

  async function submit(event) {
    event.preventDefault();

    if (saving) return;

    if (!form.name?.trim()) {
      toast.error("Faculty name is required.");
      return;
    }

    try {
      const publications = asArray(form.publications);
      const projects = asArray(form.researchProjects);
      const books = asArray(form.books);
      const interests = asArray(form.researchInterests);

      validateEntries(publications, "Publication");
      validateEntries(projects, "Project");
      validateEntries(books, "Book");

      for (const project of projects) {
        if (
          project.startYear &&
          project.endYear &&
          Number(project.startYear) > Number(project.endYear)
        ) {
          throw new Error(
            "A project's start year cannot be later than its end year."
          );
        }
      }

      const payload = {
        ...form,
        name: form.name.trim(),
        slug: slugify(form.slug || form.name),
        email: (form.email || "").trim().toLowerCase(),
        phone: (form.phone || "").trim(),
        order: Number(form.order) || 0,

        researchInterests: interests
          .map((item) => item.trim())
          .filter(Boolean),

        publications: publications.map((item) => ({
          ...item,
          title: item.title.trim(),
          year: yearValue(item.year),
        })),

        researchProjects: projects.map((item) => ({
          ...item,
          title: item.title.trim(),
          startYear: yearValue(item.startYear),
          endYear: yearValue(item.endYear),
        })),

        books: books.map((item) => ({
          ...item,
          title: item.title.trim(),
          year: yearValue(item.year),
        })),
      };

      setSaving(true);

      const editing = Boolean(faculty?._id);

      const response = await fetch(
        editing
          ? `/api/admin/faculty/${faculty._id}`
          : "/api/admin/faculty",
        {
          method: editing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error(
          "The server returned an invalid response. Please check your API route."
        );
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || "Failed to save faculty profile."
        );
      }

      toast.success(
        editing
          ? "Faculty profile updated."
          : "Faculty profile created."
      );

      if (typeof onSaved === "function") {
        onSaved(result.data);
      }
    } catch (error) {
      console.error("Faculty form submission error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save faculty profile."
      );
    } finally {
      setSaving(false);
    }
  }

  const interests = asArray(form.researchInterests);
  const publications = asArray(form.publications);
  const projects = asArray(form.researchProjects);
  const books = asArray(form.books);

  const filteredPublications = useMemo(() => {
    const query = publicationSearch.trim().toLowerCase();

    if (!query) {
      return publications.map((item, index) => ({ item, index }));
    }

    return publications
      .map((item, index) => ({ item, index }))
      .filter(({ item }) =>
        [
          item.title,
          item.authors,
          item.journal,
          item.year,
          item.doi,
          item.type,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(query)
          )
      );
  }, [publications, publicationSearch]);

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            {faculty?._id ? "Edit Faculty Profile" : "Add Faculty Member"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage profile details, academic work, and publication records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-600">
          <span className="rounded-full bg-gray-100 px-3 py-1.5">
            {publications.length} publications
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1.5">
            {projects.length} projects
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1.5">
            {books.length} books
          </span>
        </div>
      </div>

      <Section
        title="Basic Information"
        description="Name, designation, qualification, and profile image."
      >
        <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
          <ImageUploader
            value={form.image || ""}
            onChange={(value) => update("image", value)}
            folder="faculty"
            label="Profile Image"
            description="Use a clear professional portrait."
            aspect="aspect-[3/4]"
          />

          <div className="grid content-start gap-4 sm:grid-cols-2">
            <TextInput
              label="Full name"
              value={form.name}
              onChange={(value) => update("name", value)}
              placeholder="Dr. Ahmed Khan"
            />

            <TextInput
              label="Profile slug"
              value={form.slug}
              onChange={(value) => update("slug", slugify(value))}
              placeholder="dr-ahmed-khan"
            />

            <SelectInput
              label="Designation"
              value={form.designation}
              onChange={(value) => update("designation", value)}
              options={DESIGNATIONS}
            />

            <TextInput
              label="Qualification"
              value={form.qualification}
              onChange={(value) => update("qualification", value)}
              placeholder="PhD in Computer Science"
            />

            <div className="sm:col-span-2">
              <TextInput
                label="Expertise / specialization"
                value={form.specialization}
                onChange={(value) => update("specialization", value)}
                placeholder="Machine Learning, Computer Vision"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Research Interests"
        description="Add individual topics and remove them when needed."
        count={interests.length}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={interestInput}
            onChange={(event) => setInterestInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addInterest();
              }
            }}
            placeholder="e.g. Deep Learning"
            className={inputClass}
          />

          <button
            type="button"
            onClick={addInterest}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
          >
            <Plus size={15} />
            Add interest
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {interests.map((interest, index) => (
            <span
              key={`${interest}-${index}`}
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-medium text-blue-950"
            >
              {interest}

              <button
                type="button"
                onClick={() =>
                  update(
                    "researchInterests",
                    interests.filter((_, i) => i !== index)
                  )
                }
                aria-label={`Remove ${interest}`}
                className="rounded-full p-0.5 hover:bg-blue-100"
              >
                <X size={13} />
              </button>
            </span>
          ))}
        </div>

        {interests.length === 0 && (
          <p className="text-sm text-gray-500">
            No research interests added yet.
          </p>
        )}
      </Section>

      <Section
        title="Publications"
        description="Search and edit journal articles, conference papers, and book chapters."
        count={publications.length}
        defaultOpen={false}
        onAdd={() =>
          update("publications", [...publications, emptyPublication()])
        }
        addLabel="Add publication"
      >
        {publications.length > 0 && (
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={publicationSearch}
              onChange={(event) =>
                setPublicationSearch(event.target.value)
              }
              placeholder="Search title, author, journal, year..."
              className={`${inputClass} pl-9`}
            />
            {publicationSearch && (
              <p className="mt-2 text-xs text-gray-500">
                Showing {filteredPublications.length} of{" "}
                {publications.length} publications
              </p>
            )}
          </div>
        )}

        {filteredPublications.map(({ item, index }) => (
          <EntryCard
            key={item._id || `publication-${index}`}
            number={`Publication ${index + 1}`}
            title={item.title}
            subtitle={[item.authors, item.journal, item.year]
              .filter(Boolean)
              .join(" · ")}
            icon={FileText}
            onRemove={
              <RemoveButton
                onClick={() =>
                  update(
                    "publications",
                    publications.filter((_, i) => i !== index)
                  )
                }
              />
            }
          >
            <TextInput
              label="Title"
              value={item.title}
              onChange={(value) =>
                updateEntry("publications", index, "title", value)
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Authors"
                value={item.authors}
                onChange={(value) =>
                  updateEntry("publications", index, "authors", value)
                }
              />

              <TextInput
                label="Journal / conference"
                value={item.journal}
                onChange={(value) =>
                  updateEntry("publications", index, "journal", value)
                }
              />

              <TextInput
                label="Year"
                type="number"
                value={item.year}
                onChange={(value) =>
                  updateEntry("publications", index, "year", value)
                }
              />

              <SelectInput
                label="Type"
                value={item.type}
                onChange={(value) =>
                  updateEntry("publications", index, "type", value)
                }
                options={[
                  "Journal Article",
                  "Conference Paper",
                  "Book Chapter",
                  "Review Paper",
                  "Other",
                ]}
              />

              <TextInput
                label="DOI"
                value={item.doi}
                onChange={(value) =>
                  updateEntry("publications", index, "doi", value)
                }
              />

              <TextInput
                label="Publication URL"
                value={item.url}
                onChange={(value) =>
                  updateEntry("publications", index, "url", value)
                }
                placeholder="https://..."
              />
            </div>
          </EntryCard>
        ))}

        {filteredPublications.length === 0 && (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <Search size={22} className="mx-auto text-gray-400" />
            <p className="mt-3 text-sm font-semibold text-gray-800">
              No matching publications
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Try a different search term.
            </p>
          </div>
        )}

        {publications.length === 0 && (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            No publications added yet. Use “Add publication” to start.
          </p>
        )}
      </Section>

      <Section
        title="Project / Research Development"
        description="Research projects, software, prototypes, and applied development work."
        count={projects.length}
        defaultOpen={false}
        onAdd={() =>
          update("researchProjects", [...projects, emptyProject()])
        }
        addLabel="Add project"
      >
        {projects.map((item, index) => (
          <EntryCard
            key={item._id || `project-${index}`}
            number={`Project ${index + 1}`}
            title={item.title}
            subtitle={[item.status, item.startYear, item.endYear]
              .filter(Boolean)
              .join(" · ")}
            icon={FolderKanban}
            onRemove={
              <RemoveButton
                onClick={() =>
                  update(
                    "researchProjects",
                    projects.filter((_, i) => i !== index)
                  )
                }
              />
            }
          >
            <TextInput
              label="Project title"
              value={item.title}
              onChange={(value) =>
                updateEntry("researchProjects", index, "title", value)
              }
            />

            <TextArea
              label="Description"
              value={item.description}
              onChange={(value) =>
                updateEntry(
                  "researchProjects",
                  index,
                  "description",
                  value
                )
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Faculty role"
                value={item.role}
                onChange={(value) =>
                  updateEntry("researchProjects", index, "role", value)
                }
              />

              <TextInput
                label="Funding agency"
                value={item.fundingAgency}
                onChange={(value) =>
                  updateEntry(
                    "researchProjects",
                    index,
                    "fundingAgency",
                    value
                  )
                }
              />

              <TextInput
                label="Start year"
                type="number"
                value={item.startYear}
                onChange={(value) =>
                  updateEntry(
                    "researchProjects",
                    index,
                    "startYear",
                    value
                  )
                }
              />

              <TextInput
                label="End year"
                type="number"
                value={item.endYear}
                onChange={(value) =>
                  updateEntry(
                    "researchProjects",
                    index,
                    "endYear",
                    value
                  )
                }
              />

              <SelectInput
                label="Status"
                value={item.status}
                onChange={(value) =>
                  updateEntry("researchProjects", index, "status", value)
                }
                options={["Ongoing", "Completed", "Proposed"]}
              />

              <TextInput
                label="Project URL"
                value={item.url}
                onChange={(value) =>
                  updateEntry("researchProjects", index, "url", value)
                }
                placeholder="https://..."
              />
            </div>
          </EntryCard>
        ))}

        {projects.length === 0 && (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            No projects added yet.
          </p>
        )}
      </Section>

      <Section
        title="Books & Book Chapters"
        description="Books authored, edited books, and published chapters."
        count={books.length}
        defaultOpen={false}
        onAdd={() => update("books", [...books, emptyBook()])}
        addLabel="Add book"
      >
        {books.map((item, index) => (
          <EntryCard
            key={item._id || `book-${index}`}
            number={`Book ${index + 1}`}
            title={item.title}
            subtitle={[item.authors, item.publisher, item.year]
              .filter(Boolean)
              .join(" · ")}
            icon={BookOpen}
            onRemove={
              <RemoveButton
                onClick={() =>
                  update(
                    "books",
                    books.filter((_, i) => i !== index)
                  )
                }
              />
            }
          >
            <TextInput
              label="Title"
              value={item.title}
              onChange={(value) =>
                updateEntry("books", index, "title", value)
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput
                label="Authors"
                value={item.authors}
                onChange={(value) =>
                  updateEntry("books", index, "authors", value)
                }
              />

              <TextInput
                label="Publisher"
                value={item.publisher}
                onChange={(value) =>
                  updateEntry("books", index, "publisher", value)
                }
              />

              <TextInput
                label="Year"
                type="number"
                value={item.year}
                onChange={(value) =>
                  updateEntry("books", index, "year", value)
                }
              />

              <TextInput
                label="ISBN"
                value={item.isbn}
                onChange={(value) =>
                  updateEntry("books", index, "isbn", value)
                }
              />

              <SelectInput
                label="Type"
                value={item.type}
                onChange={(value) =>
                  updateEntry("books", index, "type", value)
                }
                options={["Book", "Book Chapter", "Edited Book"]}
              />

              <TextInput
                label="Book URL"
                value={item.url}
                onChange={(value) =>
                  updateEntry("books", index, "url", value)
                }
                placeholder="https://..."
              />
            </div>
          </EntryCard>
        ))}

        {books.length === 0 && (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            No books added yet.
          </p>
        )}
      </Section>

      <Section
        title="Contact & Biography"
        description="Optional public profile details."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Email"
            type="email"
            value={form.email}
            onChange={(value) => update("email", value)}
          />

          <TextInput
            label="Phone"
            value={form.phone}
            onChange={(value) => update("phone", value)}
          />

          <TextInput
            label="Office"
            value={form.office}
            onChange={(value) => update("office", value)}
          />

          <TextInput
            label="Display order"
            type="number"
            value={form.order}
            onChange={(value) => update("order", value)}
          />
        </div>

        <div className="md:col-span-2">
  <RichTextEditor
    label="Biography"
    value={form.bio || ""}
    onChange={(value) => update("bio", value)}
    placeholder="Write the faculty member's biography..."
  />
</div>
      </Section>

      <Section title="Publication Settings" description="Visibility and faculty status.">
        <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={Boolean(form.isHOD)}
            onChange={(event) => update("isHOD", event.target.checked)}
            className="h-4 w-4 accent-blue-950"
          />
          <span>
            <span className="block font-semibold text-gray-900">
              Head of Department
            </span>
            <span className="mt-0.5 block text-xs text-gray-500">
              Mark this faculty member as HOD.
            </span>
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={Boolean(form.isFeatured)}
            onChange={(event) =>
              update("isFeatured", event.target.checked)
            }
            className="h-4 w-4 accent-blue-950"
          />
          <span>
            <span className="block font-semibold text-gray-900">
              Featured faculty
            </span>
            <span className="mt-0.5 block text-xs text-gray-500">
              Highlight this member where featured profiles are displayed.
            </span>
          </span>
        </label>

        <SelectInput
          label="Status"
          value={form.status}
          onChange={(value) => update("status", value)}
          options={["active", "inactive"]}
        />
      </Section>

      <div className="sticky z-10 -bottom-7 -mx-1 flex flex-col-reverse gap-3 border-t border-gray-200 bg-white/95 px-1 py-4 backdrop-blur sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
        >
          <X size={16} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-60"
        >
          <Save size={16} />
          {saving
            ? "Saving..."
            : faculty?._id
              ? "Save Changes"
              : "Add Faculty Member"}
        </button>
      </div>
    </form>
  );
}

````


---

## File: components\admin\faculty\FacultyManager.js

````text
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Users,
  Loader2,
  RefreshCw,
  X,
  Star,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import FacultyForm from "./FacultyForm";

export default function FacultyManager() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [deletingId, setDeletingId] = useState("");
  const [savingStatusId, setSavingStatusId] = useState("");

  const loadFaculty = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/admin/faculty", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load faculty");
      }

      setFaculty(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      console.error("Load faculty error:", error);
      toast.error(error.message || "Failed to load faculty");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFaculty();
  }, [loadFaculty]);

  const filteredFaculty = faculty.filter((member) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      !query ||
      [
        member.name,
        member.designation,
        member.specialization,
        member.qualification,
        member.email,
      ].some((value) => value?.toLowerCase().includes(query));

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && member.status === "active") ||
      (filter === "inactive" && member.status === "inactive") ||
      (filter === "featured" && member.isFeatured) ||
      (filter === "hod" && member.isHOD);

    return matchesSearch && matchesFilter;
  });

  function openAddForm() {
    setEditingFaculty(null);
    setShowForm(true);
  }

  function openEditForm(member) {
    setEditingFaculty(member);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingFaculty(null);
  }

  async function deleteFaculty(member) {
    const confirmed = window.confirm(
      `Delete ${member.name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(member._id);

      const response = await fetch(`/api/admin/faculty/${member._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete faculty member");
      }

      setFaculty((previous) =>
        previous.filter((item) => item._id !== member._id)
      );

      toast.success("Faculty member deleted successfully");
    } catch (error) {
      console.error("Delete faculty error:", error);
      toast.error(error.message || "Failed to delete faculty member");
    } finally {
      setDeletingId("");
    }
  }

  async function toggleStatus(member) {
    const nextStatus =
      member.status === "active" ? "inactive" : "active";

    try {
      setSavingStatusId(member._id);

      const response = await fetch(`/api/admin/faculty/${member._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update status");
      }

      setFaculty((previous) =>
        previous.map((item) =>
          item._id === member._id ? { ...item, ...result.data } : item
        )
      );

      toast.success(`Faculty member marked ${nextStatus}`);
    } catch (error) {
      console.error("Update faculty status error:", error);
      toast.error(error.message || "Failed to update status");
    } finally {
      setSavingStatusId("");
    }
  }

  function handleSaved(savedMember) {
    setFaculty((previous) => {
      const exists = previous.some((item) => item._id === savedMember._id);

      if (exists) {
        return previous.map((item) =>
          item._id === savedMember._id ? savedMember : item
        );
      }

      return [savedMember, ...previous];
    });

    closeForm();
    loadFaculty();
  }

  const activeCount = faculty.filter(
    (item) => item.status === "active"
  ).length;

  const featuredCount = faculty.filter(
    (item) => item.isFeatured
  ).length;

  const hodCount = faculty.filter((item) => item.isHOD).length;

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Page header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
            <Users size={20} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Faculty Management
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Manage faculty profiles, designations, and visibility.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={loadFaculty}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            <Plus size={16} />
            Add Faculty
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SummaryCard label="Total Faculty" value={faculty.length} />
        <SummaryCard label="Active" value={activeCount} />
        <SummaryCard label="Featured" value={featuredCount} />
        <SummaryCard label="HOD" value={hodCount} />
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, designation, email..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10"
        >
          <option value="all">All Faculty</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="featured">Featured</option>
          <option value="hod">Head of Department</option>
        </select>
      </div>

      {/* Faculty list */}
      {loading ? (
        <div className="flex min-h-60 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-xs">
          <Loader2 size={26} className="animate-spin text-blue-600" />
        </div>
      ) : filteredFaculty.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400">
            <Users size={24} />
          </div>

          <h2 className="mt-4 text-sm font-semibold text-gray-900">
            {faculty.length === 0
              ? "No faculty members yet"
              : "No matching faculty members"}
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {faculty.length === 0
              ? "Add your first faculty profile to get started."
              : "Try a different search or filter."}
          </p>

          {faculty.length === 0 && (
            <button
              type="button"
              onClick={openAddForm}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={15} />
              Add Faculty
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <div className="divide-y divide-gray-100">
            {filteredFaculty.map((member) => (
              <article
                key={member._id}
                className="flex flex-col gap-4 p-4 transition hover:bg-gray-50/70 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-gray-200 object-cover sm:h-16 sm:w-16"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-400 sm:h-16 sm:w-16">
                      <UserRound size={26} />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-sm font-semibold text-gray-900 sm:text-base">
                        {member.name}
                      </h2>

                      {member.isHOD && (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                          HOD
                        </span>
                      )}

                      {member.isFeatured && (
                        <Star
                          size={14}
                          className="fill-amber-400 text-amber-500"
                        />
                      )}
                    </div>

                    <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                      {member.designation}
                    </p>

                    {member.specialization && (
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span>
                          {member.publications?.length ?? 0} publications
                        </span>
                        <span className="text-gray-300">·</span>
                        <span>
                          {member.researchProjects?.length ?? 0} projects
                        </span>
                        <span className="text-gray-300">·</span>
                        <span>{member.books?.length ?? 0} books</span>
                      </div>
                    )}

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                          member.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {member.status === "active" ? "Active" : "Inactive"}
                      </span>

                      <span className="text-xs text-gray-400">
                        Order: {member.order ?? 0}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <button
                    type="button"
                    onClick={() => toggleStatus(member)}
                    disabled={savingStatusId === member._id}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {savingStatusId === member._id
                      ? "Updating..."
                      : member.status === "active"
                        ? "Deactivate"
                        : "Activate"}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(member)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteFaculty(member)}
                    disabled={deletingId === member._id}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === member._id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-gray-200 bg-gray-50/70 px-4 py-3 text-xs text-gray-500 sm:px-5">
            Showing {filteredFaculty.length} of {faculty.length} faculty
            members
          </div>
        </div>
      )}

      {/* Add/Edit form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-gray-900/40 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-gray-900">
                  {editingFaculty
                    ? "Edit Faculty Member"
                    : "Add Faculty Member"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter the faculty profile details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg border border-transparent p-2 text-gray-500 transition hover:border-gray-200 hover:bg-gray-50 hover:text-gray-900"
                aria-label="Close form"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[calc(100vh-130px)] overflow-y-auto p-5 sm:p-6">
              <FacultyForm
                faculty={editingFaculty}
                onSaved={handleSaved}
                onCancel={closeForm}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs sm:p-5">
      <p className="text-xs font-semibold text-gray-600">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
        {value}
      </p>
    </div>
  );
}
````


---

## File: components\admin\homepage\HomepageEditor.js

````text
"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, GripVertical } from "lucide-react";
import { toast } from "sonner";
import RichTextEditor from "@/components/shared/RichTextEditor";

import ImageUploader from "@/components/admin/media/ImageUploader";

const defaultData = {
  hero: {
    title: "",
    subtitle: "",
    description: "",
    images: [],
    primaryButtonText: "",
    primaryButtonUrl: "",
    secondaryButtonText: "",
    secondaryButtonUrl: "",
  },

  introduction: {
    title: "",
    content: "",
    image: "",
  },

  hodMessage: {
    name: "",
    designation: "Head of Department",
    image: "",
    message: "",
  },

  vision: "",
  mission: "",
  objectives: [],
  scope: "",

  statistics: [],

  showProjects: true,
  showAchievements: true,
  showNews: true,
  showEvents: true,
  showNotices: true,
};

export default function HomepageEditor() {
  const [formData, setFormData] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadHomepage();
  }, []);

  async function loadHomepage() {
    try {
      const response = await fetch("/api/admin/homepage", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load homepage"
        );
      }

      const data = result.data || {};

      setFormData({
        ...defaultData,
        ...data,

        hero: {
          ...defaultData.hero,
          ...(data.hero || {}),
          images: Array.isArray(data.hero?.images)
            ? data.hero.images
            : [],
        },

        introduction: {
          ...defaultData.introduction,
          ...(data.introduction || {}),
        },

        hodMessage: {
          ...defaultData.hodMessage,
          ...(data.hodMessage || {}),
        },

        objectives: Array.isArray(data.objectives)
          ? data.objectives
          : [],

        statistics: Array.isArray(data.statistics)
          ? data.statistics
          : [],

        showProjects:
          typeof data.showProjects === "boolean"
            ? data.showProjects
            : defaultData.showProjects,

        showAchievements:
          typeof data.showAchievements === "boolean"
            ? data.showAchievements
            : defaultData.showAchievements,

        showNews:
          typeof data.showNews === "boolean"
            ? data.showNews
            : defaultData.showNews,

        showEvents:
          typeof data.showEvents === "boolean"
            ? data.showEvents
            : defaultData.showEvents,

        showNotices:
          typeof data.showNotices === "boolean"
            ? data.showNotices
            : defaultData.showNotices,
      });
    } catch (error) {
      console.error("Load homepage error:", error);

      toast.error(
        error.message || "Failed to load homepage"
      );
    } finally {
      setLoading(false);
    }
  }

  function updateField(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function updateNestedField(section, field, value) {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  }

  function addHeroImage() {
    setFormData((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        images: [
          ...prev.hero.images,
          {
            url: "",
            order: prev.hero.images.length,
            isActive: true,
          },
        ],
      },
    }));
  }

  function updateHeroImage(index, field, value) {
    setFormData((prev) => {
      const images = [...prev.hero.images];

      images[index] = {
        ...images[index],
        [field]: value,
      };

      return {
        ...prev,
        hero: {
          ...prev.hero,
          images,
        },
      };
    });
  }

  function removeHeroImage(index) {
    setFormData((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        images: prev.hero.images
          .filter((_, imageIndex) => imageIndex !== index)
          .map((image, newIndex) => ({
            ...image,
            order: newIndex,
          })),
      },
    }));
  }

  function addObjective() {
    setFormData((prev) => ({
      ...prev,
      objectives: [...prev.objectives, ""],
    }));
  }

  function updateObjective(index, value) {
    setFormData((prev) => {
      const objectives = [...prev.objectives];

      objectives[index] = value;

      return {
        ...prev,
        objectives,
      };
    });
  }

  function removeObjective(index) {
    setFormData((prev) => ({
      ...prev,
      objectives: prev.objectives.filter(
        (_, objectiveIndex) => objectiveIndex !== index
      ),
    }));
  }

  function addStatistic() {
    setFormData((prev) => ({
      ...prev,
      statistics: [
        ...prev.statistics,
        {
          label: "",
          value: "",
          order: prev.statistics.length,
        },
      ],
    }));
  }

  function updateStatistic(index, field, value) {
    setFormData((prev) => {
      const statistics = [...prev.statistics];

      statistics[index] = {
        ...statistics[index],
        [field]: value,
      };

      return {
        ...prev,
        statistics,
      };
    });
  }

  function removeStatistic(index) {
    setFormData((prev) => ({
      ...prev,
      statistics: prev.statistics
        .filter((_, statisticIndex) => statisticIndex !== index)
        .map((statistic, newIndex) => ({
          ...statistic,
          order: newIndex,
        })),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);

    try {
      const cleanedData = {
        ...formData,

        hero: {
          ...formData.hero,

          images: formData.hero.images
            .filter((image) => image.url?.trim())
            .map((image, index) => ({
              ...image,
              order: index,
            })),
        },

        objectives: formData.objectives
          .map((objective) => objective.trim())
          .filter(Boolean),

        statistics: formData.statistics
          .filter(
            (statistic) =>
              statistic.label?.trim() &&
              statistic.value?.trim()
          )
          .map((statistic, index) => ({
            ...statistic,
            label: statistic.label.trim(),
            value: statistic.value.trim(),
            order: index,
          })),

        showProjects: Boolean(formData.showProjects),
        showAchievements: Boolean(
          formData.showAchievements
        ),
        showNews: Boolean(formData.showNews),
        showEvents: Boolean(formData.showEvents),
        showNotices: Boolean(formData.showNotices),
      };

      const response = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cleanedData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to save homepage"
        );
      }

      const savedData = result.data || cleanedData;

      setFormData({
        ...defaultData,
        ...savedData,

        hero: {
          ...defaultData.hero,
          ...(savedData.hero || {}),
          images: Array.isArray(savedData.hero?.images)
            ? savedData.hero.images
            : [],
        },

        introduction: {
          ...defaultData.introduction,
          ...(savedData.introduction || {}),
        },

        hodMessage: {
          ...defaultData.hodMessage,
          ...(savedData.hodMessage || {}),
        },

        objectives: Array.isArray(savedData.objectives)
          ? savedData.objectives
          : [],

        statistics: Array.isArray(savedData.statistics)
          ? savedData.statistics
          : [],

        showProjects:
          typeof savedData.showProjects === "boolean"
            ? savedData.showProjects
            : defaultData.showProjects,

        showAchievements:
          typeof savedData.showAchievements === "boolean"
            ? savedData.showAchievements
            : defaultData.showAchievements,

        showNews:
          typeof savedData.showNews === "boolean"
            ? savedData.showNews
            : defaultData.showNews,

        showEvents:
          typeof savedData.showEvents === "boolean"
            ? savedData.showEvents
            : defaultData.showEvents,

        showNotices:
          typeof savedData.showNotices === "boolean"
            ? savedData.showNotices
            : defaultData.showNotices,
      });

      toast.success("Homepage updated successfully");
    } catch (error) {
      console.error("Save homepage error:", error);

      toast.error(
        error.message || "Failed to save homepage"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xs">
          <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <p className="text-sm font-medium text-gray-600">
            Loading homepage settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl pb-12">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 font-sans">
              Homepage Management
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Manage the content and sections displayed on the public homepage.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>

        <div className="space-y-6">
          <Section
            title="Hero Section"
            description="Manage the main homepage hero content and carousel images."
          >
            <div className="space-y-5">
              <Input
                label="Hero Title"
                value={formData.hero.title}
                onChange={(value) =>
                  updateNestedField("hero", "title", value)
                }
                placeholder="Department of Computer Science"
              />

              <Input
                label="Subtitle"
                value={formData.hero.subtitle}
                onChange={(value) =>
                  updateNestedField("hero", "subtitle", value)
                }
                placeholder="Innovating the Future Through Computing"
              />

              <Textarea
                label="Description"
                value={formData.hero.description}
                onChange={(value) =>
                  updateNestedField("hero", "description", value)
                }
                rows={4}
                placeholder="Enter the hero description..."
              />

              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Primary Button Text"
                  value={formData.hero.primaryButtonText}
                  onChange={(value) =>
                    updateNestedField("hero", "primaryButtonText", value)
                  }
                  placeholder="Explore Programs"
                />

                <Input
                  label="Primary Button URL"
                  value={formData.hero.primaryButtonUrl}
                  onChange={(value) =>
                    updateNestedField("hero", "primaryButtonUrl", value)
                  }
                  placeholder="/programs"
                />

                <Input
                  label="Secondary Button Text"
                  value={formData.hero.secondaryButtonText}
                  onChange={(value) =>
                    updateNestedField("hero", "secondaryButtonText", value)
                  }
                  placeholder="Contact Us"
                />

                <Input
                  label="Secondary Button URL"
                  value={formData.hero.secondaryButtonUrl}
                  onChange={(value) =>
                    updateNestedField("hero", "secondaryButtonUrl", value)
                  }
                  placeholder="/contact"
                />
              </div>

              <div className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Hero Carousel Images
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Upload multiple images for the hero carousel.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={addHeroImage}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 hover:text-gray-900"
                  >
                    <Plus size={15} />
                    Add Image
                  </button>
                </div>

                {formData.hero.images.length === 0 ? (
                  <EmptyState text="No hero images added yet." />
                ) : (
                  <div className="space-y-4">
                    {formData.hero.images.map((image, index) => (
                      <div
                        key={`${image.url}-${index}`}
                        className="rounded-xl border border-gray-200 bg-gray-50/50 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GripVertical size={16} className="text-gray-400" />
                            <span className="text-xs font-semibold text-gray-800">
                              Slide {index + 1}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeHeroImage(index)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Remove
                          </button>
                        </div>

                        <div className="max-w-md">
                          <ImageUploader
                            label={`Hero Image ${index + 1}`}
                            description="Upload a high-quality image for the hero carousel."
                            value={image.url}
                            onChange={(value) =>
                              updateHeroImage(index, "url", value)
                            }
                            folder="homepage/hero"
                            aspect="aspect-video"
                          />
                        </div>

                        <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">
                          <input
                            type="checkbox"
                            checked={image.isActive !== false}
                            onChange={(event) =>
                              updateHeroImage(
                                index,
                                "isActive",
                                event.target.checked
                              )
                            }
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          Active slide
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Section>

          <Section
            title="Department Introduction"
            description="Manage the department introduction displayed on the homepage."
          >
            <div className="space-y-5">
              <Input
                label="Title"
                value={formData.introduction.title}
                onChange={(value) =>
                  updateNestedField("introduction", "title", value)
                }
                placeholder="Welcome to the Department"
              />

              <Textarea
                label="Content"
                value={formData.introduction.content}
                onChange={(value) =>
                  updateNestedField("introduction", "content", value)
                }
                rows={6}
                placeholder="Write the department introduction..."
              />

              <div className="max-w-md">
                <ImageUploader
                  label="Introduction Image"
                  description="Upload an image for the department introduction section."
                  value={formData.introduction.image}
                  onChange={(value) =>
                    updateNestedField("introduction", "image", value)
                  }
                  folder="homepage/introduction"
                  aspect="aspect-[4/3]"
                />
              </div>
            </div>
          </Section>

          <Section
            title="Head of Department Message"
            description="Manage the HOD information and message displayed on the homepage."
          >
            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Name"
                  value={formData.hodMessage.name}
                  onChange={(value) =>
                    updateNestedField("hodMessage", "name", value)
                  }
                  placeholder="Dr. John Doe"
                />

                <Input
                  label="Designation"
                  value={formData.hodMessage.designation}
                  onChange={(value) =>
                    updateNestedField("hodMessage", "designation", value)
                  }
                  placeholder="Head of Department"
                />
              </div>

              <div className="max-w-xs">
                <ImageUploader
                  label="HOD Image"
                  description="Upload the current Head of Department's photo."
                  value={formData.hodMessage.image}
                  onChange={(value) =>
                    updateNestedField("hodMessage", "image", value)
                  }
                  folder="homepage/hod"
                  aspect="aspect-square"
                />
              </div>

              <Textarea
                label="Message"
                value={formData.hodMessage.message}
                onChange={(value) =>
                  updateNestedField("hodMessage", "message", value)
                }
                rows={7}
                placeholder="Write the HOD message..."
              />
            </div>
          </Section>

          <Section
            title="Vision"
            description="Define the department's vision."
          >
            <Textarea
              label="Vision"
              value={formData.vision}
              onChange={(value) => updateField("vision", value)}
              rows={5}
              placeholder="Enter department vision..."
            />
          </Section>

          <Section
            title="Mission"
            description="Define the department's mission."
          >
            <Textarea
              label="Mission"
              value={formData.mission}
              onChange={(value) => updateField("mission", value)}
              rows={5}
              placeholder="Enter department mission..."
            />
          </Section>

          <Section
            title="Objectives"
            description="Add and manage the main objectives of the department."
            action={
              <button
                type="button"
                onClick={addObjective}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Plus size={15} />
                Add Objective
              </button>
            }
          >
            <div className="space-y-3">
              {formData.objectives.length === 0 ? (
                <EmptyState text="No objectives added yet." />
              ) : (
                formData.objectives.map((objective, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-bold text-gray-600 font-mono">
                      0{index + 1}
                    </div>

                    <input
                      type="text"
                      value={objective}
                      onChange={(event) =>
                        updateObjective(index, event.target.value)
                      }
                      placeholder="Enter objective..."
                      className="h-10 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />

                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      title="Remove objective"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </Section>

          
<Section
  title="Scope"
  description="Describe the academic and professional scope of the department."
>
  <RichTextEditor
    label="Academic Scope"
    value={formData.scope}
    onChange={(value) => updateField("scope", value)}
    placeholder="Enter department academic scope..."
  />
</Section>


          <Section
            title="Homepage Statistics"
            description="Manage statistics displayed on the homepage."
            action={
              <button
                type="button"
                onClick={addStatistic}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Plus size={15} />
                Add Statistic
              </button>
            }
          >
            <div className="space-y-3">
              {formData.statistics.length === 0 ? (
                <EmptyState text="No statistics added yet." />
              ) : (
                formData.statistics.map((statistic, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-4"
                  >
                    <div className="grid flex-1 gap-3 md:grid-cols-2">
                      <Input
                        label="Value"
                        value={statistic.value}
                        onChange={(value) =>
                          updateStatistic(index, "value", value)
                        }
                        placeholder="500+"
                      />

                      <Input
                        label="Label"
                        value={statistic.label}
                        onChange={(value) =>
                          updateStatistic(index, "label", value)
                        }
                        placeholder="Students"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeStatistic(index)}
                      className="self-end mb-1 rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      title="Remove statistic"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </Section>

          <Section
            title="Homepage Section Visibility"
            description="Choose which dynamic sections should appear on the public homepage."
          >
            <div className="grid gap-3 md:grid-cols-2">
              <VisibilityToggle
                label="Student Projects"
                checked={formData.showProjects}
                onChange={(value) => updateField("showProjects", value)}
              />

              <VisibilityToggle
                label="Achievements"
                checked={formData.showAchievements}
                onChange={(value) => updateField("showAchievements", value)}
              />

              <VisibilityToggle
                label="News"
                checked={formData.showNews}
                onChange={(value) => updateField("showNews", value)}
              />

              <VisibilityToggle
                label="Events"
                checked={formData.showEvents}
                onChange={(value) => updateField("showEvents", value)}
              />

              <VisibilityToggle
                label="Notices"
                checked={formData.showNotices}
                onChange={(value) => updateField("showNotices", value)}
              />
            </div>
          </Section>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

function Section({ title, description, action, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-xs overflow-hidden">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 px-6 py-4 bg-gray-50/50">
        <div>
          <h2 className="text-sm font-bold text-gray-900 font-sans">
            {title}
          </h2>
          {description && (
            <p className="text-xs text-gray-500 mt-0.5">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>

      <div className="p-6">{children}</div>
    </section>
  );
}

function Input({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}
      </span>
      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400"
      />
    </label>
  );
}

function Textarea({ label, value, onChange, placeholder = "", rows = 5 }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}
      </span>
      <textarea
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 leading-relaxed outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400"
      />
    </label>
  );
}

function VisibilityToggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition hover:bg-gray-50/50">
      <span className="text-xs font-semibold text-gray-800">
        {label}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
    </label>
  );
}

function EmptyState({ text }) {
  return (
    <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center text-xs text-gray-500 bg-gray-50/30">
      {text}
    </div>
  );
}
````


---

## File: components\admin\laboratories\LaboratoriesAdminClient.js

````text
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Edit3,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  User,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import ImageUploader from "@/components/admin/media/ImageUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const emptyForm = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  incharge: "",
  location: "",
  capacity: "",
  facilities: [],
  image: "",
  gallery: [],
  status: "active",
  isFeatured: false,
  order: 0,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function readResponse(response) {
  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(result.message || result.error || "Something went wrong.");
  }

  return result;
}

export default function LaboratoriesAdminClient() {
  const [labs, setLabs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [facilityInput, setFacilityInput] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [labToDelete, setLabToDelete] = useState(null);

  const loadLabs = useCallback(async () => {
    setLoading(true);
    setPageError("");

    try {
      const response = await fetch("/api/admin/laboratories", {
        cache: "no-store",
      });
      const result = await readResponse(response);
      setLabs(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      setPageError(error.message || "Unable to load laboratories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLabs();
  }, [loadLabs]);

  const updateField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setFacilityInput("");
  };

  const startEditing = (lab) => {
    setEditingId(lab._id);
    setForm({
      name: lab.name || "",
      slug: lab.slug || "",
      shortDescription: lab.shortDescription || "",
      description: lab.description || "",
      incharge: lab.incharge || "",
      location: lab.location || "",
      capacity: lab.capacity || "",
      facilities: Array.isArray(lab.facilities) ? lab.facilities : [],
      image: lab.image || "",
      gallery: Array.isArray(lab.gallery) ? lab.gallery : [],
      status: lab.status || "active",
      isFeatured: Boolean(lab.isFeatured),
      order: Number(lab.order) || 0,
    });
    setFacilityInput("");

    document.getElementById("lab-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* Facilities */
  const addFacility = () => {
    const value = facilityInput.trim();
    if (!value) return;

    if (form.facilities.some((item) => item.toLowerCase() === value.toLowerCase())) {
      toast.info("This facility has already been added.");
      return;
    }

    updateField("facilities", [...form.facilities, value]);
    setFacilityInput("");
  };

  const removeFacility = (index) =>
    updateField(
      "facilities",
      form.facilities.filter((_, i) => i !== index)
    );

  /* Gallery */
  const addGalleryImage = () =>
    updateField("gallery", [...form.gallery, ""]);

  const updateGalleryImage = (index, url) =>
    updateField(
      "gallery",
      form.gallery.map((item, i) => (i === index ? url : item))
    );

  const removeGalleryImage = (index) =>
    updateField(
      "gallery",
      form.gallery.filter((_, i) => i !== index)
    );

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Please enter a laboratory name.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        slug: slugify(form.slug || form.name),
        shortDescription: form.shortDescription.trim(),
        incharge: form.incharge.trim(),
        location: form.location.trim(),
        capacity: form.capacity.trim(),
        facilities: form.facilities,
        gallery: form.gallery.filter((url) => url.trim()),
        order: Number(form.order) || 0,
      };

      const response = await fetch(
        editingId
          ? `/api/admin/laboratories/${editingId}`
          : "/api/admin/laboratories",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      await readResponse(response);

      toast.success(editingId ? "Laboratory updated." : "Laboratory created.");
      resetForm();
      await loadLabs();
    } catch (error) {
      toast.error(error.message || "Unable to save laboratory.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!labToDelete) return;

    const lab = labToDelete;
    setDeletingId(lab._id);

    try {
      const response = await fetch(`/api/admin/laboratories/${lab._id}`, {
        method: "DELETE",
      });

      await readResponse(response);

      toast.success("Laboratory deleted.");

      if (editingId === lab._id) resetForm();

      setLabToDelete(null);
      await loadLabs();
    } catch (error) {
      toast.error(error.message || "Unable to delete laboratory.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredLabs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return labs.filter((lab) => {
      const matchesStatus =
        statusFilter === "all" || lab.status === statusFilter;

      const searchable = [
        lab.name,
        lab.slug,
        lab.shortDescription,
        lab.incharge,
        lab.location,
        ...(lab.facilities || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && (!query || searchable.includes(query));
    });
  }, [labs, search, statusFilter]);

  const activeCount = labs.filter((lab) => lab.status === "active").length;
  const featuredCount = labs.filter((lab) => lab.isFeatured).length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl bg-blue-950 px-6 py-8 text-white shadow-xl sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-400/15 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Research management
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Laboratories
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage department laboratories, their facilities, in-charge
                staff, and photo galleries.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetForm();
                document.getElementById("lab-form")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              <Plus size={18} />
              Add laboratory
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total laboratories", value: labs.length },
            { label: "Active", value: activeCount },
            { label: "Featured", value: featuredCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-blue-950">
                {loading ? "—" : item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Form */}
        <section
          id="lab-form"
          className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                {editingId ? "Edit laboratory" : "Create laboratory"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fields marked with * are required.
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <X size={16} />
                Cancel edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 p-6">
            {/* General */}
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                General information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Laboratory name *">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="e.g. Artificial Intelligence Lab"
                    className={inputClass}
                  />
                </Field>

                <Field label="URL slug">
                  <input
                    value={form.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    placeholder={slugify(form.name) || "ai-lab"}
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Leave blank to generate it from the name.
                  </p>
                </Field>

                <Field label="Lab in-charge">
                  <input
                    value={form.incharge}
                    onChange={(e) => updateField("incharge", e.target.value)}
                    placeholder="e.g. Dr. Ahmed Khan"
                    className={inputClass}
                  />
                </Field>

                <Field label="Location">
                  <input
                    value={form.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    placeholder="e.g. Block B, Room 204"
                    className={inputClass}
                  />
                </Field>

                <Field label="Capacity">
                  <input
                    value={form.capacity}
                    onChange={(e) => updateField("capacity", e.target.value)}
                    placeholder="e.g. 40 students"
                    className={inputClass}
                  />
                </Field>

                <Field label="Status">
                  <select
                    value={form.status}
                    onChange={(e) => updateField("status", e.target.value)}
                    className={inputClass}
                  >
                    <option value="active">Active — visible publicly</option>
                    <option value="inactive">Inactive — hidden publicly</option>
                  </select>
                </Field>

                <div className="md:col-span-2">
                  <Field label="Short description">
                    <textarea
                      rows={3}
                      value={form.shortDescription}
                      onChange={(e) =>
                        updateField("shortDescription", e.target.value)
                      }
                      placeholder="A concise summary shown on laboratory cards."
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="md:col-span-2">
                  <RichTextEditor
                    label="Full description"
                    value={form.description || ""}
                    onChange={(value) => updateField("description", value)}
                    placeholder="Describe the laboratory, its purpose, and the work carried out..."
                  />
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-blue-950">
                Facilities & equipment
              </h3>
              <p className="mb-4 text-xs text-slate-500">
                Add each facility or piece of equipment individually.
              </p>

              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  value={facilityInput}
                  onChange={(e) => setFacilityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addFacility();
                    }
                  }}
                  placeholder="e.g. High-performance GPU workstations"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addFacility}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                >
                  <Plus size={16} />
                  Add
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {form.facilities.map((facility, index) => (
                  <span
                    key={`${facility}-${index}`}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-medium text-blue-950"
                  >
                    {facility}
                    <button
                      type="button"
                      onClick={() => removeFacility(index)}
                      aria-label={`Remove ${facility}`}
                      className="rounded-full p-0.5 hover:bg-blue-100"
                    >
                      <X size={13} />
                    </button>
                  </span>
                ))}

                {form.facilities.length === 0 && (
                  <p className="text-sm text-slate-400">
                    No facilities added yet.
                  </p>
                )}
              </div>
            </div>

            {/* Media */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                Images
              </h3>

              <div className="max-w-xl">
                <ImageUploader
                  value={form.image}
                  onChange={(url) => updateField("image", url)}
                  folder="laboratories"
                  label="Cover image"
                  description="Main image shown on the laboratory card and detail page."
                  aspect="aspect-video"
                />
              </div>

              <div className="mt-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">
                      Gallery
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Additional photos of the laboratory.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={addGalleryImage}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Plus size={15} />
                    Add photo
                  </button>
                </div>

                {form.gallery.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
                    No gallery photos added yet.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {form.gallery.map((url, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-600">
                            Photo {index + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeGalleryImage(index)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={13} />
                            Remove
                          </button>
                        </div>

                        <ImageUploader
                          value={url}
                          onChange={(newUrl) =>
                            updateGalleryImage(index, newUrl)
                          }
                          folder="laboratories/gallery"
                          label={`Gallery image ${index + 1}`}
                          aspect="aspect-video"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Display */}
            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-950">
                Display settings
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Display order">
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => updateField("order", e.target.value)}
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Lower numbers appear first.
                  </p>
                </Field>

                <div className="flex items-center">
                  <label className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        updateField("isFeatured", e.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-blue-950"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-blue-950">
                        Featured laboratory
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">
                        Featured laboratories are listed first on the public
                        page.
                      </span>
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Check size={17} />
                )}
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save changes"
                    : "Create laboratory"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                Clear form
              </button>
            </div>
          </form>
        </section>

        {/* List */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                Existing laboratories
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredLabs.length} of {labs.length} laboratories
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search laboratories..."
                  className={`${inputClass} pl-9 sm:w-60`}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className={`${inputClass} sm:w-40`}
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              <button
                type="button"
                onClick={loadLabs}
                disabled={loading}
                aria-label="Refresh laboratories"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-slate-200 p-4"
                >
                  <div className="h-36 rounded-xl bg-slate-100" />
                  <div className="mt-4 h-4 w-2/3 rounded bg-slate-100" />
                  <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : pageError ? (
            <div className="m-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Could not load laboratories</p>
                <p className="mt-1 text-sm">{pageError}</p>
                <button
                  type="button"
                  onClick={loadLabs}
                  className="mt-3 text-sm font-bold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          ) : filteredLabs.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-950">
                <Search size={24} />
              </div>
              <h3 className="mt-4 font-bold text-blue-950">
                {search || statusFilter !== "all"
                  ? "No matching laboratories"
                  : "No laboratories yet"}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {search || statusFilter !== "all"
                  ? "Try changing the search term or status filter."
                  : "Create your first laboratory using the form above."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
              {filteredLabs.map((lab) => (
                <article
                  key={lab._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {lab.image ? (
                      <img
                        src={lab.image}
                        alt={lab.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl font-bold text-white/40">
                        {lab.name?.charAt(0)?.toUpperCase() || "L"}
                      </div>
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          lab.status === "active"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {lab.status === "active" ? "Active" : "Inactive"}
                      </span>

                      {lab.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                          <Star size={12} fill="currentColor" />
                          Featured
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-3 right-3 rounded-lg bg-blue-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      Order: {lab.order ?? 0}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-blue-950">
                      {lab.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      /{lab.slug}
                    </p>

                    <p className="mt-3 line-clamp-3 min-h-12 text-sm leading-6 text-slate-600">
                      {lab.shortDescription ||
                        "No short description has been added yet."}
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      {lab.incharge && (
                        <p className="flex items-center gap-2">
                          <User size={15} className="shrink-0 text-blue-700" />
                          {lab.incharge}
                        </p>
                      )}
                      {lab.location && (
                        <p className="flex items-center gap-2">
                          <MapPin size={15} className="shrink-0 text-blue-700" />
                          {lab.location}
                        </p>
                      )}
                      {lab.capacity && (
                        <p className="flex items-center gap-2">
                          <Users size={15} className="shrink-0 text-blue-700" />
                          {lab.capacity}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => startEditing(lab)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                      >
                        <Edit3 size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setLabToDelete(lab)}
                        disabled={deletingId === lab._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                      >
                        {deletingId === lab._id ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Delete modal */}
      {labToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!deletingId) setLabToDelete(null);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-lab-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertCircle size={28} />
            </div>

            <h2
              id="delete-lab-title"
              className="mt-5 text-xl font-bold text-slate-900"
            >
              Delete this laboratory?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              You are about to delete{" "}
              <span className="font-bold text-slate-900">
                &quot;{labToDelete.name}&quot;
              </span>
              . This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setLabToDelete(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={confirmDelete}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                {deletingId ? "Deleting..." : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
````


---

## File: components\admin\login\AdminLoginForm.js

````text
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const callbackUrl = searchParams.get("callbackUrl") || "/admin";

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      toast.success("Login successful");

      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 text-gray-900">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm">
            <ShieldCheck size={28} />
          </div>

          <h1 className="font-sans text-xl font-bold tracking-tight text-gray-900">
            Department Admin Console
          </h1>

          <p className="mt-1.5 text-xs text-gray-500">
            Computer Science Department CMS Management
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Administrator Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@university.edu.pk"
                autoComplete="email"
                className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-600"
            >
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••••••"
                autoComplete="current-password"
                className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={18} className="animate-spin" />}

            {loading ? "Authenticating..." : "Sign In to Console"}
          </button>
        </form>

        <div className="mt-8 border-t border-gray-100 pt-4 text-center">
          <p className="text-[11px] text-gray-400">
            Authorized Personnel Only • Secure Session Active
          </p>
        </div>
      </div>
    </main>
  );
}

export default function AdminLoginForm() {
  return (
    <Suspense fallback={null}>
      <LoginFormContent />
    </Suspense>
  );
}
````


---

## File: components\admin\media\FileUploader.js

````text
"use client";

import { useRef, useState } from "react";
import {
  FileText,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

export default function FileUploader({
  value = "",
  fileName = "",
  onChange,
  folder = "documents",
  label = "File",
  description,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [selectedName, setSelectedName] =
    useState(fileName);

  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);

    try {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("folder", folder);

      const response = await fetch(
        "/api/admin/upload-file",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Upload failed"
        );
      }

      setSelectedName(result.data.originalName);

      onChange({
        url: result.data.url,
        fileName: result.data.originalName,
      });

      toast.success("File uploaded successfully");
    } catch (error) {
      console.error(error);

      toast.error(
        error.message || "Failed to upload file"
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function removeFile() {
    setSelectedName("");

    onChange({
      url: "",
      fileName: "",
    });
  }

  return (
    <div>
      <div className="mb-2">
        <p className="text-sm font-medium text-gray-700">
          {label}
        </p>

        {description && (
          <p className="mt-1 text-xs text-gray-500">
            {description}
          </p>
        )}
      </div>

      {value ? (
        <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white">
              <FileText
                size={22}
                className="text-gray-500"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-800">
                {selectedName || fileName || "Uploaded file"}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                File uploaded successfully
              </p>
            </div>
          </div>

          <div className="ml-4 flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() =>
                inputRef.current?.click()
              }
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-sm font-medium transition hover:bg-gray-50 disabled:opacity-50"
            >
              <Upload size={16} />
              Replace
            </button>

            <button
              type="button"
              onClick={removeFile}
              disabled={uploading}
              className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              title="Remove file"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() =>
            inputRef.current?.click()
          }
          disabled={uploading}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed bg-gray-50 px-6 py-8 text-center transition hover:border-gray-400 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2
                size={28}
                className="animate-spin text-gray-500"
              />

              <p className="mt-3 text-sm font-medium">
                Uploading file...
              </p>
            </>
          ) : (
            <>
              <FileText
                size={30}
                className="text-gray-400"
              />

              <p className="mt-3 text-sm font-medium text-gray-700">
                Upload {label}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX or TXT
                · Maximum 20MB
              </p>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
        onChange={handleUpload}
        className="hidden"
      />
    </div>
  );
}
````


---

## File: components\admin\media\ImageUploader.js

````text
"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

export default function ImageUploader({
  value = "",
  onChange,
  folder = "homepage",
  label = "Image",
  description,
  aspect = "aspect-video",
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload", true);

    // Track upload progress
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentComplete = Math.round((event.loaded * 100) / event.total);
        setProgress(percentComplete);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }

      try {
        const result = JSON.parse(xhr.responseText);

        if (xhr.status >= 200 && xhr.status < 300 && result.success) {
          onChange(result.data.url);
          toast.success("Image uploaded successfully");
        } else {
          throw new Error(result.message || "Upload failed");
        }
      } catch (error) {
        console.error(error);
        toast.error(error.message || "Failed to upload image");
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      toast.error("Failed to upload image. Network error.");
    };

    xhr.send(formData);
  }

  function removeImage() {
    onChange("");
  }

  return (
    <div>
      <div className="mb-2">
        <p className="text-sm font-medium text-gray-700">{label}</p>

        {description && (
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        )}
      </div>

      {value ? (
        <div className="overflow-hidden rounded-xl border bg-gray-50">
          <div className={`relative w-full overflow-hidden ${aspect}`}>
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />

            {uploading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-6 text-white backdrop-blur-2xs">
                <Loader2 size={26} className="animate-spin mb-2" />
                <p className="text-xs font-semibold mb-2">Uploading... {progress}%</p>
                <div className="w-full max-w-45 h-1.5 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 transition-all duration-150 ease-out" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t bg-white p-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:bg-gray-50 disabled:opacity-50"
            >
              <Upload size={16} />
              Replace
            </button>

            <button
              type="button"
              onClick={removeImage}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={16} />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed bg-gray-50 px-6 py-10 text-center transition hover:border-gray-400 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {uploading ? (
            <div className="w-full flex flex-col items-center">
              <Loader2 size={28} className="animate-spin text-gray-500 mb-2" />
              <p className="text-sm font-medium text-gray-700 mb-2">
                Uploading image... {progress}%
              </p>
              <div className="w-full max-w-50 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-150 ease-out" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <ImagePlus size={30} className="text-gray-400" />

              <p className="mt-3 text-sm font-medium text-gray-700">
                Upload {label}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                JPG, PNG, WEBP or GIF · Maximum 5MB
              </p>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleUpload}
        className="hidden"
      />
    </div>
  );
}
````


---

## File: components\admin\programs\ProgramForm.js

````text
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "../media/ImageUploader";
import FileUploader from "../media/FileUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const DEGREE_TYPES = [
"Undergraduate",
"Graduate",
"Postgraduate",
"Diploma",
"Certificate",
"Other",
];

const EMPTY_FORM = {
name: "",
slug: "",
degreeType: "Undergraduate",
shortDescription: "",
duration: "",
eligibility: "",
image: "",
schemeOfStudies: [],
status: "active",
isFeatured: false,
order: 0,
};

function makeSlug(value) {
return value
.toLowerCase()
.trim()
.replace(/[^a-z0-9\s-]/g, "")
.replace(/\s+/g, "-")
.replace(/-+/g, "-");
}

export default function ProgramForm({ mode = "create", programId }) {
const router = useRouter();
const isEdit = mode === "edit";

const [form, setForm] = useState(EMPTY_FORM);
const [loading, setLoading] = useState(isEdit);
const [saving, setSaving] = useState(false);
const [error, setError] = useState("");
const [slugEdited, setSlugEdited] = useState(false);

useEffect(() => {
if (!isEdit || !programId) return;

let cancelled = false;

async function loadProgram() {
  try {
    setLoading(true);
    setError("");

    const response = await fetch(`/api/admin/programs/${programId}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not load the program.");
    }

    if (cancelled) return;

    const program = result.data;

    setForm({
      ...EMPTY_FORM,
      ...program,
      schemeOfStudies: Array.isArray(program.schemeOfStudies)
        ? program.schemeOfStudies.map((scheme) => ({
            year: scheme.year ?? "",
            fileUrl: scheme.fileUrl ?? "",
            fileName: scheme.fileName ?? "",
          }))
        : [],
    });
    setSlugEdited(true);
  } catch (err) {
    if (!cancelled) {
      setError(err.message || "Could not load the program.");
    }
  } finally {
    if (!cancelled) setLoading(false);
  }
}

loadProgram();

return () => {
  cancelled = true;
};

}, [isEdit, programId]);

function updateField(field, value) {
setForm((current) => ({ ...current, [field]: value }));
}

function handleNameChange(value) {
setForm((current) => ({
...current,
name: value,
...(!slugEdited ? { slug: makeSlug(value) } : {}),
}));
}

function addScheme() {
setForm((current) => ({
...current,
schemeOfStudies: [
...current.schemeOfStudies,
{ year: "", fileUrl: "", fileName: "" },
],
}));
}

function updateScheme(index, field, value) {
setForm((current) => ({
...current,
schemeOfStudies: current.schemeOfStudies.map((scheme, i) =>
i === index ? { ...scheme, [field]: value } : scheme
),
}));
}

function removeScheme(index) {
setForm((current) => ({
...current,
schemeOfStudies: current.schemeOfStudies.filter((_, i) => i !== index),
}));
}

async function handleSubmit(event) {
event.preventDefault();
setError("");

if (!form.name.trim()) {
  setError("Program name is required.");
  return;
}

if (!form.slug.trim()) {
  setError("Program slug is required.");
  return;
}

const schemes = form.schemeOfStudies.map((scheme) => ({
  year: Number(scheme.year),
  fileUrl: scheme.fileUrl.trim(),
  fileName: scheme.fileName.trim(),
}));

const hasInvalidScheme = schemes.some(
  (scheme) =>
    !Number.isInteger(scheme.year) ||
    scheme.year < 1 ||
    !scheme.fileUrl ||
    !scheme.fileName
);

if (hasInvalidScheme) {
  setError(
    "For each scheme, enter a valid year and upload a file before saving."
  );
  return;
}

const payload = {
  ...form,
  name: form.name.trim(),
  slug: makeSlug(form.slug),
  order: Number(form.order) || 0,
  schemeOfStudies: schemes,
};

try {
  setSaving(true);

  const response = await fetch(
    isEdit ? `/api/admin/programs/${programId}` : "/api/admin/programs",
    {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Could not save the program.");
  }

  router.push("/admin/programs");
  router.refresh();
} catch (err) {
  setError(err.message || "Something went wrong while saving.");
} finally {
  setSaving(false);
}

}

if (loading) {
return <div className="p-8 text-sm text-gray-500">Loading program...</div>;
}

return (
<div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
<div className="mb-8">
<button
type="button"
onClick={() => router.push("/admin/programs")}
className="mb-3 text-sm font-medium text-gray-600 hover"
>
← Back to programs
</button>

    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
      {isEdit ? "Edit Program" : "Create Program"}
    </h1>
    <p className="mt-1 text-sm text-gray-500">
      Manage program details, its public listing, and scheme-of-studies
      documents.
    </p>
  </div>

  {error && (
    <div
      role="alert"
      className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {error}
    </div>
  )}

  <form onSubmit={handleSubmit} className="space-y-8">
    <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Basic information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          These details identify the program on your website.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
            Program name *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={(event) => handleNameChange(event.target.value)}
            placeholder="e.g. Bachelor of Computer Science"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label htmlFor="slug" className="mb-1.5 block text-sm font-medium text-gray-700">
            URL slug *
          </label>
          <input
            id="slug"
            required
            value={form.slug}
            onChange={(event) => {
              setSlugEdited(true);
              updateField("slug", makeSlug(event.target.value));
            }}
            placeholder="bachelor-of-computer-science"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1 text-xs text-gray-500">
            Public URL: /programs/{form.slug || "your-program-slug"}
          </p>
        </div>

        <div>
          <label htmlFor="degreeType" className="mb-1.5 block text-sm font-medium text-gray-700">
            Degree type *
          </label>
          <select
            id="degreeType"
            required
            value={form.degreeType}
            onChange={(event) => updateField("degreeType", event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            {DEGREE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="duration" className="mb-1.5 block text-sm font-medium text-gray-700">
            Duration
          </label>
          <input
            id="duration"
            value={form.duration}
            onChange={(event) => updateField("duration", event.target.value)}
            placeholder="e.g. 4 years"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label htmlFor="order" className="mb-1.5 block text-sm font-medium text-gray-700">
            Display order
          </label>
          <input
            id="order"
            type="number"
            value={form.order}
            onChange={(event) => updateField("order", event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1 text-xs text-gray-500">
            Lower numbers appear first.
          </p>
        </div>

        <div>
          <label htmlFor="status" className="mb-1.5 block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            id="status"
            value={form.status}
            onChange={(event) => updateField("status", event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="shortDescription" className="mb-1.5 block text-sm font-medium text-gray-700">
          Short description
        </label>
        <div>
  <RichTextEditor
    label="Short description"
    value={form.shortDescription || ""}
    onChange={(value) => updateField("shortDescription", value)}
    placeholder="Write a short introduction to this program..."
  />
</div>
      </div>

      <div>
        <label htmlFor="eligibility" className="mb-1.5 block text-sm font-medium text-gray-700">
          Eligibility requirements
        </label>
        <div>
  <RichTextEditor
    label="Eligibility requirements"
    value={form.eligibility || ""}
    onChange={(value) => updateField("eligibility", value)}
    placeholder="Enter admission and eligibility requirements..."
  />
</div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(event) => updateField("isFeatured", event.target.checked)}
            className="h-4 w-4 rounded border-gray-300"
          />
          Feature this program
        </label>
      </div>
    </section>

    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Program image
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Upload or select the image used for this program.
        </p>
      </div>

      <ImageUploader
        value={form.image}
        onChange={(url) => updateField("image", url)}
        folder="programs"
      />
    </section>

    <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Scheme of studies
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Add a year and upload its corresponding document for each entry.
          </p>
        </div>
        <button
          type="button"
          onClick={addScheme}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          + Add scheme
        </button>
      </div>

      {form.schemeOfStudies.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center text-sm text-gray-500">
          No schemes added yet.
        </div>
      ) : (
        <div className="space-y-4">
          {form.schemeOfStudies.map((scheme, index) => (
            <div
              key={index}
              className="space-y-4 rounded-lg border border-gray-200 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  Scheme {index + 1}
                </h3>
                <button
                  type="button"
                  onClick={() => removeScheme(index)}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div>
                <label
                  htmlFor={`scheme-year-${index}`}
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Year *
                </label>
                <input
                  id={`scheme-year-${index}`}
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={scheme.year}
                  onChange={(event) =>
                    updateScheme(index, "year", event.target.value)
                  }
                  placeholder="e.g. 1"
                  className="w-full max-w-xs rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Scheme document *
                </label>
                <FileUploader
                  value={scheme.fileUrl}
                  fileName={scheme.fileName}
                  folder="programs/schemes"
                  onChange={({ url, fileName }) => {
                    updateScheme(index, "fileUrl", url || "");
                    updateScheme(index, "fileName", fileName || "");
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>

    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <button
        type="button"
        disabled={saving}
        onClick={() => router.push("/admin/programs")}
        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving
          ? "Saving..."
          : isEdit
            ? "Save changes"
            : "Create program"}
      </button>
    </div>
  </form>
</div>

);
}
````


---

## File: components\admin\programs\ProgramsClient.js

````text

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  GraduationCap,
  RefreshCw,
  Star,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

export default function ProgramsClient() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const fetchPrograms = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/programs", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load programs"
        );
      }

      setPrograms(result.data || []);
    } catch (error) {
      console.error("Fetch programs error:", error);
      toast.error(error.message || "Failed to load programs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const filteredPrograms = programs.filter((program) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      program.name?.toLowerCase().includes(query) ||
      program.slug?.toLowerCase().includes(query) ||
      program.degreeType?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "all" || program.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  async function handleDelete(program) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${program.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(program._id);

    try {
      const response = await fetch(
        `/api/admin/programs/${program._id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to delete program"
        );
      }

      setPrograms((current) =>
        current.filter((item) => item._id !== program._id)
      );

      toast.success("Program deleted successfully");
    } catch (error) {
      console.error("Delete program error:", error);
      toast.error(error.message || "Failed to delete program");
    } finally {
      setDeletingId(null);
    }
  }

  const activeCount = programs.filter(
    (program) => program.status === "active"
  ).length;

  const featuredCount = programs.filter(
    (program) => program.isFeatured
  ).length;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-xl font-bold tracking-tight text-gray-900">
            Programs Management
          </h1>

          <p className="mt-0.5 text-xs text-gray-500">
            Manage academic programs and schemes of studies.
          </p>
        </div>

        <Link
          href="/admin/programs/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Program
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Programs"
          value={programs.length}
          icon={GraduationCap}
        />

        <StatCard
          label="Active Programs"
          value={activeCount}
          icon={GraduationCap}
        />

        <StatCard
          label="Featured Programs"
          value={featuredCount}
          icon={Star}
        />
      </div>

      {/* Programs List */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
        {/* Search and Filters */}
        <div className="flex flex-col gap-4 border-b border-gray-100 bg-gray-50/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search programs..."
              className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-10 min-w-36 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="button"
              onClick={fetchPrograms}
              disabled={loading}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 shadow-2xs transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center p-8">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <RefreshCw
                size={24}
                className="mx-auto animate-spin text-blue-600"
              />

              <p className="mt-3 text-sm font-medium text-gray-600">
                Loading programs...
              </p>
            </div>
          </div>
        ) : filteredPrograms.length === 0 ? (
          /* Empty State */
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-gray-400">
              <GraduationCap size={28} />
            </div>

            <h2 className="mt-4 text-base font-bold text-gray-900">
              {programs.length === 0
                ? "No programs yet"
                : "No matching programs"}
            </h2>

            <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-gray-500">
              {programs.length === 0
                ? "Create your first academic program to get started."
                : "Try changing your search or status filter."}
            </p>

            {programs.length === 0 && (
              <Link
                href="/admin/programs/new"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700"
              >
                <Plus size={16} />
                Add Program
              </Link>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">
                      Program
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Degree
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Duration
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Featured
                    </th>

                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredPrograms.map((program) => (
                    <tr
                      key={program._id}
                      className="transition hover:bg-gray-50/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {program.image ? (
                            <img
                              src={program.image}
                              alt=""
                              className="h-11 w-11 shrink-0 rounded-lg border border-gray-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
                              <GraduationCap size={21} />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900">
                              {program.name}
                            </p>

                            <p className="mt-1 max-w-52 truncate text-xs text-gray-500">
                              /{program.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {program.degreeType}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {program.duration || "—"}
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={program.status} />
                      </td>

                      <td className="px-6 py-4">
                        {program.isFeatured ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600">
                            <Star size={14} fill="currentColor" />
                            Featured
                          </span>
                        ) : (
                          <span className="text-sm text-gray-400">
                            —
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <ProgramActions
                          program={program}
                          deleting={deletingId === program._id}
                          onDelete={handleDelete}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-gray-100 md:hidden">
              {filteredPrograms.map((program) => (
                <div key={program._id} className="p-4">
                  <div className="flex gap-3">
                    {program.image ? (
                      <img
                        src={program.image}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl border border-gray-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                        <GraduationCap size={26} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {program.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        /{program.slug}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <StatusBadge status={program.status} />

                        {program.isFeatured && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600">
                            <Star size={13} fill="currentColor" />
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-xs text-gray-500">
                        {program.degreeType}
                        {program.duration
                          ? ` · ${program.duration}`
                          : ""}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-gray-100 pt-3">
                    <ProgramActions
                      program={program}
                      deleting={deletingId === program._id}
                      onDelete={handleDelete}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 bg-gray-50/50 px-4 py-3 sm:px-6">
              <p className="text-xs text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-700">
                  {filteredPrograms.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-700">
                  {programs.length}
                </span>{" "}
                programs
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function ProgramActions({ program, deleting, onDelete }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        href={`/admin/programs/${program._id}/edit`}
        title="Edit program"
        aria-label={`Edit ${program.name}`}
        className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
      >
        <Pencil size={15} />
      </Link>

      {program.status === "active" && (
        <Link
          href={`/programs/${program.slug}`}
          target="_blank"
          rel="noreferrer"
          title="View public page"
          aria-label={`View ${program.name} public page`}
          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
        >
          <ExternalLink size={15} />
        </Link>
      )}

      <button
        type="button"
        onClick={() => onDelete(program)}
        disabled={deleting}
        title="Delete program"
        aria-label={`Delete ${program.name}`}
        className="rounded-lg border border-red-100 bg-white p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-gray-500">
          {label}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600">
          <Icon size={18} />
        </div>
      </div>

      <p className="mt-3 font-sans text-2xl font-bold tracking-tight text-gray-900">
        {value}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  const active = status === "active";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      <span
        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-gray-400"
        }`}
      />

      {active ? "Active" : "Inactive"}
    </span>
  );
}

````


---

## File: components\admin\settings\SiteSettingsEditor.js

````text
"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";

import ImageUploader from "@/components/admin/media/ImageUploader";

const defaultData = {
  universityName: "",
  departmentName: "Department of Computer Science",
  facultyName: "",

  logo: "",
  favicon: "",

  email: "",
  phone: "",
  address: "",
  websiteUrl: "",

  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    twitter: "",
  },

  footerDescription: "",
  copyrightText: "",

  seo: {
    title: "",
    description: "",
    keywords: [],
    ogImage: "",
  },
};

export default function SiteSettingsEditor() {
  const [formData, setFormData] = useState(defaultData);

  // Separate text state for the keyword input.
  // This is the important fix.
  const [keywordInput, setKeywordInput] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const response = await fetch("/api/admin/settings", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load site settings"
        );
      }

      const data = result.data || {};

      const keywords = Array.isArray(data.seo?.keywords)
        ? data.seo.keywords
        : [];

      setFormData({
        ...defaultData,
        ...data,

        socialLinks: {
          ...defaultData.socialLinks,
          ...(data.socialLinks || {}),
        },

        seo: {
          ...defaultData.seo,
          ...(data.seo || {}),
          keywords,
        },
      });

      // Convert database array to text for the input.
      setKeywordInput(keywords.join(", "));
    } catch (error) {
      console.error("Load settings error:", error);

      toast.error(
        error.message || "Failed to load site settings"
      );
    } finally {
      setLoading(false);
    }
  }

  function updateField(field, value) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function updateSocial(field, value) {
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [field]: value,
      },
    }));
  }

  function updateSeo(field, value) {
    setFormData((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        [field]: value,
      },
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);

    try {
      // Convert keyword text into an array ONLY when saving.
      const keywords = keywordInput
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean);

      const cleanedData = {
        ...formData,

        universityName: formData.universityName.trim(),
        departmentName: formData.departmentName.trim(),
        facultyName: formData.facultyName.trim(),

        logo: formData.logo.trim(),
        favicon: formData.favicon.trim(),

        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        websiteUrl: formData.websiteUrl.trim(),

        socialLinks: {
          facebook: formData.socialLinks.facebook.trim(),
          instagram: formData.socialLinks.instagram.trim(),
          linkedin: formData.socialLinks.linkedin.trim(),
          youtube: formData.socialLinks.youtube.trim(),
          twitter: formData.socialLinks.twitter.trim(),
        },

        footerDescription: formData.footerDescription.trim(),
        copyrightText: formData.copyrightText.trim(),

        seo: {
          title: formData.seo.title.trim(),
          description: formData.seo.description.trim(),
          keywords,
          ogImage: formData.seo.ogImage.trim(),
        },
      };

      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cleanedData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to save site settings"
        );
      }

      const savedData = result.data || cleanedData;

      const savedKeywords = Array.isArray(
        savedData.seo?.keywords
      )
        ? savedData.seo.keywords
        : keywords;

      setFormData({
        ...defaultData,
        ...savedData,

        socialLinks: {
          ...defaultData.socialLinks,
          ...(savedData.socialLinks || {}),
        },

        seo: {
          ...defaultData.seo,
          ...(savedData.seo || {}),
          keywords: savedKeywords,
        },
      });

      // Keep the input as normal text after saving.
      setKeywordInput(savedKeywords.join(", "));

      toast.success("Site settings updated successfully");
    } catch (error) {
      console.error("Save settings error:", error);

      toast.error(
        error.message || "Failed to save site settings"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xs">
          <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

          <p className="text-sm font-medium text-gray-600">
            Loading site settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl pb-12">
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Site Settings
            </h1>

            <p className="mt-0.5 text-xs text-gray-500">
              Manage the global information used throughout the website.
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />

            {saving
              ? "Saving Changes..."
              : "Save Changes"}
          </button>
        </div>

        {/* Website Information */}
        <Section
          title="Website Information"
          description="Basic information about the university and department."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="University Name"
              value={formData.universityName}
              onChange={(value) =>
                updateField("universityName", value)
              }
              placeholder="MNS University of Agriculture"
            />

            <Input
              label="Department Name"
              value={formData.departmentName}
              onChange={(value) =>
                updateField("departmentName", value)
              }
              placeholder="Department of Computer Science"
            />

            <Input
              label="Faculty Name"
              value={formData.facultyName}
              onChange={(value) =>
                updateField("facultyName", value)
              }
              placeholder="Faculty of Computing"
            />
          </div>
        </Section>

        {/* Branding */}
        <Section
          title="Branding"
          description="Manage the website logo and favicon."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <ImageUploader
              label="Department Logo"
              description="Upload the main department logo."
              value={formData.logo}
              onChange={(value) =>
                updateField("logo", value)
              }
              folder="settings/logo"
              aspect="aspect-square"
            />

            <ImageUploader
              label="Favicon"
              description="Upload the browser favicon."
              value={formData.favicon}
              onChange={(value) =>
                updateField("favicon", value)
              }
              folder="settings/favicon"
              aspect="aspect-square"
            />
          </div>
        </Section>

        {/* Contact */}
        <Section
          title="Contact Information"
          description="Information displayed in the header, footer and contact pages."
        >
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) =>
                  updateField("email", value)
                }
                placeholder="cs@example.edu.pk"
              />

              <Input
                label="Phone"
                value={formData.phone}
                onChange={(value) =>
                  updateField("phone", value)
                }
                placeholder="+92 61 1234567"
              />
            </div>

            <Textarea
              label="Address"
              value={formData.address}
              onChange={(value) =>
                updateField("address", value)
              }
              placeholder="Department address..."
              rows={3}
            />

            <Input
              label="Website URL"
              type="url"
              value={formData.websiteUrl}
              onChange={(value) =>
                updateField("websiteUrl", value)
              }
              placeholder="https://example.edu.pk"
            />
          </div>
        </Section>

        {/* Social Links */}
        <Section
          title="Social Media"
          description="Add the official social media profiles."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Facebook"
              value={formData.socialLinks.facebook}
              onChange={(value) =>
                updateSocial("facebook", value)
              }
              placeholder="https://facebook.com/..."
            />

            <Input
              label="Instagram"
              value={formData.socialLinks.instagram}
              onChange={(value) =>
                updateSocial("instagram", value)
              }
              placeholder="https://instagram.com/..."
            />

            <Input
              label="LinkedIn"
              value={formData.socialLinks.linkedin}
              onChange={(value) =>
                updateSocial("linkedin", value)
              }
              placeholder="https://linkedin.com/..."
            />

            <Input
              label="YouTube"
              value={formData.socialLinks.youtube}
              onChange={(value) =>
                updateSocial("youtube", value)
              }
              placeholder="https://youtube.com/..."
            />

            <Input
              label="Twitter / X"
              value={formData.socialLinks.twitter}
              onChange={(value) =>
                updateSocial("twitter", value)
              }
              placeholder="https://x.com/..."
            />
          </div>
        </Section>

        {/* Footer */}
        <Section
          title="Footer"
          description="Manage the information displayed in the website footer."
        >
          <div className="space-y-4">
            <Textarea
              label="Footer Description"
              value={formData.footerDescription}
              onChange={(value) =>
                updateField("footerDescription", value)
              }
              rows={4}
              placeholder="Short description about the department..."
            />

            <Input
              label="Copyright Text"
              value={formData.copyrightText}
              onChange={(value) =>
                updateField("copyrightText", value)
              }
              placeholder="© 2026 Department of Computer Science"
            />
          </div>
        </Section>

        {/* SEO */}
        <Section
          title="SEO Defaults"
          description="Default metadata used when a page does not provide its own SEO information."
        >
          <div className="space-y-4">
            <Input
              label="SEO Title"
              value={formData.seo.title}
              onChange={(value) =>
                updateSeo("title", value)
              }
              placeholder="Department of Computer Science"
            />

            <Textarea
              label="SEO Description"
              value={formData.seo.description}
              onChange={(value) =>
                updateSeo("description", value)
              }
              rows={4}
              placeholder="Official website of the Department of Computer Science..."
            />

            {/* KEYWORDS */}
            <div>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Keywords
                </span>

                <input
                  type="text"
                  value={keywordInput}
                  onChange={(event) => {
                    setKeywordInput(event.target.value);
                  }}
                  placeholder="computer science, university, research, BSCS"
                  className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400"
                />
              </label>

              <p className="mt-1.5 text-xs text-gray-400">
                Separate keywords with commas.
              </p>
            </div>

            <ImageUploader
              label="Default Open Graph Image"
              description="Used when sharing pages that do not have their own social image."
              value={formData.seo.ogImage}
              onChange={(value) =>
                updateSeo("ogImage", value)
              }
              folder="settings/seo"
              aspect="aspect-video"
            />
          </div>
        </Section>

        {/* Bottom Save */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />

            {saving
              ? "Saving Changes..."
              : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* --------------------------------
   Section
-------------------------------- */

function Section({
  title,
  description,
  children,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
      <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
        <h2 className="text-sm font-bold text-gray-900">
          {title}
        </h2>

        {description && (
          <p className="mt-0.5 text-xs text-gray-500">
            {description}
          </p>
        )}
      </div>

      <div className="p-6">
        {children}
      </div>
    </section>
  );
}

/* --------------------------------
   Input
-------------------------------- */

function Input({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}
      </span>

      <input
        type={type}
        value={value ?? ""}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400"
      />
    </label>
  );
}

/* --------------------------------
   Textarea
-------------------------------- */

function Textarea({
  label,
  value,
  onChange,
  placeholder = "",
  rows = 5,
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label}
      </span>

      <textarea
        value={value ?? ""}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-gray-900 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400"
      />
    </label>
  );
}
````


---

## File: components\admin\student-projects\EditStudentProjectForm.js

````text

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  X,
  Save,
  LoaderCircle,
} from "lucide-react";
import ImageUploader from "@/components/admin/media/ImageUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const emptyFormData = {
  title: "",
  slug: "",
  image: "",
  shortDescription: "",
  description: "",
  students: [{ name: "", registrationNumber: "" }],
  supervisor: "",
  category: "",
  technologies: [],
  projectUrl: "",
  githubUrl: "",
  year: new Date().getFullYear(),
  status: "ongoing",
  isFeatured: false,
  order: 0,
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function EditStudentProjectForm({ projectId }) {
  const router = useRouter();

  const [formData, setFormData] = useState(emptyFormData);
  const [technologyInput, setTechnologyInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  const loadProject = useCallback(async () => {
    if (!projectId) {
      setLoadError("Project ID is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError("");

    try {
      const response = await fetch(
        `/api/admin/student-projects/${encodeURIComponent(projectId)}`,
        { cache: "no-store" }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Failed to load project."
        );
      }

      const project = result.data ?? result.project ?? result;

      if (!project || !project._id) {
        throw new Error("The API response did not contain a project.");
      }

      setFormData({
        ...emptyFormData,
        ...project,
        students:
          Array.isArray(project.students) && project.students.length
            ? project.students.map((student) => ({
                name: student.name ?? "",
                registrationNumber: student.registrationNumber ?? "",
              }))
            : [{ name: "", registrationNumber: "" }],
        technologies: Array.isArray(project.technologies)
          ? project.technologies
          : [],
        year: project.year ?? new Date().getFullYear(),
        order: project.order ?? 0,
        isFeatured: Boolean(project.isFeatured),
        status: project.status ?? "ongoing",
      });
    } catch (error) {
      setLoadError(error.message || "Unable to load this project.");
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  function updateField(field, value) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleTitleChange(value) {
    setFormData((previous) => ({
      ...previous,
      title: value,
      // Keep the existing slug unless it is empty.
      slug: previous.slug || createSlug(value),
    }));
  }

  function addStudent() {
    setFormData((previous) => ({
      ...previous,
      students: [
        ...previous.students,
        { name: "", registrationNumber: "" },
      ],
    }));
  }

  function updateStudent(index, field, value) {
    setFormData((previous) => ({
      ...previous,
      students: previous.students.map((student, studentIndex) =>
        studentIndex === index
          ? { ...student, [field]: value }
          : student
      ),
    }));
  }

  function removeStudent(index) {
    setFormData((previous) => ({
      ...previous,
      students: previous.students.filter(
        (_, studentIndex) => studentIndex !== index
      ),
    }));
  }

  function addTechnology(event) {
    event?.preventDefault();

    const technology = technologyInput.trim();

    if (!technology) return;

    const alreadyExists = formData.technologies.some(
      (item) => item.toLowerCase() === technology.toLowerCase()
    );

    if (alreadyExists) {
      toast.info("This technology has already been added.");
      return;
    }

    updateField("technologies", [
      ...formData.technologies,
      technology,
    ]);
    setTechnologyInput("");
  }

  function removeTechnology(technologyToRemove) {
    updateField(
      "technologies",
      formData.technologies.filter(
        (technology) => technology !== technologyToRemove
      )
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Project title is required.");
      return;
    }

    if (!formData.slug.trim()) {
      toast.error("Project slug is required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin/student-projects/${encodeURIComponent(projectId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            title: formData.title.trim(),
            slug: formData.slug.trim(),
            students: formData.students.filter(
              (student) =>
                student.name.trim() ||
                student.registrationNumber.trim()
            ),
            technologies: formData.technologies,
            year: Number(formData.year),
            order: Number(formData.order),
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Failed to update project."
        );
      }

      toast.success("Student project updated successfully.");
      router.push("/admin/projects");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <LoaderCircle size={20} className="animate-spin" />
          Loading project...
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-6">
        <h2 className="font-semibold text-red-700">
          Could not load project
        </h2>
        <p className="mt-2 text-sm text-gray-600">{loadError}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={loadProject}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Try Again
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/projects")}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic information */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Basic Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Update the project title and descriptions.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Project Title *</label>
            <input
              className={inputClass}
              value={formData.title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="e.g. Smart Attendance System"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Slug *</label>
            <input
              className={inputClass}
              value={formData.slug}
              onChange={(event) =>
                updateField("slug", createSlug(event.target.value))
              }
              placeholder="smart-attendance-system"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Used in the public project URL.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Short Description *</label>
            <textarea
              className={inputClass}
              rows={3}
              value={formData.shortDescription}
              onChange={(event) =>
                updateField("shortDescription", event.target.value)
              }
              placeholder="A short summary of the project..."
              required
            />
          </div>

          <div className="md:col-span-2">
  <RichTextEditor
    label="Full Description"
    value={formData.description || ""}
    onChange={(value) => updateField("description", value)}
    placeholder="Describe the project, its features, and purpose..."
  />
</div>
        </div>
      </section>

      {/* Project image */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Project Image
        </h2>
        <p className="mb-4 mt-1 text-sm text-gray-500">
          Change the main image or keep the existing one.
        </p>

        <ImageUploader
          value={formData.image}
          onChange={(value) => updateField("image", value)}
        />
      </section>

      {/* Students */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Students
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Update the students who worked on this project.
            </p>
          </div>

          <button
            type="button"
            onClick={addStudent}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Plus size={16} />
            Add Student
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {formData.students.map((student, index) => (
            <div
              key={index}
              className="grid grid-cols-1 items-end gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-[1fr_1fr_auto]"
            >
              <div>
                <label className={labelClass}>Student Name</label>
                <input
                  className={inputClass}
                  value={student.name}
                  onChange={(event) =>
                    updateStudent(index, "name", event.target.value)
                  }
                  placeholder="Student name"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Registration Number
                </label>
                <input
                  className={inputClass}
                  value={student.registrationNumber}
                  onChange={(event) =>
                    updateStudent(
                      index,
                      "registrationNumber",
                      event.target.value
                    )
                  }
                  placeholder="Registration number"
                />
              </div>

              <button
                type="button"
                onClick={() => removeStudent(index)}
                disabled={formData.students.length === 1}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={`Remove student ${index + 1}`}
              >
                <Trash2 size={16} />
                <span className="sm:hidden">Remove</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Project details */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Project Details
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Supervisor</label>
            <input
              className={inputClass}
              value={formData.supervisor}
              onChange={(event) =>
                updateField("supervisor", event.target.value)
              }
              placeholder="Supervisor name"
            />
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <input
              className={inputClass}
              value={formData.category}
              onChange={(event) =>
                updateField("category", event.target.value)
              }
              placeholder="e.g. Web Development"
            />
          </div>

          <div>
            <label className={labelClass}>Project Year</label>
            <input
              type="number"
              className={inputClass}
              value={formData.year}
              onChange={(event) =>
                updateField("year", event.target.value)
              }
              min="1900"
              max="2200"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Status</label>
            <select
              className={inputClass}
              value={formData.status}
              onChange={(event) =>
                updateField("status", event.target.value)
              }
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Project Website URL</label>
            <input
              type="url"
              className={inputClass}
              value={formData.projectUrl}
              onChange={(event) =>
                updateField("projectUrl", event.target.value)
              }
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className={labelClass}>GitHub URL</label>
            <input
              type="url"
              className={inputClass}
              value={formData.githubUrl}
              onChange={(event) =>
                updateField("githubUrl", event.target.value)
              }
              placeholder="https://github.com/..."
            />
          </div>

          <div>
            <label className={labelClass}>Display Order</label>
            <input
              type="number"
              className={inputClass}
              value={formData.order}
              onChange={(event) =>
                updateField("order", event.target.value)
              }
              min="0"
            />
          </div>

          <div className="flex items-center pt-6">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(event) =>
                  updateField("isFeatured", event.target.checked)
                }
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Feature this project
            </label>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Technologies
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Add or remove technologies used in this project.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            className={inputClass}
            value={technologyInput}
            onChange={(event) => setTechnologyInput(event.target.value)}
            placeholder="e.g. React, Node.js, MongoDB"
            onKeyDown={(event) => {
              if (event.key === "Enter") addTechnology(event);
            }}
          />
          <button
            type="button"
            onClick={addTechnology}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {formData.technologies.map((technology) => (
            <span
              key={technology}
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
            >
              {technology}
              <button
                type="button"
                onClick={() => removeTechnology(technology)}
                className="rounded-full hover:text-blue-950"
                aria-label={`Remove ${technology}`}
              >
                <X size={14} />
              </button>
            </span>
          ))}

          {formData.technologies.length === 0 && (
            <p className="text-sm text-gray-400">
              No technologies added yet.
            </p>
          )}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          disabled={saving}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

````


---

## File: components\admin\student-projects\NewStudentProjectForm.js

````text
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  X,
  Save,
  LoaderCircle,
} from "lucide-react";
import ImageUploader from "@/components/admin/media/ImageUploader";
import RichTextEditor from "@/components/shared/RichTextEditor";

const initialFormData = {
  title: "",
  slug: "",
  image: "",
  shortDescription: "",
  description: "",
  students: [{ name: "", registrationNumber: "" }],
  supervisor: "",
  category: "",
  technologies: [],
  projectUrl: "",
  githubUrl: "",
  year: new Date().getFullYear(),
  status: "ongoing",
  isFeatured: false,
  order: 0,
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function NewStudentProjectForm() {
  const router = useRouter();

  const [formData, setFormData] = useState(initialFormData);
  const [technologyInput, setTechnologyInput] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(field, value) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleTitleChange(value) {
    setFormData((previous) => ({
      ...previous,
      title: value,
      slug: createSlug(value),
    }));
  }

  function addStudent() {
    setFormData((previous) => ({
      ...previous,
      students: [
        ...previous.students,
        { name: "", registrationNumber: "" },
      ],
    }));
  }

  function updateStudent(index, field, value) {
    setFormData((previous) => ({
      ...previous,
      students: previous.students.map((student, studentIndex) =>
        studentIndex === index
          ? { ...student, [field]: value }
          : student
      ),
    }));
  }

  function removeStudent(index) {
    setFormData((previous) => ({
      ...previous,
      students: previous.students.filter(
        (_, studentIndex) => studentIndex !== index
      ),
    }));
  }

  function addTechnology(event) {
    event.preventDefault();

    const technology = technologyInput.trim();

    if (!technology) return;

    const alreadyExists = formData.technologies.some(
      (item) => item.toLowerCase() === technology.toLowerCase()
    );

    if (alreadyExists) {
      toast.info("This technology has already been added.");
      return;
    }

    updateField("technologies", [
      ...formData.technologies,
      technology,
    ]);
    setTechnologyInput("");
  }

  function removeTechnology(technologyToRemove) {
    updateField(
      "technologies",
      formData.technologies.filter(
        (technology) => technology !== technologyToRemove
      )
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Project title is required.");
      return;
    }

    if (!formData.slug.trim()) {
      toast.error("Project slug is required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/admin/student-projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          title: formData.title.trim(),
          slug: formData.slug.trim(),
          students: formData.students.filter(
            (student) =>
              student.name.trim() ||
              student.registrationNumber.trim()
          ),
          technologies: formData.technologies,
          year: Number(formData.year),
          order: Number(formData.order),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Failed to create project."
        );
      }

      toast.success("Student project created successfully.");
      router.push("/admin/projects");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic information */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Basic Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Enter the project title and descriptions.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Project Title *</label>
            <input
              className={inputClass}
              value={formData.title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="e.g. Smart Attendance System"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Slug *</label>
            <input
              className={inputClass}
              value={formData.slug}
              onChange={(event) =>
                updateField("slug", createSlug(event.target.value))
              }
              placeholder="smart-attendance-system"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Used in the public project URL.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Short Description *</label>
            <textarea
              className={inputClass}
              rows={3}
              value={formData.shortDescription}
              onChange={(event) =>
                updateField("shortDescription", event.target.value)
              }
              placeholder="A short summary of the project..."
              required
            />
          </div>

          <div className="md:col-span-2">
  <RichTextEditor
    label="Full Description"
    value={formData.description || ""}
    onChange={(value) => updateField("description", value)}
    placeholder="Describe the project, its features, and purpose..."
  />
</div>
        </div>
      </section>

      {/* Project image */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Project Image
        </h2>
        <p className="mb-4 mt-1 text-sm text-gray-500">
          Upload or select the main project image.
        </p>

        <ImageUploader
          value={formData.image}
          onChange={(value) => updateField("image", value)}
        />
      </section>

      {/* Students */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Students
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Add the students who worked on this project.
            </p>
          </div>

          <button
            type="button"
            onClick={addStudent}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Plus size={16} />
            Add Student
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {formData.students.map((student, index) => (
            <div
              key={index}
              className="grid grid-cols-1 items-end gap-4 rounded-lg border border-gray-200 p-4 sm:grid-cols-[1fr_1fr_auto]"
            >
              <div>
                <label className={labelClass}>
                  Student Name
                </label>
                <input
                  className={inputClass}
                  value={student.name}
                  onChange={(event) =>
                    updateStudent(index, "name", event.target.value)
                  }
                  placeholder="Student name"
                />
              </div>

              <div>
                <label className={labelClass}>
                  Registration Number
                </label>
                <input
                  className={inputClass}
                  value={student.registrationNumber}
                  onChange={(event) =>
                    updateStudent(
                      index,
                      "registrationNumber",
                      event.target.value
                    )
                  }
                  placeholder="Registration number"
                />
              </div>

              <button
                type="button"
                onClick={() => removeStudent(index)}
                disabled={formData.students.length === 1}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={`Remove student ${index + 1}`}
              >
                <Trash2 size={16} />
                <span className="sm:hidden">Remove</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Project details */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Project Details
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Supervisor</label>
            <input
              className={inputClass}
              value={formData.supervisor}
              onChange={(event) =>
                updateField("supervisor", event.target.value)
              }
              placeholder="Supervisor name"
            />
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <input
              className={inputClass}
              value={formData.category}
              onChange={(event) =>
                updateField("category", event.target.value)
              }
              placeholder="e.g. Web Development"
            />
          </div>

          <div>
            <label className={labelClass}>Project Year</label>
            <input
              type="number"
              className={inputClass}
              value={formData.year}
              onChange={(event) =>
                updateField("year", event.target.value)
              }
              min="1900"
              max="2200"
              required
            />
          </div>

          <div>
            <label className={labelClass}>Status</label>
            <select
              className={inputClass}
              value={formData.status}
              onChange={(event) =>
                updateField("status", event.target.value)
              }
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Project Website URL</label>
            <input
              type="url"
              className={inputClass}
              value={formData.projectUrl}
              onChange={(event) =>
                updateField("projectUrl", event.target.value)
              }
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className={labelClass}>GitHub URL</label>
            <input
              type="url"
              className={inputClass}
              value={formData.githubUrl}
              onChange={(event) =>
                updateField("githubUrl", event.target.value)
              }
              placeholder="https://github.com/..."
            />
          </div>

          <div>
            <label className={labelClass}>Display Order</label>
            <input
              type="number"
              className={inputClass}
              value={formData.order}
              onChange={(event) =>
                updateField("order", event.target.value)
              }
              min="0"
            />
          </div>

          <div className="flex items-center pt-6">
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(event) =>
                  updateField("isFeatured", event.target.checked)
                }
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Feature this project
            </label>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Technologies
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Add languages, frameworks, and tools used in this project.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            className={inputClass}
            value={technologyInput}
            onChange={(event) => setTechnologyInput(event.target.value)}
            placeholder="e.g. React, Node.js, MongoDB"
            onKeyDown={(event) => {
              if (event.key === "Enter") addTechnology(event);
            }}
          />
          <button
            type="button"
            onClick={addTechnology}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {formData.technologies.map((technology) => (
            <span
              key={technology}
              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
            >
              {technology}
              <button
                type="button"
                onClick={() => removeTechnology(technology)}
                className="rounded-full hover:text-blue-950"
                aria-label={`Remove ${technology}`}
              >
                <X size={14} />
              </button>
            </span>
          ))}

          {formData.technologies.length === 0 && (
            <p className="text-sm text-gray-400">
              No technologies added yet.
            </p>
          )}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          disabled={saving}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}
          {saving ? "Creating..." : "Create Project"}
        </button>
      </div>
    </form>
  );
}

````


---

## File: components\admin\student-projects\StudentProjectsPage.js

````text

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  FolderKanban,
  ChevronLeft,
  ChevronRight,
  Star,
  RefreshCw,
  X,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";

const inputClass =
  "h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder:text-gray-400";

const initialFilters = {
  search: "",
  category: "",
  status: "",
  year: "",
  featured: "",
  page: 1,
};

const initialPagination = {
  total: 0,
  page: 1,
  limit: 12,
  totalPages: 0,
};

export default function StudentProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [projectToDelete, setProjectToDelete] = useState(null);

  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [pagination, setPagination] = useState(initialPagination);

  const loadProjects = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams();

      Object.entries(filters).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          params.set(key, String(value));
        }
      });

      params.set("limit", "12");

      const response = await fetch(
        `/api/admin/student-projects?${params.toString()}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load student projects");
      }

      setProjects(Array.isArray(result.data) ? result.data : []);
      setPagination({
        ...initialPagination,
        ...(result.pagination || {}),
      });
    } catch (error) {
      console.error("Load student projects error:", error);
      toast.error(error.message || "Failed to load student projects");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  function updateFilter(field, value) {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      page: 1,
    }));
  }

  function handleSearch(event) {
    event.preventDefault();
    updateFilter("search", searchInput.trim());
  }

  function resetFilters() {
    setSearchInput("");
    setFilters({ ...initialFilters });
  }

  async function deleteProject() {
    if (!projectToDelete || deletingId) return;

    const project = projectToDelete;
    setDeletingId(project._id);

    try {
      const response = await fetch(
        `/api/admin/student-projects/${project._id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete project");
      }

      toast.success("Project deleted successfully");
      setProjectToDelete(null);

      // If the last card on this page was deleted, go back one page.
      if (projects.length === 1 && filters.page > 1) {
        setFilters((prev) => ({
          ...prev,
          page: prev.page - 1,
        }));
      } else {
        await loadProjects();
      }
    } catch (error) {
      console.error("Delete project error:", error);
      toast.error(error.message || "Failed to delete project");
    } finally {
      setDeletingId("");
    }
  }

  function changePage(page) {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  }

  const currentPage = pagination.page || filters.page;
  const totalPages = pagination.totalPages || 0;

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-12">
      {/* Page header */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <FolderKanban size={20} className="text-blue-600" />

            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Student Projects
            </h1>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            Manage student projects, teams, technologies, and project links.
          </p>

          <p className="mt-2 text-xs font-medium text-gray-600">
            {pagination.total}{" "}
            {pagination.total === 1 ? "project" : "projects"} total
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-100 transition hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Project
        </Link>
      </div>

      {/* Filters */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
        <div className="border-b border-gray-100 bg-gray-50/50 p-5">
          <form
            onSubmit={handleSearch}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
          >
            <div className="relative sm:col-span-2 lg:col-span-2">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className={`${inputClass} pl-9`}
              />
            </div>

            <select
              value={filters.status}
              onChange={(event) => updateFilter("status", event.target.value)}
              className={inputClass}
              aria-label="Filter by status"
            >
              <option value="">All statuses</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>

            <input
              type="text"
              value={filters.category}
              onChange={(event) =>
                updateFilter("category", event.target.value)
              }
              placeholder="Category"
              aria-label="Filter by category"
              className={inputClass}
            />

            <input
              type="number"
              min="1900"
              max="9999"
              value={filters.year}
              onChange={(event) => updateFilter("year", event.target.value)}
              placeholder="Year"
              aria-label="Filter by year"
              className={inputClass}
            />

            <select
              value={filters.featured}
              onChange={(event) =>
                updateFilter("featured", event.target.value)
              }
              className={inputClass}
              aria-label="Filter by featured status"
            >
              <option value="">All projects</option>
              <option value="true">Featured</option>
              <option value="false">Not featured</option>
            </select>

            <div className="flex flex-wrap gap-2 sm:col-span-2 lg:col-span-6">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
              >
                <Search size={14} />
                Search
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <RefreshCw size={14} />
                Reset filters
              </button>
            </div>
          </form>
        </div>

        {/* Loading state */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

              <p className="text-sm font-medium text-gray-600">
                Loading student projects...
              </p>
            </div>
          </div>
        ) : projects.length === 0 ? (
          /* Empty state */
          <div className="p-12 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
              <FolderKanban size={22} className="text-gray-500" />
            </div>

            <h2 className="text-sm font-semibold text-gray-900">
              No projects found
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Try changing your filters or create a new project.
            </p>

            <Link
              href="/admin/projects/new"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-700"
            >
              <Plus size={14} />
              Add Project
            </Link>
          </div>
        ) : (
          <>
            {/* Project cards */}
            <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project._id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-gray-300 hover:shadow-sm"
                >
                  {/* Cover image */}
                  <div className="relative aspect-video bg-gray-100">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} cover`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <FolderKanban size={30} className="text-gray-300" />
                      </div>
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${
                          project.status === "ongoing"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {project.status || "completed"}
                      </span>

                      {project.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-gray-700 shadow-sm">
                          <Star
                            size={11}
                            className="text-amber-500"
                            fill="currentColor"
                          />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="space-y-3 p-4">
                    <div>
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-blue-600">
                        {project.category || "Uncategorized"} · {project.year}
                      </p>

                      <h2 className="line-clamp-1 text-sm font-bold text-gray-900">
                        {project.title}
                      </h2>

                      <p className="mt-1 line-clamp-2 min-h-9 text-xs leading-relaxed text-gray-500">
                        {project.shortDescription ||
                          "No short description provided."}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex min-h-6 flex-wrap gap-1.5">
                      {(project.technologies || [])
                        .slice(0, 3)
                        .map((technology, index) => (
                          <span
                            key={`${technology}-${index}`}
                            className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-[10px] text-gray-600"
                          >
                            {technology}
                          </span>
                        ))}

                      {(project.technologies || []).length > 3 && (
                        <span className="px-1 py-1 text-[10px] text-gray-500">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Card actions */}
                    <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-[11px] text-gray-500">
                        {project.students?.length || 0} team member(s)
                      </span>

                      <div className="flex items-center gap-1">
                        {project.slug && (
                          <a
                            href={`/projects/${project.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Open live project"
                            aria-label={`Open live project: ${project.title}`}
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}

                        <Link
                          href={`/admin/projects/${project._id}/edit`}
                          title="Edit project"
                          aria-label={`Edit ${project.title}`}
                          className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                        >
                          <Pencil size={15} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setProjectToDelete(project)}
                          title="Delete project"
                          aria-label={`Delete ${project.title}`}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-gray-500">
                Page {currentPage} of {Math.max(totalPages, 1)}
                {" · "}
                {pagination.total} results
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1 || loading}
                  onClick={() => changePage(currentPage - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={currentPage >= totalPages || loading}
                  onClick={() => changePage(currentPage + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* React delete confirmation modal */}
      {projectToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !deletingId
            ) {
              setProjectToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-project-title"
            aria-describedby="delete-project-description"
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
              <AlertTriangle size={21} className="text-red-600" />
            </div>

            <div className="flex items-start justify-between gap-4">
              <h2
                id="delete-project-title"
                className="text-base font-bold text-gray-900"
              >
                Delete student project?
              </h2>

              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setProjectToDelete(null)}
                aria-label="Close confirmation"
                className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            <p
              id="delete-project-description"
              className="mt-2 text-sm leading-relaxed text-gray-500"
            >
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-800">
                {projectToDelete.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setProjectToDelete(null)}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={deleteProject}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deletingId ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <Trash2 size={15} />
                )}

                {deletingId ? "Deleting..." : "Delete Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

````


---

## File: components\BackButton.js

````text
"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton({
  fallbackUrl = "/research",
  label = "Go back",
}) {
  const router = useRouter();

  function handleBack() {
    try {
      const referrer = document.referrer;

      if (referrer) {
        try {
          const previousUrl = new URL(referrer);

          if (previousUrl.origin === window.location.origin) {
            router.back();
            return;
          }
        } catch (error) {
          console.error("Failed to parse referrer URL:", error);
        }
      }

      router.push(fallbackUrl);
    } catch (error) {
      console.error("Back navigation failed:", error);
      window.location.href = fallbackUrl;
    }
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-amber-400"
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
}
````


---

## File: components\home\AchievementsSection.js

````text
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AchievementsSection({ achievements }) {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section className="bg-slate-900 py-24 text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Recognition</span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">Department Achievements</h2>
          </div>
          <Link href="/achievements" className="text-sm font-semibold text-blue-300 hover:text-white transition">
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {achievements.slice(0, 4).map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ x: idx % 2 === 0 ? -20 : 20 }}
whileInView={{ x: 0 }}
viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl bg-white/5 p-8 backdrop-blur-md ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between text-xs text-blue-300 font-medium mb-3">
                <span>{item.category}</span>
                <span>{item.organization}</span>
              </div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.shortDescription}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
````


---

## File: components\home\HeroSection.js

````text
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HeroCarousel({ hero }) {
  const images = hero?.images?.filter((img) => img.isActive) || [];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <div className="relative h-[55vh] sm:h-[70vh] w-full overflow-hidden bg-gray-900">
      {images.map((img, index) => (
        <motion.div
          key={img._id || index}
          initial={false}
          animate={{
            opacity: index === currentIndex ? 1 : 0,
            scale: index === currentIndex ? 1 : 1.05,
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 h-full w-full"
        >
          <Image
            src={img.url}
            alt={hero.title || "Department Hero"}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      ))}

      {/* Dark Overlay matching university deep blue theme */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0c3559]/85 via-[#0c3559]/60 to-transparent z-10" />

      {/* Content Layer */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-8 lg:px-12">
      <motion.div
  initial={{ y: 18, scale: 0.99 }}
  animate={{ y: 0, scale: 1 }}
  transition={{
    duration: 0.75,
    delay: 0.1,
    ease: [0.22, 1, 0.36, 1],
  }}
  className="max-w-3xl"
>
          <span className="mb-3 inline-block rounded-full bg-blue-600/30 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-blue-200 backdrop-blur-md">
            Official Department Portal
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
            {hero.title}
          </h1>
          <p className="mt-2.5 text-base font-medium text-blue-100 sm:text-xl">
            {hero.subtitle}
          </p>
          <p className="mt-2.5 text-xs text-gray-300 sm:text-base leading-relaxed line-clamp-3">
            {hero.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {hero.primaryButtonText && (
              <Link
                href={hero.primaryButtonUrl || "#"}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-blue-500/25"
              >
                {hero.primaryButtonText}
              </Link>
            )}
            {hero.secondaryButtonText && (
              <Link
                href={hero.secondaryButtonUrl || "#"}
                className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                {hero.secondaryButtonText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>

      {/* Carousel Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index ? "w-6 bg-blue-500" : "w-2 bg-white/50"
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
````


---

## File: components\home\IntroductionSection.js

````text
"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function IntroductionSection({ introduction, hodMessage }) {
  if (!introduction && !hodMessage) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Introduction Overview */}
        {introduction && (
          <motion.div
          initial={{ x: -30 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Overview
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {introduction.title}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {introduction.content}
            </p>
            {introduction.image && (
              <div className="relative mt-6 h-64 w-full overflow-hidden rounded-2xl shadow-md">
                <Image
                  src={introduction.image}
                  alt={introduction.title || "Introduction"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90} // Ensures high visual fidelity without compromising quality
                  className="object-contain transition duration-500 hover:scale-105"
                />
              </div>
            )}
          </motion.div>
        )}

        {/* HOD Message */}
        {hodMessage && (
          <motion.div
          initial={{ x: 30 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl sm:p-10"
          >
            <div className="flex items-center gap-4">
              {hodMessage.image && (
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-blue-400">
                  <Image
                    src={hodMessage.image}
                    alt={hodMessage.name || "HOD"}
                    fill
                    quality={90}
                    className="object-contain"
                  />
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold">{hodMessage.name}</h3>
                <p className="text-xs text-blue-300">{hodMessage.designation}</p>
              </div>
            </div>
            <blockquote className="mt-6 text-slate-300 italic leading-relaxed text-sm">
              &ldquo;{hodMessage.message}&rdquo;
            </blockquote>
          </motion.div>
        )}
      </div>
    </section>
  );
}
````


---

## File: components\home\NewsEventsNoticesSection.js

````text
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NewsEventsNoticesSection({ news, events, notices }) {
  const hasContent = (news && news.length > 0) || (events && events.length > 0) || (notices && notices.length > 0);
  if (!hasContent) return null;

  return (
    <section className="bg-slate-100/60 py-24 border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Latest News */}
          {news && news.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Latest News</h3>
                <Link href="/news" className="text-xs font-semibold text-blue-600 hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {news.slice(0, 3).map((item, idx) => (
                  <motion.div
                    key={item._id || idx}
                    initial={{ y: 10 }}
whileInView={{ y: 0 }}
viewport={{ once: true, amount: 0.1 }}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5"
                  >
                    <span className="text-[11px] font-semibold text-blue-600">
                      {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : ""}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{item.title}</h4>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">{item.excerpt}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Events */}
          {events && events.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Upcoming Events</h3>
                <Link href="/events" className="text-xs font-semibold text-blue-600 hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {events.slice(0, 3).map((ev, idx) => (
                  <motion.div
                    key={ev._id || idx}
                    initial={{ y: 10 }}
whileInView={{ y: 0 }}
viewport={{ once: true, amount: 0.1 }}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5"
                  >
                    <span className="text-[11px] font-semibold text-emerald-600">
                      {ev.eventDate ? new Date(ev.eventDate).toLocaleDateString() : ""} {ev.startTime && `• ${ev.startTime}`}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{ev.title}</h4>
                    <p className="text-xs text-slate-600 mt-2">{ev.location || "Campus Venue"}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Notices */}
          {notices && notices.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Notices</h3>
                <Link href="/notices" className="text-xs font-semibold text-blue-600 hover:underline">View All</Link>
              </div>
              <div className="space-y-4">
                {notices.slice(0, 3).map((notice, idx) => (
                  <motion.div
                    key={notice._id || idx}
                    initial={{ y: 10 }}
whileInView={{ y: 0 }}
viewport={{ once: true, amount: 0.1 }}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5 border-l-4 border-blue-600"
                  >
                    <span className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide">{notice.category}</span>
                    <h4 className="font-bold text-slate-900 text-sm mt-1">{notice.title}</h4>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">{notice.content}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
````


---

## File: components\home\ProjectsSection.js

````text
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProjectsSection({ projects }) {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Featured Student Projects</h2>
        </div>
        <Link href="/projects" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition">
          View All &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((proj, idx) => (
          <motion.div
            key={proj._id || idx}
            initial={{ y: 20 }}
whileInView={{ y: 0 }}
viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 transition hover:shadow-md"
          >
            <div>
              {proj.image && (
                <img src={proj.image} alt={proj.title} className="h-44 w-full rounded-2xl object-cover mb-4" />
              )}
              <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                {proj.category || "General"}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{proj.title}</h3>
              <p className="mt-2 text-xs text-slate-600 line-clamp-2">{proj.shortDescription}</p>

              {proj.technologies && proj.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span>By: {proj.students?.[0]?.name || "Student Team"}</span>
              <Link href={`/projects/${proj.slug}`} className="font-semibold text-blue-600 hover:underline">
                Details &rarr;
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
````


---

## File: components\home\StatisticsSection.js

````text
"use client";

import { motion } from "framer-motion";

export default function StatisticsSection({ statistics }) {
  if (!statistics || statistics.length === 0) return null;

  return (
    <section className="bg-white py-16 border-y border-gray-200">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {statistics.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1, ease: "easeOut" }}
              className={`flex flex-col items-center justify-center text-center ${
                idx !== 0 ? "pt-8 sm:pt-0" : ""
              }`}
            >
              <span className="text-4xl font-extrabold tracking-tight text-blue-900 sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-sm font-medium tracking-wide text-gray-500 uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
````


---

## File: components\home\VisionMissionObjectivesSection.js

````text
"use client";
import { motion } from "framer-motion";
import RichTextDisplay from "@/components/shared/RichTextDisplay";

export default function VisionMissionObjectivesSection({ vision, mission, objectives, scope }) {
  if (!vision && !mission && (!objectives || objectives.length === 0) && !scope) return null;

  return (
    <section className="bg-blue-50/40 py-20 border-y border-blue-100/60">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 space-y-8">
        
        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {vision && (
            <motion.div whileHover={{ y: -3 }} className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-900/5">
              <h3 className="text-xl font-bold text-blue-900">Our Vision</h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{vision}</p>
            </motion.div>
          )}
          {mission && (
            <motion.div whileHover={{ y: -3 }} className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-900/5">
              <h3 className="text-xl font-bold text-blue-900">Our Mission</h3>
              <p className="mt-5 text-sm text-slate-600 leading-relaxed">{mission}</p>
            </motion.div>
          )}
        </div>

        {/* Objectives */}
        {objectives && objectives.length > 0 && (
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-900/5">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Department Objectives</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Scope */}
        {scope && (
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-900/5">
            <h3 className="text-xl font-bold text-blue-900">Academic Scope</h3>
            <RichTextDisplay
  content={scope}
  className="academic-scope"
/>
          </div>
        )}

      </div>
    </section>
  );
}
````


---

## File: components\layout\Footer.js

````text
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer({ settings }) {
  const universityName =
    settings?.universityName || "MNSUAM";

  const departmentName =
    settings?.departmentName ||
    "Department of Computer Science";

  const logo =
    settings?.logo || "";

  const footerDescription =
    settings?.footerDescription ||
    "Committed to excellence in teaching, innovative software engineering research, and empowering the next generation of computing professionals for modern technological advancement.";

  const address =
    settings?.address || "";

  const email =
    settings?.email || "";

  const phone =
    settings?.phone || "";

  const copyrightText =
    settings?.copyrightText ||
    `© ${new Date().getFullYear()} ${departmentName}, ${universityName}. All rights reserved.`;

  const socialLinks =
    settings?.socialLinks || {};

  const socials = [
    {
      key: "facebook",
      url: socialLinks.facebook,
      icon: <FaFacebookF />,
      label: "Facebook",
    },
    {
      key: "instagram",
      url: socialLinks.instagram,
      icon: <FaInstagram />,
      label: "Instagram",
    },
    {
      key: "linkedin",
      url: socialLinks.linkedin,
      icon: <FaLinkedinIn />,
      label: "LinkedIn",
    },
    {
      key: "youtube",
      url: socialLinks.youtube,
      icon: <FaYoutube />,
      label: "YouTube",
    },
    {
      key: "twitter",
      url: socialLinks.twitter,
      icon: <FaXTwitter />,
      label: "X",
    },
  ].filter((social) => social.url);

  return (
    <footer className="border-t border-blue-900 bg-[#0b2545] font-sans text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-3">

        {/* Department Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {logo ? (
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-blue-800 bg-white/10">
                <Image
                  src={logo}
                  alt={departmentName}
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                  quality={100}
                />
              </div>
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 font-bold text-blue-950 shadow-md">
                <GraduationCap size={22} />
              </div>
            )}

            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                {universityName}
              </p>

              <h2 className="truncate text-base font-black tracking-tight text-white">
                {departmentName}
              </h2>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-blue-200">
            {footerDescription}
          </p>

          {/* Social Links */}
          {socials.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              {socials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-blue-800 bg-blue-950/40 text-sm text-blue-200 transition hover:border-amber-400 hover:bg-amber-400 hover:text-blue-950"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
            Quick Links
          </h3>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              href="/about"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              About Department
            </Link>

            <Link
              href="/programs"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              Programs
            </Link>

            <Link
              href="/faculty"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              Faculty Directory
            </Link>

            <Link
              href="/research"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              Research & Labs
            </Link>

            <Link
              href="/projects"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              Student Projects
            </Link>

            <Link
              href="/contact"
              className="py-1 text-blue-200 transition hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
            Contact & Location
          </h3>

          <div className="space-y-3 text-xs text-blue-200">

            {/* Address */}
            {address && (
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-400"
                />

                <span>{address}</span>
              </div>
            )}

            {/* Email */}
            {email && (
              <div className="flex items-center gap-2.5">
                <Mail
                  size={16}
                  className="shrink-0 text-amber-400"
                />

                <a
                  href={`mailto:${email}`}
                  className="transition hover:text-white"
                >
                  {email}
                </a>
              </div>
            )}

            {/* Phone */}
            {phone && (
              <div className="flex items-center gap-2.5">
                <Phone
                  size={16}
                  className="shrink-0 text-amber-400"
                />

                <a
                  href={`tel:${phone}`}
                  className="transition hover:text-white"
                >
                  {phone}
                </a>
              </div>
            )}

            {/* No Contact Information */}
            {!address && !email && !phone && (
              <p className="text-blue-300">
                Contact information is currently unavailable.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-900/80 bg-[#091f3a]">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-blue-300 sm:px-8">
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
}
````


---

## File: components\layout\Header.js

````text
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Menu, X, MapPin, GraduationCap, ChevronDown } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Faculty", href: "/faculty" },
  {
    label: "Research",
    children: [
      {
        label: "Research Areas",
        href: "/research/areas",
        description: "Fields and themes we work in",
      },
      {
        label: "Research Projects",
        href: "/research/projects",
        description: "Ongoing and completed studies",
      },
      {
        label: "Publications",
        href: "/research/publications",
        description: "Research papers, journals, and articles",
      },
      {
        label: "Laboratories",
        href: "/research/laboratories",
        description: "Research labs and facilities",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ settings }) {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(null);
  const [desktopSubOpen, setDesktopSubOpen] = useState(null);

  const menuRef = useRef(null);
  const navRef = useRef(null);

  const departmentName =
    settings?.departmentName || "Department of Computer Science";
  const universityName = settings?.universityName || "MNSUAM";
  const address = settings?.address || "";
  const facultyName = settings?.facultyName || "Faculty Of Computing";
  const logo = settings?.logo || "";

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const isGroupActive = (link) =>
    link.children
      ? link.children.some((child) => isActive(child.href))
      : isActive(link.href);

  useEffect(() => {
    function handleMouseDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
      if (navRef.current && !navRef.current.contains(event.target)) {
        setDesktopSubOpen(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDesktopSubOpen(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSubOpen(null);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white font-sans shadow-sm">
        {/* Main Department Header */}
        <div
          className="relative border-b border-gray-200/80 bg-white"
          ref={menuRef}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:h-20 sm:px-8">
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2.5 pr-2 sm:gap-3.5"
            >
              {logo ? (
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-blue-100 bg-blue-50/50 sm:h-12 sm:w-12">
                  <Image
                    src={logo}
                    alt={departmentName}
                    fill
                    sizes="(max-width: 640px) 36px, 48px"
                    className="object-contain p-1"
                    quality={100}
                  />
                </div>
              ) : (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-amber-400 shadow-md sm:h-12 sm:w-12">
                  <GraduationCap size={22} className="sm:h-6 sm:w-6" />
                </div>
              )}

              <div className="min-w-0">
                <p className="truncate text-[9px] font-bold uppercase tracking-wider text-blue-900 sm:text-[11px]">
                  {universityName}
                </p>
                <p className="truncate text-xs font-black tracking-tight text-blue-950 sm:text-sm md:text-lg">
                  {departmentName}
                </p>
              </div>
            </Link>

            {/* Location Badge */}
            {address && (
              <div className="hidden shrink-0 items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 lg:flex">
                <MapPin size={15} className="shrink-0 text-blue-900" />
                <span className="font-medium">{address}</span>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="shrink-0 rounded-lg p-2 text-blue-950 transition hover:bg-blue-50 lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`absolute left-0 top-full w-full origin-top overflow-y-auto border-b border-blue-900 bg-[#0c3559] text-white shadow-2xl transition-all duration-300 ease-in-out lg:hidden ${
              mobileOpen
                ? "visible max-h-160 py-4 opacity-100"
                : "invisible max-h-0 border-none py-0 opacity-0"
            }`}
          >
            <nav className="flex flex-col gap-1 px-3">
              {links.map((link) => {
                const active = isGroupActive(link);
                const itemClass = `flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition hover:bg-blue-900/60 hover:text-amber-400 sm:text-sm ${
                  active ? "text-amber-400" : "text-blue-100"
                }`;

                if (!link.children) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMobile}
                      className={itemClass}
                    >
                      <span>{link.label}</span>
                    </Link>
                  );
                }

                const open = mobileSubOpen === link.label;

                return (
                  <div key={link.label}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() =>
                        setMobileSubOpen(open ? null : link.label)
                      }
                      className={itemClass}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {open && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-blue-800/80 pl-3">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={closeMobile}
                            className={`rounded-lg px-3 py-2 text-xs transition hover:bg-blue-900/60 hover:text-amber-400 sm:text-sm ${
                              isActive(child.href)
                                ? "text-amber-400"
                                : "text-blue-100"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {address && (
                <div className="mt-3 flex items-center gap-2 border-t border-blue-800/80 px-3 py-2 pt-3 text-xs text-blue-200">
                  <MapPin size={14} className="shrink-0 text-amber-400" />
                  <span>{address}</span>
                </div>
              )}
            </nav>
          </div>
        </div>

        {/* Primary Navigation (desktop) */}
        <nav
          ref={navRef}
          className="hidden bg-[#0c3559] text-white shadow-md lg:block"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
            <div className="flex items-center space-x-1 py-2 text-sm font-medium">
              {links.map((link) => {
                const active = isGroupActive(link);
                const itemClass = `rounded-md px-4 py-2 text-xs font-medium uppercase tracking-wide transition hover:bg-blue-950/60 hover:text-white ${
                  active ? "bg-blue-950/60 text-white" : "text-blue-100"
                }`;

                if (!link.children) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={itemClass}
                    >
                      {link.label}
                    </Link>
                  );
                }

                const open = desktopSubOpen === link.label;

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setDesktopSubOpen(link.label)}
                    onMouseLeave={() => setDesktopSubOpen(null)}
                  >
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={open}
                      onClick={() => setDesktopSubOpen(link.label)}
                      className={`${itemClass} inline-flex items-center gap-1`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {open && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full z-50 w-72 pt-1"
                      >
                        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              onClick={() => setDesktopSubOpen(null)}
                              className={`block px-4 py-3 transition hover:bg-blue-50 ${
                                isActive(child.href) ? "bg-blue-50" : ""
                              }`}
                            >
                              <span className="block text-sm font-semibold normal-case tracking-normal text-blue-950">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs normal-case tracking-normal text-slate-500">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded border border-blue-900 bg-blue-950/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {facultyName}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity lg:hidden"
        />
      )}
    </>
  );
}
````


---

## File: components\programs\ProgramCard.js

````text
import Link from "next/link";


function getPlainText(html = "") {
  return String(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ProgramCard({ program }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/programs/${program.slug}`}
        className="block"
        aria-label={`View ${program.name}`}
      >
        <div className="relative aspect-video overflow-hidden bg-gray-100">
          {program.image ? (
            <img
              src={program.image}
              alt={program.name}
              width={program.imageWidth || undefined}
              height={program.imageHeight || undefined}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <span className="text-sm">Program image will be availible soon</span>
            </div>
          )}

          {program.isFeatured && (
            <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {program.degreeType}
        </p>

        <h2 className="mt-2 text-lg font-bold text-gray-900">
          <Link
            href={`/programs/${program.slug}`}
            className="hover:text-blue-700"
          >
            {program.name}
          </Link>
        </h2>

        {program.shortDescription && (
  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
    {getPlainText(program.shortDescription)}
  </p>
)}

        {program.duration && (
          <p className="mt-3 text-sm text-gray-500">
            <span className="font-medium text-gray-700">Duration:</span>{" "}
            {program.duration}
          </p>
        )}

        <div className="mt-auto pt-5">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View program <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
````


---

## File: components\programs\ProgramsBrowser.js

````text
"use client";

import { useMemo, useState } from "react";
import ProgramCard from "./ProgramCard";

export default function ProgramsBrowser({ programs = [] }) {
  const [search, setSearch] = useState("");
  const [degreeType, setDegreeType] = useState("all");

  const degreeTypes = useMemo(
    () => [...new Set(programs.map((program) => program.degreeType).filter(Boolean))].sort(),
    [programs]
  );

  const filteredPrograms = useMemo(() => {
    const query = search.trim().toLowerCase();

    return programs.filter((program) => {
      const matchesDegree =
        degreeType === "all" || program.degreeType === degreeType;

      const searchableText = [
        program.name,
        program.shortDescription,
        program.degreeType,
        program.duration,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesDegree && (!query || searchableText.includes(query));
    });
  }, [programs, search, degreeType]);

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:grid-cols-[1fr_240px] sm:p-5">
        <div>
          <label
            htmlFor="program-search"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Search programs
          </label>
          <input
            id="program-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by program name or keyword..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="degree-filter"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Degree type
          </label>
          <select
            id="degree-filter"
            value={degreeType}
            onChange={(event) => setDegreeType(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All degree types</option>
            {degreeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-sm text-gray-600" aria-live="polite">
          {filteredPrograms.length}{" "}
          {filteredPrograms.length === 1 ? "program" : "programs"} found
        </p>

        {(search || degreeType !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setDegreeType("all");
            }}
            className="text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredPrograms.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program._id} program={program} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-gray-900">
            No programs found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Try another search term or choose a different degree type.
          </p>
        </div>
      )}
    </div>
  );
}

````


---

## File: components\research\ResearchAreasClient.js

````text
"use client";

import { useState } from "react";
import {
  CollaborationCTA,
  EmptyState,
  ErrorState,
  PageHero,
  ProjectSkeleton,
  ResearchAreaCard,
  readResponse,
} from "./ResearchUI";

export default function ResearchAreasClient({
  initialAreas = [],
  initialError = false,
}) {
  const [areas, setAreas] = useState(initialAreas);
  const [error, setError] = useState(
    initialError ? "Research areas could not be loaded from the server." : ""
  );
  const [loading, setLoading] = useState(false);

  async function reload() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/research/areas", {
        cache: "no-store",
      });
      const result = await readResponse(response);
      setAreas(result.data || []);
    } catch (err) {
      setError(err.message || "Unable to load research areas.");
    } finally {
      setLoading(false);
    }
  }

  // Featured areas first; sort is stable so admin "order" is kept otherwise.
  const sortedAreas = [...areas].sort(
    (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <PageHero
        crumb="Research Areas"
        eyebrow="Areas of expertise"
        title="Our research"
        highlight="areas"
        description="Discover the themes and specialist fields guiding our department's research and academic inquiry."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <ProjectSkeleton key={item} />
              ))}
            </div>
          ) : sortedAreas.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedAreas.map((area) => (
                <ResearchAreaCard key={area._id || area.slug} area={area} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No research areas yet"
              description="Research areas will appear here once they have been published."
            />
          )}
        </div>
      </section>

      <CollaborationCTA />
    </main>
  );
}
````


---

## File: components\research\ResearchProjectsClient.js

````text
"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import {
  CollaborationCTA,
  EmptyState,
  ErrorState,
  PageHero,
  ProjectSkeleton,
  ResearchProjectCard,
  readResponse,
} from "./ResearchUI";

const PAGE_SIZE = 9;

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500";
const selectClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

export default function ResearchProjectsClient({
  initialResult,
  initialError = false,
}) {
  // Distinct area names come from the server render, so no extra request is needed.
  const areas = initialResult?.areas || [];

  const [projects, setProjects] = useState(initialResult?.projects || []);
  const [total, setTotal] = useState(initialResult?.total || 0);
  const [totalPages, setTotalPages] = useState(initialResult?.totalPages || 0);
  const [error, setError] = useState(
    initialError ? "Research projects could not be loaded from the server." : ""
  );
  const [loading, setLoading] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [researchArea, setResearchArea] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const skipInitialFetch = useRef(true);

  useEffect(() => {
    // The first page of data is already rendered by the server.
    // Skip the initial fetch, but still allow Retry after a server error.
    if (skipInitialFetch.current) {
      skipInitialFetch.current = false;
      return;
    }

    let cancelled = false;

    async function loadProjects() {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_SIZE),
        search,
        status,
        researchArea,
        sort,
      });

      try {
        const response = await fetch(
          `/api/research/projects?${params.toString()}`,
          { cache: "no-store" }
        );
        const result = await readResponse(response);

        if (cancelled) return;

        setProjects(result.projects || []);
        setTotal(result.total || 0);
        setTotalPages(result.totalPages || 0);
      } catch (err) {
        if (cancelled) return;

        setError(err.message || "Unable to load research projects.");
        setProjects([]);
        setTotal(0);
        setTotalPages(0);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, [page, search, status, researchArea, sort, refreshCount]);

  const applySearch = () => {
    setSearch(searchInput.trim());
    setPage(1);
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setStatus("all");
    setResearchArea("all");
    setSort("newest");
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(search) ||
    status !== "all" ||
    researchArea !== "all" ||
    sort !== "newest";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <PageHero
        crumb="Research Projects"
        eyebrow="Research portfolio"
        title="Research"
        highlight="projects"
        description="Explore ongoing initiatives, completed studies, and projects led by our researchers and collaborators."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {error ? (
            <ErrorState
              message={error}
              onRetry={() => setRefreshCount((count) => count + 1)}
            />
          ) : (
            <>
              {/* Filters */}
              <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(150px,1fr))]">
                  <div>
                    <label htmlFor="research-search" className={labelClass}>
                      Search projects
                    </label>

                    <div className="flex gap-2">
                      <div className="relative min-w-0 flex-1">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <input
                          id="research-search"
                          type="search"
                          value={searchInput}
                          onChange={(event) =>
                            setSearchInput(event.target.value)
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter") applySearch();
                          }}
                          placeholder="Search projects..."
                          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={applySearch}
                        disabled={loading}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Search className="h-4 w-4" />
                        Search
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="research-status" className={labelClass}>
                      Project status
                    </label>

                    <select
                      id="research-status"
                      value={status}
                      onChange={(event) => {
                        setStatus(event.target.value);
                        setPage(1);
                      }}
                      className={selectClass}
                    >
                      <option value="all">All statuses</option>
                      <option value="planned">Planned</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="research-area" className={labelClass}>
                      Research area
                    </label>

                    <select
                      id="research-area"
                      value={researchArea}
                      onChange={(event) => {
                        setResearchArea(event.target.value);
                        setPage(1);
                      }}
                      className={selectClass}
                    >
                      <option value="all">All research areas</option>
                      {areas.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="research-sort" className={labelClass}>
                      Sort by
                    </label>

                    <select
                      id="research-sort"
                      value={sort}
                      onChange={(event) => {
                        setSort(event.target.value);
                        setPage(1);
                      }}
                      className={selectClass}
                    >
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                      <option value="title">Title A–Z</option>
                    </select>
                  </div>
                </div>

                {hasActiveFilters ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <p className="text-sm text-slate-500">
                      Filters are applied to the project list.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950"
                    >
                      <X className="h-4 w-4" />
                      Clear filters
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Results summary */}
              <p className="mb-6 text-sm text-slate-600">
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-800 border-t-transparent" />
                    Updating projects...
                  </span>
                ) : (
                  <>
                    Showing{" "}
                    <span className="font-bold text-blue-950">
                      {projects.length}
                    </span>{" "}
                    of <span className="font-bold text-blue-950">{total}</span>{" "}
                    {total === 1 ? "project" : "projects"}
                  </>
                )}
              </p>

              {/* Results */}
              <div className="relative">
                {loading && projects.length > 0 ? (
                  <div className="absolute inset-0 z-10 rounded-2xl bg-slate-50/50 backdrop-blur-[1px]" />
                ) : null}

                {loading && projects.length === 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                      <ProjectSkeleton key={item} />
                    ))}
                  </div>
                ) : projects.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                      <ResearchProjectCard
                        key={project._id || project.slug}
                        project={project}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title={
                      total === 0 && !hasActiveFilters
                        ? "No projects to show yet"
                        : hasActiveFilters
                        ? "No matching projects"
                        : "No projects to show yet"
                    }
                    description={
                      total === 0 && !hasActiveFilters
                        ? "Projects will appear here once the department publishes them."
                        : hasActiveFilters
                        ? "Try changing your search terms or filters to find other research projects."
                        : "Projects will appear here once the department publishes them."
                    }
                    onClear={hasActiveFilters ? clearFilters : undefined}
                  />
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 ? (
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
                  <p className="text-sm text-slate-500">
                    Page{" "}
                    <span className="font-semibold text-slate-800">{page}</span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-800">
                      {totalPages}
                    </span>
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={page <= 1 || loading}
                      onClick={() =>
                        setPage((current) => Math.max(1, current - 1))
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>

                    <button
                      type="button"
                      disabled={page >= totalPages || loading}
                      onClick={() =>
                        setPage((current) => Math.min(totalPages, current + 1))
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      <CollaborationCTA />
    </main>
  );
}

````


---

## File: components\research\ResearchUI.js

````text
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileText,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export async function readResponse(response) {
  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok || result?.success === false) {
    throw new Error(result?.message || "Something went wrong.");
  }

  return result;
}

export function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

export function statusStyle(status) {
  const styles = {
    planned: "bg-amber-50 text-amber-800 ring-amber-200",
    ongoing: "bg-blue-50 text-blue-800 ring-blue-200",
    completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };

  return (
    styles[String(status || "").toLowerCase()] ||
    "bg-slate-100 text-slate-700 ring-slate-200"
  );
}


export function PageHero({
  crumb,
  eyebrow,
  title,
  highlight,
  description,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-blue-950 px-5 py-12 text-white sm:py-16 lg:px-8 lg:py-20 xl:py-24">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage: "linear-gradient(to bottom, black, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black, transparent 95%)",
        }}
      />

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-400/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 -z-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-y-2 text-xs text-blue-200 sm:mb-10 sm:text-sm"
        >
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>

          <span className="mx-2 text-white/40">/</span>

          <span className="transition hover:text-white">
            Research
          </span>

          <span className="mx-2 text-white/40">/</span>

          <span className="font-semibold text-amber-300">{crumb}</span>
        </nav>

        {/* Hero content */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(250px,0.7fr)] lg:gap-12 xl:gap-16">
          {/* Text */}
          <div className="min-w-0">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3.5 py-2 sm:mb-6">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300 sm:text-xs">
                {eyebrow}
              </p>
            </div>

            <h1 className="max-w-5xl text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
              <span className="block">{title}</span>

              {highlight ? (
                <span className="mt-2 block text-amber-400">
                  {highlight}
                </span>
              ) : null}
            </h1>

            {description ? (
              <p className="mt-6 max-w-3xl text-sm leading-7 text-blue-100 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg lg:leading-8">
                {description}
              </p>
            ) : null}

            <div className="mt-7 flex items-center gap-3 sm:mt-9">
              <span className="h-1 w-12 rounded-full bg-amber-400" />
              <span className="h-px w-20 bg-white/25" />
            </div>
          </div>

          {/* Decorative research visual — desktop only */}
          <div
            aria-hidden="true"
            className="relative hidden min-h-75 items-center justify-center lg:flex xl:min-h-87.5"
          >
            {/* Orbital rings */}
            <div className="absolute h-64 w-64 rounded-full border border-blue-300/20 xl:h-80 xl:w-80" />
            <div className="absolute h-48 w-48 rounded-full border border-amber-300/30 xl:h-60 xl:w-60" />
            <div className="absolute h-36 w-36 rounded-full bg-blue-400/10 blur-2xl xl:h-44 xl:w-44" />

            {/* Center icon */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.07] shadow-2xl shadow-black/20 backdrop-blur-sm xl:h-32 xl:w-32">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                className="h-16 w-16 text-amber-300 xl:h-18 xl:w-18"
              >
                <circle
                  cx="27"
                  cy="27"
                  r="17"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <path
                  d="m39 39 13 13M20 27h14M27 20v14"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="48"
                  cy="15"
                  r="4"
                  fill="#60A5FA"
                />
                <circle
                  cx="12"
                  cy="48"
                  r="3"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* Floating accent points */}
            <span className="absolute right-[18%] top-[18%] h-3 w-3 rounded-full bg-amber-400 shadow-lg shadow-amber-400/40" />
            <span className="absolute bottom-[20%] left-[16%] h-2.5 w-2.5 rounded-full bg-blue-300 shadow-lg shadow-blue-300/40" />
            <span className="absolute bottom-[18%] right-[24%] h-2 w-2 rounded-full bg-white/70" />

            {/* Small information panel */}
            <div className="absolute bottom-3 right-0 max-w-57.5 rounded-2xl border border-white/10 bg-blue-900/70 p-4 shadow-xl backdrop-blur-md xl:bottom-0 xl:right-2 xl:max-w-62.5 xl:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                Explore. Discover. Innovate.
              </p>
              <p className="mt-2 text-sm leading-6 text-blue-100 xl:text-base">
                Research that connects ideas with real-world impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



export function CollaborationCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-blue-950 py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300">
            <CheckCircle2 className="h-4 w-4" />
            Research with purpose
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Interested in collaborating?
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            We welcome academic partnerships, research collaboration, and
            opportunities to turn ideas into meaningful outcomes.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-amber-300 lg:self-center"
        >
          Contact our department
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

export function ResearchAreaCard({ area }) {
  return (
    <Link
      href={`/research/areas/${area.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
        {area.image ? (
          <img
            src={area.image}
            alt={area.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FlaskConical className="h-12 w-12 text-white/70" />
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-blue-950/70 via-transparent to-transparent" />

        {area.isFeatured ? (
          <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
            Featured
          </span>
        ) : null}

        {area.icon ? (
          <span className="absolute bottom-4 right-4 rounded-xl border border-white/20 bg-blue-950/70 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
            {area.icon}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-blue-950 transition group-hover:text-blue-800">
          {area.name}
        </h3>

        {area.shortDescription || area.description ? (
          <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
            {area.shortDescription || area.description}
          </p>
        ) : (
          <div className="flex-1" />
        )}

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-800">
          Explore research
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function ResearchProjectCard({ project }) {
  const startDate = formatDate(project.startDate);
  const endDate = formatDate(project.endDate);
  const projectHref = `/research/projects/${encodeURIComponent(project.slug)}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      <Link
        href={projectHref}
        aria-label={`View research project: ${project.title}`}
        className="absolute inset-0 z-0 rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400"
      />

      <div className="pointer-events-none relative aspect-video overflow-hidden bg-slate-100">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title || "Research project"}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-linear-to-br from-blue-950 to-blue-800">
            <FolderOpen className="h-12 w-12 text-white/70" />
          </div>
        )}

        <div className="absolute left-4 top-4">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold capitalize ring-1 ring-inset ${statusStyle(
              project.status
            )}`}
          >
            {project.status || "Research"}
          </span>
        </div>

        {project.isFeatured ? (
          <span className="absolute right-4 top-4 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-blue-950">
            Featured
          </span>
        ) : null}
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        {project.researchArea ? (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-blue-700">
            {project.researchArea}
          </p>
        ) : null}

        <h3 className="text-xl font-bold leading-snug text-blue-950 transition group-hover:text-blue-800">
          {project.title}
        </h3>

        {project.shortDescription || project.description ? (
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
            {project.shortDescription || project.description}
          </p>
        ) : null}

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
          {project.principalInvestigator ? (
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <span>
                <span className="font-semibold text-slate-800">
                  Principal Investigator:
                </span>{" "}
                {project.principalInvestigator}
              </span>
            </div>
          ) : null}

          {project.teamMembers?.length > 0 ? (
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <span>
                {project.teamMembers.length} team member
                {project.teamMembers.length === 1 ? "" : "s"}
              </span>
            </div>
          ) : null}

          {project.fundingOrganization ? (
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <span>{project.fundingOrganization}</span>
            </div>
          ) : null}

          {startDate || endDate ? (
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <span>
                {startDate || "Start date unavailable"}
                {endDate ? ` – ${endDate}` : ""}
              </span>
            </div>
          ) : null}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Link
            href={projectHref}
            className="pointer-events-auto relative z-20 inline-flex items-center gap-2 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900"
          >
            View details
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="pointer-events-auto relative z-20 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
            >
              External site
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}

          {project.documentUrl ? (
            <a
              href={project.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="pointer-events-auto relative z-20 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
            >
              <FileText className="h-4 w-4" />
              Document
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* States                                                              */
/* ------------------------------------------------------------------ */

export function ProjectSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="aspect-video animate-pulse bg-slate-200" />
      <div className="space-y-4 p-6">
        <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
        <div className="h-6 w-4/5 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-red-600">
        <RefreshCw className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">
        We couldn&apos;t load this content
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {message || "Please check your connection and try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
      >
        <RefreshCw className="h-4 w-4" />
        Try again
      </button>
    </div>
  );
}

export function EmptyState({ title, description, onClear }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-800">
        <Search className="h-6 w-6" />
      </div>

      <h3 className="mt-4 text-lg font-bold text-blue-950">{title}</h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>

      {onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-900"
        >
          <X className="h-4 w-4" />
          Clear filters
        </button>
      ) : null}
    </div>
  );
}
````


---

## File: components\shared\RichTextDisplay.js

````text

"use client";

import DOMPurify from "isomorphic-dompurify";

export default function RichTextDisplay({
  content = "",
  className = "",
}) {
  const sanitizedHtml = DOMPurify.sanitize(
    typeof content === "string" ? content : ""
  );

  return (
    <div className={`rich-text-display ${className}`}>
      <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
    </div>
  );
}

````


---

## File: components\shared\RichTextEditor.js

````text

"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Minus,
  Quote,
} from "lucide-react";

export default function RichTextEditor({
  label = "Content",
  value = "",
  onChange,
  placeholder = "Write your content...",
}) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value || "",
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  // Keep the editor synchronized with the parent form.
  useEffect(() => {
    if (!editor) return;

    const currentValue = value || "";

    if (editor.getHTML() !== currentValue) {
      editor.commands.setContent(currentValue, {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-60 animate-pulse rounded-lg border border-gray-200 bg-gray-50" />
    );
  }

  const toolbarButtons = [
    {
      label: "Heading 2",
      icon: Heading2,
      active: editor.isActive("heading", { level: 2 }),
      action: () =>
        editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Heading 3",
      icon: Heading3,
      active: editor.isActive("heading", { level: 3 }),
      action: () =>
        editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "Bold",
      icon: Bold,
      active: editor.isActive("bold"),
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: Italic,
      active: editor.isActive("italic"),
      action: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "Strikethrough",
      icon: Strikethrough,
      active: editor.isActive("strike"),
      action: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      label: "Bullet List",
      icon: List,
      active: editor.isActive("bulletList"),
      action: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Numbered List",
      icon: ListOrdered,
      active: editor.isActive("orderedList"),
      action: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Blockquote",
      icon: Quote,
      active: editor.isActive("blockquote"),
      action: () => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "Horizontal Rule",
      icon: Minus,
      active: false,
      action: () => editor.chain().focus().setHorizontalRule().run(),
    },
  ];

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold text-gray-700">
          {label}
        </label>
      )}

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white transition focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
        <div
          className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 p-2"
          role="toolbar"
          aria-label={`${label} formatting toolbar`}
        >
          {toolbarButtons.map((button) => {
            const Icon = button.icon;

            return (
                <button
                key={button.label}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                title={button.label}
                aria-label={button.label}
                aria-pressed={button.active}
                disabled={button.disabled}
                onClick={button.action}
                className={`flex h-8 w-8 items-center justify-center rounded-md transition ${
                  button.active
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-200"
                } disabled:cursor-not-allowed disabled:opacity-30`}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </div>

        <div className="editor-scroll-area">
  <EditorContent
    editor={editor}
    className="tiptap-editor px-4 py-3 text-sm text-gray-900"
  />
</div>

        <div className="border-t border-gray-100 bg-gray-50 px-3 py-2">
          <p className="text-[11px] text-gray-500">
            Format your content with headings, emphasis, lists, and quotations.
          </p>
        </div>
      </div>

      <style jsx global>{`
        .editor-scroll-area {
  box-sizing: border-box;
  height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
}

.editor-scroll-area .tiptap-editor {
  min-height: 100%;
}

.tiptap-editor .tiptap {
  box-sizing: border-box;
  min-height: 100%;
  outline: none;
  overflow-wrap: anywhere;
}

        .tiptap-editor .tiptap p {
          margin: 0.5rem 0;
          line-height: 1.75;
        }

        .tiptap-editor .tiptap h2 {
          margin: 1.25rem 0 0.75rem;
          font-size: 1.5rem;
          font-weight: 700;
          line-height: 1.3;
        }

        .tiptap-editor .tiptap h3 {
          margin: 1rem 0 0.5rem;
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.4;
        }

        .tiptap-editor .tiptap ul {
          margin: 0.75rem 0;
          list-style: disc;
          padding-left: 1.5rem;
        }

        .tiptap-editor .tiptap ol {
          margin: 0.75rem 0;
          list-style: decimal;
          padding-left: 1.5rem;
        }

        .tiptap-editor .tiptap blockquote {
          margin: 1rem 0;
          border-left: 3px solid #d1d5db;
          padding-left: 1rem;
          color: #6b7280;
        }

        .tiptap-editor .tiptap hr {
          margin: 1rem 0;
          border-color: #e5e7eb;
        }

        .tiptap-editor .tiptap strong {
          font-weight: 700;
        }

        .tiptap-editor .tiptap em {
          font-style: italic;
        }

        .tiptap-editor .tiptap s {
          text-decoration: line-through;
        }

        .tiptap-editor .tiptap p.is-editor-empty:first-child::before {
          color: #9ca3af;
          content: attr(data-placeholder);
          float: left;
          height: 0;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}

````


---

## File: components\ShowMoreList.js

````text

"use client";

import { useState } from "react";

export default function ShowMoreList({
  items = [],
  initialCount = 5,
  step = 5,
  label = "items",
  listClassName = "space-y-4",
  children,
}) {
  const [visibleCount, setVisibleCount] = useState(initialCount);

  if (!items.length) return null;

  const remaining = items.length - visibleCount;

  return (
    <div>
      <div className={listClassName}>
        {children.slice(0, visibleCount)}
      </div>

      {remaining > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((current) =>
                Math.min(current + step, items.length)
              )
            }
            aria-label={`Show more ${label}`}
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-blue-950 shadow-sm transition duration-200 hover:border-blue-200 hover:bg-blue-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Show More
            <span className="text-xs font-medium text-slate-500">
              ({remaining} remaining)
            </span>

            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

````


---

## File: components\student-projects\StudentProjectsDirectory.js

````text

"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Code2,
  FolderOpen,
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const PAGE_SIZE = 9;

export default function StudentProjectsDirectory() {
  // Search typed by the user versus search applied to the API.
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [year, setYear] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  const [projects, setProjects] = useState([]);
  const [years, setYears] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects when an applied search, filter, page, or retry changes.
  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          search: appliedSearch,
          year,
          status,
          sort,
          page: String(page),
          limit: String(PAGE_SIZE),
        });

        const response = await fetch(
          `/api/student-projects?${params.toString()}`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load student projects."
          );
        }

        setProjects(data.projects || []);
        setYears(data.years || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message || "Something went wrong while loading projects."
          );
          setProjects([]);
          setTotal(0);
          setTotalPages(0);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => controller.abort();
  }, [appliedSearch, year, status, sort, page, retryCount]);

  // Apply the search only when the form is submitted.
  function handleSearchSubmit(event) {
    event.preventDefault();

    const nextSearch = search.trim();

    if (nextSearch === appliedSearch) {
      // If the same search is submitted from a later page,
      // return to page one without making an unnecessary request.
      if (page !== 1) {
        setPage(1);
      }
      return;
    }

    setPage(1);
    setAppliedSearch(nextSearch);
  }

  function handleYearChange(value) {
    setYear(value);
    setPage(1);
  }

  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
  }

  function handleSortChange(value) {
    setSort(value);
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setAppliedSearch("");
    setYear("all");
    setStatus("all");
    setSort("newest");
    setPage(1);
  }

  // Keep pagination valid if filtering reduces the number of pages.
  const safeTotalPages = Math.max(0, totalPages);
  const currentPage =
    safeTotalPages > 0 ? Math.min(page, safeTotalPages) : 1;

  useEffect(() => {
    if (safeTotalPages > 0 && page > safeTotalPages) {
      setPage(safeTotalPages);
    }
  }, [page, safeTotalPages]);

  // Show first page, last page, and nearby pages only.
  // This avoids rendering hundreds of page buttons.
  function getVisiblePages() {
    if (safeTotalPages <= 0) {
      return [];
    }

    const pages = new Set([1, safeTotalPages]);

    for (
      let pageNumber = Math.max(1, currentPage - 1);
      pageNumber <= Math.min(safeTotalPages, currentPage + 1);
      pageNumber++
    ) {
      pages.add(pageNumber);
    }

    return [...pages].sort((a, b) => a - b);
  }

  const visiblePages = getVisiblePages();

  const hasActiveFilters =
    appliedSearch !== "" ||
    year !== "all" ||
    status !== "all" ||
    sort !== "newest";

  const firstResult =
    total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const lastResult = Math.min(currentPage * PAGE_SIZE, total);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 sm:py-12">
      {/* Search and filters */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-blue-950" />
          <h2 className="text-lg font-bold text-slate-900">
            Find a Project
          </h2>
        </div>

        <form onSubmit={handleSearchSubmit}>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={19}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects, students, technologies..."
                aria-label="Search student projects"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:px-6"
            >
              <Search size={17} />
              Search
            </button>
          </div>
        </form>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="project-year"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Academic Year
            </label>

            <select
              id="project-year"
              value={year}
              onChange={(event) => handleYearChange(event.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Years</option>
              {years.map((item) => (
                <option key={item} value={String(item)}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="project-status"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Project Status
            </label>

            <select
              id="project-status"
              value={status}
              onChange={(event) => handleStatusChange(event.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="all">All Statuses</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="project-sort"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Sort By
            </label>

            <select
              id="project-sort"
              value={sort}
              onChange={(event) => handleSortChange(event.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="newest">Newest Year First</option>
              <option value="oldest">Oldest Year First</option>
              <option value="title">Project Title (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-500" aria-live="polite">
            {loading ? (
              "Updating results..."
            ) : (
              <>
                <span className="font-semibold text-slate-900">
                  {total}
                </span>{" "}
                {total === 1 ? "project found" : "projects found"}
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-900 hover:text-blue-700"
            >
              <X size={15} />
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Error state */}
      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Unable to Load Projects
          </h2>
          <p className="mt-2 text-sm text-slate-600">{error}</p>

          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="mt-5 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
          >
            Retry
          </button>
        </div>
      ) : loading ? (
        /* Loading state */
        <div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Loading projects"
          aria-busy="true"
        >
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="aspect-16/10 animate-pulse bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                <div className="h-6 w-4/5 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        /* Empty state */
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
          <FolderOpen size={36} className="mx-auto text-slate-400" />

          <h2 className="mt-4 text-xl font-bold text-slate-900">
            No Projects Found
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Try a different search term or change your filters.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
            >
              Clear Search and Filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Project cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const students = Array.isArray(project.students)
                ? project.students
                : [];

              const technologies = Array.isArray(project.technologies)
                ? project.technologies
                : [];

              return (
                <article
                  key={project._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-16/10 overflow-hidden bg-linear-to-br from-blue-50 to-slate-100"
                    aria-label={`View ${project.title}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title || "Student project"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <img
                      src={`https://placehold.co/800x500/172554/FFFFFF?text=${encodeURIComponent(project.title)}`}
                        alt={project.title || "Student project"}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {project.isFeatured && (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 shadow-sm">
                          Featured
                        </span>
                      )}

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                          project.status === "completed"
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-blue-50 text-blue-900"
                        }`}
                      >
                        {project.status === "completed"
                          ? "Completed"
                          : "Ongoing"}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <CalendarDays size={14} />
                      <span>{project.year || "Year not specified"}</span>

                      {project.category && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="truncate">{project.category}</span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-950">
                      {project.title}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                      {project.shortDescription ||
                        project.description ||
                        "Explore this student project and its implementation."}
                    </p>

                    {students.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          {students.length === 1 ? "Student" : "Students"}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-2">
                          {students.slice(0, 3).map((student, index) => (
                            <span
                              key={`${
                                student.registrationNumber || student.name
                              }-${index}`}
                              className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                            >
                              {student.name}
                            </span>
                          ))}

                          {students.length > 3 && (
                            <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                              +{students.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {technologies.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          Technologies
                        </p>

                        <div className="mt-2 flex flex-wrap gap-2">
                          {technologies.slice(0, 4).map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900"
                            >
                              {technology}
                            </span>
                          ))}

                          {technologies.length > 4 && (
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
                              +{technologies.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      {project.supervisor && (
                        <p className="mb-4 text-xs text-slate-500">
                          Supervisor:{" "}
                          <span className="font-medium text-slate-700">
                            {project.supervisor}
                          </span>
                        </p>
                      )}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                      >
                        View Project
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Responsive server-side pagination */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
            <p className="text-center text-sm text-slate-500 sm:text-left">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {firstResult}–{lastResult}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">{total}</span>{" "}
              projects
            </p>

            {safeTotalPages > 1 && (
              <nav
                aria-label="Project pagination"
                className="flex max-w-full flex-wrap items-center justify-center gap-1 sm:gap-1.5"
              >
                <button
                  type="button"
                  onClick={() =>
                    setPage((current) => Math.max(1, current - 1))
                  }
                  disabled={currentPage <= 1}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3"
                >
                  <ChevronLeft size={16} />
                  <span className="hidden xs:inline">Previous</span>
                  <span className="xs:hidden">Prev</span>
                </button>

                {visiblePages.map((pageNumber, index) => {
                  const previousPage = visiblePages[index - 1];

                  const showEllipsis =
                    previousPage !== undefined &&
                    pageNumber - previousPage > 1;

                  return (
                    <Fragment key={pageNumber}>
                      {showEllipsis && (
                        <span
                          aria-hidden="true"
                          className="select-none px-1 text-sm text-slate-400 sm:px-2"
                        >
                          ...
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setPage(pageNumber)}
                        disabled={loading}
                        aria-current={
                          currentPage === pageNumber ? "page" : undefined
                        }
                        aria-label={`Go to page ${pageNumber}`}
                        className={`min-w-9 rounded-lg border px-2.5 py-2 text-sm font-semibold transition sm:min-w-10 sm:px-3 ${
                          currentPage === pageNumber
                            ? "border-blue-950 bg-blue-950 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        {pageNumber}
                      </button>
                    </Fragment>
                  );
                })}

                <button
                  type="button"
                  onClick={() =>
                    setPage((current) =>
                      Math.min(safeTotalPages, current + 1)
                    )
                  }
                  disabled={currentPage >= safeTotalPages || loading}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:px-3"
                >
                  <span className="hidden xs:inline">Next</span>
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </div>
        </>
      )}
    </section>
  );
}

````


---

## File: eslint.config.mjs

````text
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

````


---

## File: export-project.js

````text

const fs = require("fs");
const path = require("path");

const ROOT_DIR = __dirname;
const OUTPUT_FILE = "project-export.md";

// Directories to ignore
const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".nuxt",
  "dist",
  "build",
  "coverage",
  ".cache",
  ".turbo",
  ".vercel",
  ".idea",
  ".vscode",
  "vendor",
  "__pycache__"
]);

// Files to ignore
const IGNORE_FILES = new Set([
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  ".env.test",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lockb",
  OUTPUT_FILE
]);

// File extensions to ignore
const IGNORE_EXTENSIONS = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp",
  ".ico", ".svg", ".mp4", ".mp3", ".pdf",
  ".zip", ".rar", ".7z",
  ".exe", ".dll", ".so",
  ".woff", ".woff2", ".ttf", ".otf",
  ".map"
]);

// Maximum file size: 1 MB
const MAX_FILE_SIZE = 1024 * 1024;

let output = "";

function shouldIgnore(name, fullPath, stats) {
  if (IGNORE_DIRS.has(name)) return true;
  if (IGNORE_FILES.has(name)) return true;

  // Ignore every .env variant
  if (name === ".env" || name.startsWith(".env.")) {
    return true;
  }

  if (stats.isFile()) {
    if (IGNORE_EXTENSIONS.has(path.extname(name).toLowerCase())) {
      return true;
    }

    if (stats.size > MAX_FILE_SIZE) {
      console.log(`Skipped large file: ${fullPath}`);
      return true;
    }
  }

  return false;
}

// Generate project folder structure
function generateTree(dir, prefix = "") {
  let result = "";

  let entries = fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => {
      if (a.isDirectory() !== b.isDirectory()) {
        return a.isDirectory() ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });

  entries = entries.filter(entry => {
    const fullPath = path.join(dir, entry.name);

    try {
      const stats = fs.lstatSync(fullPath);
      return !entry.isSymbolicLink() &&
        !shouldIgnore(entry.name, fullPath, stats);
    } catch {
      return false;
    }
  });

  entries.forEach((entry, index) => {
    const isLast = index === entries.length - 1;
    const connector = isLast ? "└── " : "├── ";

    result += prefix + connector + entry.name + "\n";

    if (entry.isDirectory()) {
      result += generateTree(
        path.join(dir, entry.name),
        prefix + (isLast ? "    " : "│   ")
      );
    }
  });

  return result;
}

// Read all project files
function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    try {
      const stats = fs.lstatSync(fullPath);

      if (entry.isSymbolicLink()) continue;
      if (shouldIgnore(entry.name, fullPath, stats)) continue;

      if (entry.isDirectory()) {
        collectFiles(fullPath);
      } else if (entry.isFile()) {
        const relativePath = path.relative(ROOT_DIR, fullPath);

        try {
          const content = fs.readFileSync(fullPath, "utf8");

          output += `\n\n---\n\n`;
          output += `## File: ${relativePath}\n\n`;
          output += "````text\n";
          output += content;
          output += "\n````\n";

          console.log(`Added: ${relativePath}`);
        } catch {
          console.log(`Skipped unreadable file: ${relativePath}`);
        }
      }
    } catch {
      console.log(`Skipped: ${fullPath}`);
    }
  }
}

// Start export
console.log("\nExporting project...\n");

output = `# PROJECT EXPORT

Generated: ${new Date().toISOString()}

## PROJECT STRUCTURE

\`\`\`text
${path.basename(ROOT_DIR)}/
${generateTree(ROOT_DIR)}
\`\`\`

## PROJECT FILE CONTENTS
`;

collectFiles(ROOT_DIR);

fs.writeFileSync(
  path.join(ROOT_DIR, OUTPUT_FILE),
  output,
  "utf8"
);

console.log("\n================================");
console.log("PROJECT EXPORT COMPLETED!");
console.log(`Output: ${OUTPUT_FILE}`);
console.log("================================\n");

````


---

## File: jsconfig.json

````text
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}

````


---

## File: lib\auth.js

````text
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("Please define JWT_SECRET in .env.local");
}

export function createToken(userId) {
  return jwt.sign(
    {
      userId,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
````


---

## File: lib\cloudinary.js

````text
import { v2 as cloudinary } from "cloudinary";

const cloudinaryConfig = {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
};

if (
  !cloudinaryConfig.cloud_name ||
  !cloudinaryConfig.api_key ||
  !cloudinaryConfig.api_secret
) {
  throw new Error("Cloudinary environment variables are missing.");
}

cloudinary.config(cloudinaryConfig);

export default cloudinary;
````


---

## File: lib\data\about.js

````text
import { unstable_cache } from "next/cache";

import { connectDB } from "@/lib/db";

import AboutPage from "@/models/AboutPage";

const getAboutPageFromDB = async () => {
  console.log("🔥 DATABASE HIT: getAboutpageDataFromDB");
  await connectDB();

  const about = await AboutPage.findOne().lean();

  if (!about) {
    return null;
  }

  return JSON.parse(JSON.stringify(about));
};

export const getAboutPage = unstable_cache(
  getAboutPageFromDB,
  ["about-page"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["about-page"],
  }
);
````


---

## File: lib\data\faculty.js

````text

import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import Faculty from "@/models/Faculty";

async function getFacultyFromDB() {
  await connectDB();

  const faculty = await Faculty.find({ status: "active" })
    .sort({ order: 1, name: 1 })
    .lean();

  return JSON.parse(JSON.stringify(faculty));
}

export const getFaculty = unstable_cache(
  getFacultyFromDB,
  ["faculty"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["faculty"],
  }
);

async function getFacultyBySlugFromDB(slug) {
  await connectDB();

  const faculty = await Faculty.findOne({
    slug,
    status: "active",
  }).lean();

  if (!faculty) return null;

  return JSON.parse(JSON.stringify(faculty));
}

export const getFacultyBySlug = unstable_cache(
  getFacultyBySlugFromDB,
  ["faculty-by-slug"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["faculty"],
  }
);

````


---

## File: lib\data\homepage.js

````text
import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";

import HomePage from "@/models/HomePage";
import StudentProject from "@/models/StudentProject";
import Achievement from "@/models/Achievement";
import News from "@/models/News";
import Event from "@/models/Event";
import Notice from "@/models/Notice";

const HOMEPAGE_LIMIT = 4;

const getHomepageDataFromDB = async () => {
  console.log("🔥 DATABASE HIT: getHomepageDataFromDB");
  await connectDB();

  const homePage = await HomePage.findOne().lean();

  const showProjects = homePage?.showProjects ?? true;
  const showAchievements = homePage?.showAchievements ?? true;
  const showNews = homePage?.showNews ?? true;
  const showEvents = homePage?.showEvents ?? true;
  const showNotices = homePage?.showNotices ?? true;

  const [
    projects,
    achievements,
    news,
    events,
    notices,
  ] = await Promise.all([
    showProjects
      ? StudentProject.find({
          isFeatured: true,
        })
          .sort({
            order: 1,
            createdAt: -1,
          })
          .limit(HOMEPAGE_LIMIT)
          .lean()
      : [],

    showAchievements
      ? Achievement.find({
          status: "published",
          isFeatured: true,
        })
          .sort({
            achievementDate: -1,
            order: 1,
            createdAt: -1,
          })
          .limit(HOMEPAGE_LIMIT)
          .lean()
      : [],

    showNews
      ? News.find({
          status: "published",
          isFeatured: true,
        })
          .sort({
            publishedAt: -1,
            createdAt: -1,
          })
          .limit(HOMEPAGE_LIMIT)
          .lean()
      : [],

    showEvents
      ? Event.find({
          status: {
            $in: ["upcoming", "ongoing"],
          },
          isFeatured: true,
        })
          .sort({
            eventDate: 1,
            startTime: 1,
            createdAt: -1,
          })
          .limit(HOMEPAGE_LIMIT)
          .lean()
      : [],

    showNotices
      ? Notice.find({
          status: "published",
        })
          .sort({
            publishedAt: -1,
            createdAt: -1,
          })
          .limit(HOMEPAGE_LIMIT)
          .lean()
      : [],
  ]);

  return JSON.parse(
    JSON.stringify({
      homePage: homePage || null,
      projects: projects || [],
      achievements: achievements || [],
      news: news || [],
      events: events || [],
      notices: notices || [],
    })
  );
};

export const getDepartmentData = unstable_cache(
  getHomepageDataFromDB,
  ["homepage-data"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["homepage-data"],
  }
);
````


---

## File: lib\data\laboratories.js

````text
import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import Laboratory from "@/models/Laboratory";

const CACHE_DURATION = 60 * 60 * 24 * 3;

async function getLaboratoriesFromDB() {
  await connectDB();

  const labs = await Laboratory.find({ status: "active" })
    .sort({ isFeatured: -1, order: 1, name: 1 })
    .lean();

  return JSON.parse(JSON.stringify(labs));
}

export const getLaboratories = unstable_cache(
  getLaboratoriesFromDB,
  ["laboratories"],
  { revalidate: CACHE_DURATION, tags: ["laboratories"] }
);

export async function getLaboratoryBySlug(slug) {
  if (typeof slug !== "string" || !slug.trim()) return null;

  const normalizedSlug = slug.trim().toLowerCase();

  const getCached = unstable_cache(
    async () => {
      await connectDB();

      const lab = await Laboratory.findOne({
        slug: normalizedSlug,
        status: "active",
      }).lean();

      return lab ? JSON.parse(JSON.stringify(lab)) : null;
    },
    ["laboratory-by-slug", normalizedSlug],
    {
      revalidate: CACHE_DURATION,
      tags: ["laboratories", `laboratory-${normalizedSlug}`],
    }
  );

  return getCached();
}
````


---

## File: lib\data\programs.js

````text
import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import Program from "@/models/Program";

const CACHE_DURATION = 60 * 60 * 24 * 3;

// Get all active programs
const getProgramsFromDB = async () => {
  await connectDB();

  const programs = await Program.find({
    status: "active",
  })
    .sort({ order: 1, createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(programs));
};

export const getPrograms = unstable_cache(
  getProgramsFromDB,
  ["programs"],
  {
    revalidate: CACHE_DURATION,
    tags: ["programs"],
  }
);

// Get featured active programs
const getFeaturedProgramsFromDB = async () => {
  await connectDB();

  const programs = await Program.find({
    status: "active",
    isFeatured: true,
  })
    .sort({ order: 1, createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(programs));
};

export const getFeaturedPrograms = unstable_cache(
  getFeaturedProgramsFromDB,
  ["featured-programs"],
  {
    revalidate: CACHE_DURATION,
    tags: ["programs"],
  }
);

// Get a single active program by slug
export async function getProgramBySlug(slug) {
  if (typeof slug !== "string" || !slug.trim()) {
    return null;
  }

  const normalizedSlug = slug.trim().toLowerCase();

  const getProgramFromDB = unstable_cache(
    async () => {
      await connectDB();

      const program = await Program.findOne({
        slug: normalizedSlug,
        status: "active",
      }).lean();

      if (!program) {
        return null;
      }

      return JSON.parse(JSON.stringify(program));
    },
    ["program-by-slug", normalizedSlug],
    {
      revalidate: CACHE_DURATION,
      tags: [
        "programs",
        `program-${normalizedSlug}`,
      ],
    }
  );

  return getProgramFromDB();
}
````


---

## File: lib\data\publication-cache.js

````text
export const PUBLICATIONS_TAG = "research-publications";

export function getPublicationTag(slug) {
  return `research-publication-${slug}`;
}

````


---

## File: lib\data\publications.js

````text

import { unstable_cache } from "next/cache";
import { connectDB } from "../db";
import Publication from "@/models/Publication";
import {
  getPublicationTag,
} from "@/lib/data/publication-cache";

export async function getPublicationBySlug(slug) {
  const normalizedSlug = String(slug || "").trim().toLowerCase();

  if (!normalizedSlug) return null;

  const getCachedPublication = unstable_cache(
    async () => {
      await connectDB();

      const publication = await Publication.findOne({
        slug: normalizedSlug,
        status: "published",
      })
        .lean()
        .exec();

      if (!publication) return null;

      return {
        ...publication,
        _id: publication._id.toString(),
        publicationDate: publication.publicationDate
          ? publication.publicationDate.toISOString()
          : null,
        createdAt: publication.createdAt
          ? publication.createdAt.toISOString()
          : null,
        updatedAt: publication.updatedAt
          ? publication.updatedAt.toISOString()
          : null,
      };
    },
    ["publication-by-slug", normalizedSlug],
    {
      revalidate: 60 * 60 * 24 * 3,
      tags: [getPublicationTag(normalizedSlug)],
    }
  );

  return getCachedPublication();
}

````


---

## File: lib\data\researchAreas.js

````text

import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import ResearchArea from "@/models/ResearchArea";

const getResearchAreasFromDB = async () => {
  await connectDB();

  const areas = await ResearchArea.find({ status: "active" })
    .sort({ order: 1, name: 1, _id: 1 })
    .lean();

  return JSON.parse(JSON.stringify(areas));
};

export const getResearchAreas = unstable_cache(
  getResearchAreasFromDB,
  ["research-areas"],
  {
    revalidate: 60 * 60 * 24,
    tags: ["research-areas"],
  }
);

````


---

## File: lib\data\researchDetails.js

````text
import { connectDB } from "@/lib/db";
import ResearchArea from "@/models/ResearchArea";
import ResearchProject from "@/models/ResearchProjects";

function serializeDocument(document) {
  if (!document) return null;
  return JSON.parse(JSON.stringify(document));
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getResearchAreaBySlug(slug) {
  await connectDB();

  const area = await ResearchArea.findOne({
    slug: String(slug).toLowerCase(),
    status: "active",
  }).lean();

  return serializeDocument(area);
}

export async function getProjectsForResearchArea(areaName) {
  await connectDB();

  const exactName = new RegExp(
    `^\\s*${escapeRegex(String(areaName).trim())}\\s*$`,
    "i"
  );

  const projects = await ResearchProject.find({
    researchArea: exactName,
  })
    .sort({ isFeatured: -1, order: 1, createdAt: -1 })
    .lean();

  return serializeDocument(projects);
}

export async function getResearchProjectBySlug(slug) {
  await connectDB();

  const project = await ResearchProject.findOne({
    slug: String(slug).toLowerCase(),
  }).lean();

  return serializeDocument(project);
}


export async function getActiveResearchAreaByName(areaName) {
    if (!areaName || !String(areaName).trim()) return null;
  
    await connectDB();
  
    const exactName = new RegExp(
      `^\\s*${escapeRegex(String(areaName).trim())}\\s*$`,
      "i"
    );
  
    const area = await ResearchArea.findOne({
      name: exactName,
      status: "active",
    }).lean();
  
    return serializeDocument(area);
  }
````


---

## File: lib\data\researchProjects.js

````text

import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import ResearchProject from "@/models/ResearchProjects";

const PAGE_SIZE_DEFAULT = 9;
const PAGE_SIZE_MAX = 50;

const allowedStatuses = ["planned", "ongoing", "completed"];
const allowedSorts = ["newest", "oldest", "title"];

function normalizeParams(params = {}) {
  const page = Math.max(1, Number.parseInt(params.page, 10) || 1);

  const requestedLimit =
    Number.parseInt(params.limit, 10) || PAGE_SIZE_DEFAULT;

  return {
    search: String(params.search || "").trim().slice(0, 100),
    status: allowedStatuses.includes(params.status)
      ? params.status
      : "all",
    researchArea: String(params.researchArea || "").trim().slice(0, 100),
    sort: allowedSorts.includes(params.sort) ? params.sort : "newest",
    page,
    limit: Math.min(Math.max(1, requestedLimit), PAGE_SIZE_MAX),
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function getResearchProjectsFromDB(params) {
  await connectDB();

  const filter = {};

  if (params.status !== "all") {
    filter.status = params.status;
  }

  if (params.researchArea) {
    filter.researchArea = params.researchArea;
  }

  if (params.search) {
    const searchRegex = new RegExp(escapeRegex(params.search), "i");

    filter.$or = [
      { title: searchRegex },
      { shortDescription: searchRegex },
      { description: searchRegex },
      { researchArea: searchRegex },
      { principalInvestigator: searchRegex },
      { teamMembers: searchRegex },
      { fundingOrganization: searchRegex },
    ];
  }

  const sortOptions = {
    newest: { startDate: -1, createdAt: -1, _id: -1 },
    oldest: { startDate: 1, createdAt: 1, _id: 1 },
    title: { title: 1, _id: 1 },
  };

  const [projects, total, areas] = await Promise.all([
    ResearchProject.find(filter)
      .sort(sortOptions[params.sort])
      .skip((params.page - 1) * params.limit)
      .limit(params.limit)
      .lean(),

    ResearchProject.countDocuments(filter),

    ResearchProject.distinct("researchArea"),
  ]);

  return {
    projects: JSON.parse(JSON.stringify(projects)),
    total,
    page: params.page,
    limit: params.limit,
    totalPages: Math.ceil(total / params.limit),
    areas: areas.filter(Boolean).sort((a, b) => a.localeCompare(b)),
  };
}

export async function getResearchProjects(input = {}) {
  const params = normalizeParams(input);

  const getCachedResults = unstable_cache(
    async () => getResearchProjectsFromDB(params),
    [
      "research-projects",
      params.search,
      params.status,
      params.researchArea,
      params.sort,
      String(params.page),
      String(params.limit),
    ],
    {
      revalidate: 60 * 60 * 6,
      tags: ["research-projects"],
    }
  );

  return getCachedResults();
}

````


---

## File: lib\data\site-settings.js

````text
import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import SiteSettings from "@/models/SiteSettings";

const getSiteSettingsFromDB = async () => {
  console.log("🔥 DATABASE HIT: getSiteSettingsFromDB");
  await connectDB();

  const settings = await SiteSettings.findOne().lean();

  if (!settings) {
    return null;
  }

  return JSON.parse(JSON.stringify(settings));
};

export const getSiteSettings = unstable_cache(
  getSiteSettingsFromDB,
  ["site-settings"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["site-settings"],
  }
);
````


---

## File: lib\data\student-projects.js

````text

import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import StudentProject from "@/models/StudentProject";

async function getStudentProjectsFromDB() {
  await connectDB();

  const projects = await StudentProject.find({
    status: { $in: ["ongoing", "completed"] },
  })
    .sort({ order: 1, year: -1, title: 1 })
    .lean();

  return JSON.parse(JSON.stringify(projects));
}

export const getStudentProjects = unstable_cache(
  getStudentProjectsFromDB,
  ["student-projects"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["student-projects"],
  }
);

async function getStudentProjectBySlugFromDB(slug) {
  console.log("🔥 DATABASE HIT: getStudentProjectBySlug")
  await connectDB();

  const project = await StudentProject.findOne({
    slug,
    status: { $in: ["ongoing", "completed"] },
  }).lean();

  if (!project) return null;

  return JSON.parse(JSON.stringify(project));
}

export const getStudentProjectBySlug = unstable_cache(
  getStudentProjectBySlugFromDB,
  ["student-project-by-slug"],
  {
    revalidate: 60 * 60 * 24 * 3,
    tags: ["student-projects"],
  }
);

````


---

## File: lib\db.js

````text
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
};

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}

export async function connectDB() {
  // Already connected
  if (cached.conn) {
    return cached.conn;
  }

  // Connection is currently being established
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
````


---

## File: lib\getCurrentUser.js

````text
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import User from "@/models/User";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);

    await connectDB();

    const user = await User.findById(payload.userId).select(
      "-passwordHash"
    );

    if (!user || !user.isActive) {
      return null;
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar || "",
      isActive: user.isActive,
    };
  } catch {
    return null;
  }
}
````


---

## File: lib\getHomepageData.js

````text
export async function getDepartmentData() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/homepage`, {
      next: { revalidate: 259200 }, 
    });

    if (!res.ok) {
      throw new Error("Failed to fetch department homepage data");
    }

    const data = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error fetching homepage data:", error);
    return null;
  }
}
````


---

## File: lib\requireAuth.js

````text
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      user: null,
    };
  }

  return {
    authorized: true,
    user,
  };
}

export async function requireRole(roles = []) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      authorized: false,
      user: null,
    };
  }

  if (!roles.includes(user.role)) {
    return {
      authorized: false,
      user,
    };
  }

  return {
    authorized: true,
    user,
  };
}
````


---

## File: lib\researchSeo.js

````text
export function serializeJsonLd(data) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
  }
  
  export function buildCollectionJsonLd({ siteUrl, path, name, description }) {
    const url = siteUrl ? `${siteUrl}${path}` : undefined;
  
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description,
      ...(url ? { url } : {}),
      inLanguage: "en",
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
            name,
            ...(url ? { item: url } : {}),
          },
        ],
      },
    };
  }
````


---

## File: models\AboutPage.js

````text
import mongoose from "mongoose";

const aboutPageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "About the Department",
      trim: true,
    },

    introduction: {
      type: String,
      default: "",
    },

    history: {
      title: {
        type: String,
        default: "History",
        trim: true,
      },

      content: {
        type: String,
        default: "",
      },

      image: {
        type: String,
        default: "",
      },
    },

    vision: {
      type: String,
      default: "",
    },

    mission: {
      type: String,
      default: "",
    },

    objectives: [
      {
        type: String,
        trim: true,
      },
    ],

    scope: {
      type: String,
      default: "",
    },

    facilities: [
      {
        title: {
          type: String,
          required: true,
          trim: true,
        },

        description: {
          type: String,
          default: "",
        },

        image: {
          type: String,
          default: "",
        },

        order: {
          type: Number,
          default: 0,
        },
      },
    ],

    pageImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const AboutPage =
  mongoose.models.AboutPage ||
  mongoose.model("AboutPage", aboutPageSchema);

export default AboutPage;
````


---

## File: models\Achievement.js

````text
import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    recipient: {
      type: String,
      default: "",
      trim: true,
    },

    organization: {
      type: String,
      default: "",
      trim: true,
    },

    achievementDate: {
      type: Date,
      default: null,
    },

    image: {
      type: String,
      default: "",
    },

    certificateUrl: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Achievement =
  mongoose.models.Achievement ||
  mongoose.model("Achievement", achievementSchema);

export default Achievement;
````


---

## File: models\ContactMessage.js

````text
import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    subject: {
      type: String,
      default: "",
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["unread", "read", "replied", "archived"],
      default: "unread",
    },

    adminNotes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const ContactMessage =
  mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", contactMessageSchema);

export default ContactMessage;
````


---

## File: models\Event.js

````text
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    featuredImage: {
      type: String,
      default: "",
    },

    eventDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      default: null,
    },

    startTime: {
      type: String,
      default: "",
      trim: true,
    },

    endTime: {
      type: String,
      default: "",
      trim: true,
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    organizer: {
      type: String,
      default: "",
      trim: true,
    },

    registrationUrl: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed", "cancelled"],
      default: "upcoming",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Event =
  mongoose.models.Event ||
  mongoose.model("Event", eventSchema);

export default Event;
````


---

## File: models\Faculty.js

````text

import mongoose from "mongoose";

const publicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    authors: {
      type: String,
      default: "",
      trim: true,
    },
    journal: {
      type: String,
      default: "",
      trim: true,
    },
    year: {
      type: Number,
      default: null,
    },
    doi: {
      type: String,
      default: "",
      trim: true,
    },
    url: {
      type: String,
      default: "",
      trim: true,
    },
    type: {
      type: String,
      enum: [
        "Journal Article",
        "Conference Paper",
        "Book Chapter",
        "Review Paper",
        "Other",
      ],
      default: "Journal Article",
    },
  },
  { _id: true }
);

const researchProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    role: {
      type: String,
      default: "",
      trim: true,
    },
    fundingAgency: {
      type: String,
      default: "",
      trim: true,
    },
    startYear: {
      type: Number,
      default: null,
    },
    endYear: {
      type: Number,
      default: null,
    },
    status: {
      type: String,
      enum: ["Ongoing", "Completed", "Proposed"],
      default: "Completed",
    },
    url: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { _id: true }
);

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    authors: {
      type: String,
      default: "",
      trim: true,
    },
    publisher: {
      type: String,
      default: "",
      trim: true,
    },
    year: {
      type: Number,
      default: null,
    },
    isbn: {
      type: String,
      default: "",
      trim: true,
    },
    url: {
      type: String,
      default: "",
      trim: true,
    },
    type: {
      type: String,
      enum: ["Book", "Book Chapter", "Edited Book"],
      default: "Book",
    },
  },
  { _id: true }
);

const facultySchema = new mongoose.Schema(
  {
    // Basic profile
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    designation: {
      type: String,
      enum: [
        "Professor",
        "Associate Professor",
        "Assistant Professor",
        "Lecturer",
        "Research Officer",
        "Visiting Faculty",
        "Lab Engineer",
        "Lab Instructor",
        "Teaching Assistant",
        "Other",
      ],
      required: true,
    },

    // Academic details
    qualification: {
      type: String,
      default: "",
      trim: true,
    },
    specialization: {
      type: String,
      default: "",
      trim: true,
    },
    researchInterests: {
      type: [String],
      default: [],
    },

    // Contact and profile
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    office: {
      type: String,
      default: "",
      trim: true,
    },

    // Research output
    publications: {
      type: [publicationSchema],
      default: [],
    },
    researchProjects: {
      type: [researchProjectSchema],
      default: [],
    },
    books: {
      type: [bookSchema],
      default: [],
    },

    // Website display settings
    isHOD: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

facultySchema.index({
  status: 1,
  order: 1,
  name: 1,
});

const Faculty =
  mongoose.models.Faculty ||
  mongoose.model("Faculty", facultySchema);

export default Faculty;

````


---

## File: models\Gallery.js

````text
import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    coverImage: {
      type: String,
      default: "",
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        caption: {
          type: String,
          default: "",
          trim: true,
        },

        order: {
          type: Number,
          default: 0,
        },
      },
    ],

    eventDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Gallery =
  mongoose.models.Gallery ||
  mongoose.model("Gallery", gallerySchema);

export default Gallery;
````


---

## File: models\HomePage.js

````text
import mongoose from "mongoose";

const homePageSchema = new mongoose.Schema(
  {
    // =========================
    // Hero Section
    // =========================
    hero: {
      title: {
        type: String,
        default: "",
        trim: true,
      },

      subtitle: {
        type: String,
        default: "",
        trim: true,
      },

      description: {
        type: String,
        default: "",
      },

      // Hero carousel photos
      images: [
        {
          url: {
            type: String,
            required: true,
          },

          order: {
            type: Number,
            default: 0,
          },

          isActive: {
            type: Boolean,
            default: true,
          },
        },
      ],

      primaryButtonText: {
        type: String,
        default: "",
        trim: true,
      },

      primaryButtonUrl: {
        type: String,
        default: "",
        trim: true,
      },

      secondaryButtonText: {
        type: String,
        default: "",
        trim: true,
      },

      secondaryButtonUrl: {
        type: String,
        default: "",
        trim: true,
      },
    },

    // =========================
    // Department Introduction
    // =========================
    introduction: {
      title: {
        type: String,
        default: "",
        trim: true,
      },

      content: {
        type: String,
        default: "",
      },

      image: {
        type: String,
        default: "",
      },
    },

    // =========================
    // HOD Message
    // =========================
    hodMessage: {
      name: {
        type: String,
        default: "",
        trim: true,
      },

      designation: {
        type: String,
        default: "Head of Department",
        trim: true,
      },

      image: {
        type: String,
        default: "",
      },

      message: {
        type: String,
        default: "",
      },
    },

    // =========================
    // Vision
    // =========================
    vision: {
      type: String,
      default: "",
    },

    // =========================
    // Mission
    // =========================
    mission: {
      type: String,
      default: "",
    },

    // =========================
    // Objectives
    // =========================
    objectives: [
      {
        type: String,
        trim: true,
      },
    ],

    // =========================
    // Scope
    // =========================
    scope: {
      type: String,
      default: "",
    },

    // =========================
    // Homepage Statistics
    // =========================
    statistics: [
      {
        label: {
          type: String,
          required: true,
          trim: true,
        },

        value: {
          type: String,
          required: true,
          trim: true,
        },

        order: {
          type: Number,
          default: 0,
        },
      },
    ],

    // =========================
    // Homepage Section Visibility
    // =========================
    showProjects: {
      type: Boolean,
      default: true,
    },

    showAchievements: {
      type: Boolean,
      default: true,
    },

    showNews: {
      type: Boolean,
      default: true,
    },

    showEvents: {
      type: Boolean,
      default: true,
    },

    showNotices: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const HomePage =
  mongoose.models.HomePage ||
  mongoose.model("HomePage", homePageSchema);

export default HomePage;
````


---

## File: models\Laboratory.js

````text
import mongoose from "mongoose";

const laboratorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    incharge: {
      type: String,
      default: "",
      trim: true,
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    capacity: {
      type: String,
      default: "",
      trim: true,
    },

    facilities: [
      {
        type: String,
        trim: true,
      },
    ],

    image: {
      type: String,
      default: "",
    },

    gallery: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Laboratory =
  mongoose.models.Laboratory ||
  mongoose.model("Laboratory", laboratorySchema);

export default Laboratory;
````


---

## File: models\News.js

````text
import mongoose from "mongoose";

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    excerpt: {
      type: String,
      default: "",
    },

    content: {
      type: String,
      default: "",
    },

    featuredImage: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    author: {
      type: String,
      default: "",
      trim: true,
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const News =
  mongoose.models.News ||
  mongoose.model("News", newsSchema);

export default News;
````


---

## File: models\Notice.js

````text
import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    content: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    attachmentUrl: {
      type: String,
      default: "",
    },

    attachmentName: {
      type: String,
      default: "",
      trim: true,
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    expiryDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Notice =
  mongoose.models.Notice ||
  mongoose.model("Notice", noticeSchema);

export default Notice;
````


---

## File: models\Program.js

````text
import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    degreeType: {
      type: String,
      enum: [
        "Undergraduate",
        "Graduate",
        "Postgraduate",
        "Diploma",
        "Certificate",
        "Other",
      ],
      required: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    duration: {
      type: String,
      default: "",
      trim: true,
    },

    eligibility: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    schemeOfStudies: [
      {
        year: {
          type: Number,
          required: true,
        },

        fileUrl: {
          type: String,
          required: true,
        },

        fileName: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Program =
  mongoose.models.Program ||
  mongoose.model("Program", programSchema);

export default Program;
````


---

## File: models\Publication.js

````text

import mongoose from "mongoose";

const PublicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    authors: {
      type: [String],
      default: [],
    },
    publicationType: {
      type: String,
      enum: [
        "Journal Article",
        "Conference Paper",
        "Book Chapter",
        "Book",
        "Thesis",
        "Technical Report",
        "Other",
      ],
      default: "Other",
      required: true,
    },
    journalOrConference: {
      type: String,
      trim: true,
      default: "",
    },
    publisher: {
      type: String,
      trim: true,
      default: "",
    },
    publicationDate: {
      type: Date,
      default: null,
    },
    abstract: {
      type: String,
      default: "",
      trim: true,
    },
    doi: {
      type: String,
      default: "",
      trim: true,
    },
    externalUrl: {
      type: String,
      default: "",
      trim: true,
    },
    pdfUrl: {
      type: String,
      default: "",
      trim: true,
    },
    researchArea: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "draft",
      required: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

PublicationSchema.index({ status: 1, publicationDate: -1 });
PublicationSchema.index({ status: 1, publicationType: 1 });
PublicationSchema.index({ status: 1, researchArea: 1 });
PublicationSchema.index({ title: "text", abstract: "text" });

export default mongoose.models.Publication ||
  mongoose.model("Publication", PublicationSchema);

````


---

## File: models\ResearchArea.js

````text
import mongoose from "mongoose";

const researchAreaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    icon: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const ResearchArea =
  mongoose.models.ResearchArea ||
  mongoose.model("ResearchArea", researchAreaSchema);

export default ResearchArea;
````


---

## File: models\ResearchProjects.js

````text
import mongoose from "mongoose";

const researchProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    researchArea: {
      type: String,
      default: "",
      trim: true,
    },

    principalInvestigator: {
      type: String,
      default: "",
      trim: true,
    },

    teamMembers: [
      {
        type: String,
        trim: true,
      },
    ],

    fundingOrganization: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
      default: null,
    },

    endDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["planned", "ongoing", "completed"],
      default: "ongoing",
    },

    image: {
      type: String,
      default: "",
    },

    documentUrl: {
      type: String,
      default: "",
    },

    projectUrl: {
      type: String,
      default: "",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const ResearchProject =
  mongoose.models.ResearchProject ||
  mongoose.model("ResearchProject", researchProjectSchema);

export default ResearchProject;
````


---

## File: models\SiteSettings.js

````text
import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
  {
    universityName: {
      type: String,
      default: "",
      trim: true,
    },

    departmentName: {
      type: String,
      default: "Department of Computer Science",
      trim: true,
    },

    facultyName: {
      type: String,
      default: "",
      trim: true,
    },

    logo: {
      type: String,
      default: "",
      trim: true,
    },

    favicon: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    websiteUrl: {
      type: String,
      default: "",
      trim: true,
    },

    socialLinks: {
      facebook: {
        type: String,
        default: "",
        trim: true,
      },

      instagram: {
        type: String,
        default: "",
        trim: true,
      },

      linkedin: {
        type: String,
        default: "",
        trim: true,
      },

      youtube: {
        type: String,
        default: "",
        trim: true,
      },

      twitter: {
        type: String,
        default: "",
        trim: true,
      },
    },

    footerDescription: {
      type: String,
      default: "",
      trim: true,
    },

    copyrightText: {
      type: String,
      default: "",
      trim: true,
    },

    seo: {
      title: {
        type: String,
        default: "",
        trim: true,
      },

      description: {
        type: String,
        default: "",
        trim: true,
      },

      keywords: {
        type: [String],
        default: [],
      },

      ogImage: {
        type: String,
        default: "",
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const SiteSettings =
  mongoose.models.SiteSettings ||
  mongoose.model("SiteSettings", siteSettingsSchema);

export default SiteSettings;
````


---

## File: models\StudentProject.js

````text

import mongoose from "mongoose";

const studentProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    image: {
      type: String,
      default: "",
      trim: true,
    },

    shortDescription: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    students: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },

        registrationNumber: {
          type: String,
          default: "",
          trim: true,
        },
      },
    ],

    supervisor: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    technologies: [
      {
        type: String,
        trim: true,
      },
    ],

    projectUrl: {
      type: String,
      default: "",
      trim: true,
    },

    githubUrl: {
      type: String,
      default: "",
      trim: true,
    },

    year: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["ongoing", "completed"],
      default: "completed",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const StudentProject =
  mongoose.models.StudentProject ||
  mongoose.model("StudentProject", studentProjectSchema);

export default StudentProject;

````


---

## File: models\User.js

````text
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    passwordHash: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["super_admin", "admin"],
      default: "admin",
    },

    avatar: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLoginAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

export default User;
````


---

## File: next.config.mjs

````text
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    qualities: [70, 75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;
````


---

## File: package.json

````text
{
  "name": "fyp",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@hookform/resolvers": "^5.9.1",
    "@tiptap/extension-image": "^3.31.4",
    "@tiptap/extension-link": "^3.31.4",
    "@tiptap/extension-placeholder": "^3.31.4",
    "@tiptap/pm": "^3.31.4",
    "@tiptap/react": "^3.31.4",
    "@tiptap/starter-kit": "^3.31.4",
    "bcryptjs": "^3.0.3",
    "class-variance-authority": "^0.7.1",
    "cloudinary": "^2.11.0",
    "clsx": "^2.1.1",
    "date-fns": "^4.4.0",
    "framer-motion": "^14.0.0",
    "isomorphic-dompurify": "^4.6.0",
    "jsonwebtoken": "^9.0.3",
    "lucide-react": "^1.51.0",
    "mongoose": "^9.10.4",
    "next": "16.3.8",
    "next-cloudinary": "^6.19.3",
    "next-themes": "^0.4.6",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "react-hook-form": "^7.89.0",
    "react-icons": "^5.7.0",
    "sonner": "^2.0.8",
    "tailwind-merge": "^3.7.0",
    "uuid": "^14.0.2",
    "zod": "^4.6.5"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "babel-plugin-react-compiler": "1.0.0",
    "eslint": "^9",
    "eslint-config-next": "16.3.8",
    "tailwindcss": "^4"
  }
}

````


---

## File: postcss.config.mjs

````text
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

````


---

## File: proxy.js

````text
import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Login page is public
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get("admin_token")?.value;

  if (!token) {
    const loginUrl = new URL("/admin/login", request.url);

    loginUrl.searchParams.set(
      "callbackUrl",
      pathname
    );

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
````


---

## File: README.md

````text
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

````
