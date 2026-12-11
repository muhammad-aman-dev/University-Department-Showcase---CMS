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
    <section className="overflow-hidden bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Recognition
            </span>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
              Department Achievements
            </h2>
          </div>

          <Link
            href="/achievements"
            className="shrink-0 text-sm font-semibold text-blue-300 transition hover:text-white"
          >
            View all &rarr;
          </Link>
        </div>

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
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur-md transition hover:bg-white/8 hover:ring-white/20"
              >
                <Link
                  href={`/achievements/${item.slug}`}
                  aria-label={`View achievement: ${item.title}`}
                  className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                />

                {item.image && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-8">
                  <div className="mb-3 flex items-center justify-between gap-3 text-xs font-medium text-blue-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Award size={14} className="text-amber-400" />
                      {item.category || "Achievement"}
                    </span>
                    {date && <span>{date}</span>}
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  {item.shortDescription && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">
                      {item.shortDescription}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-slate-400">
                    <span className="truncate">
                      {item.organization || item.recipient || ""}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-300 transition group-hover:text-white">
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