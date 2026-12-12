"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function AchievementsSection({ achievements }) {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section className="overflow-hidden border-y border-slate-200/60 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <span className="text-s font-bold uppercase tracking-widest text-blue-600">
              Recognition
            </span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Department Achievements
            </h2>
            <div className="mt-3 h-1 w-12 rounded-full bg-amber-400" />
          </div>

          <Link
            href="/achievements"
            className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            View all &rarr;
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {achievements.slice(0, 4).map((item, idx) => {
            const date = formatDate(item.achievementDate);

            return (
              <motion.article
                key={item._id || idx}
                initial={{ x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-blue-200"
              >
                <Link
                  href={`/achievements/${item.slug}`}
                  aria-label={`View achievement: ${item.title}`}
                  className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                />

                {/* Image */}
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
                      <Award className="h-12 w-12 text-white/60" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-7">
                  <div className="mb-3 flex items-center justify-between gap-3 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1 font-semibold text-amber-700">
                      <Award size={14} />
                      {item.category || "Achievement"}
                    </span>

                    {date && (
                      <span className="text-slate-500">{date}</span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-800">
                    {item.title}
                  </h3>

                  {item.shortDescription && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {item.shortDescription}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span className="truncate">
                      {item.organization || item.recipient || ""}
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-600 transition group-hover:text-blue-800">
                      Details
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}