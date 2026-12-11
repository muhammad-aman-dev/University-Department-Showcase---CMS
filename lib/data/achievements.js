import { unstable_cache } from "next/cache";
import { connectDB } from "@/lib/db";
import Achievement from "@/models/Achievement";

const CACHE_DURATION = 60 * 60 * 24 * 3;
const PAGE_SIZE_DEFAULT = 9;
const PAGE_SIZE_MAX = 50;
const ALLOWED_SORTS = ["newest", "oldest", "title"];

export const ACHIEVEMENTS_TAG = "achievements";

export function getAchievementTag(slug) {
  return `achievement-${slug}`;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalizeAchievementParams(params = {}) {
  const page = Math.max(1, Number.parseInt(params.page, 10) || 1);
  const requestedLimit =
    Number.parseInt(params.limit, 10) || PAGE_SIZE_DEFAULT;

  const year = String(params.year || "all").trim();

  return {
    search: String(params.search || "").trim().slice(0, 100),
    category: String(params.category || "all").trim().slice(0, 100),
    year: /^\d{4}$/.test(year) ? year : "all",
    sort: ALLOWED_SORTS.includes(params.sort) ? params.sort : "newest",
    page,
    limit: Math.min(Math.max(1, requestedLimit), PAGE_SIZE_MAX),
  };
}

export async function queryAchievements(input = {}) {
  const params = normalizeAchievementParams(input);

  await connectDB();

  const baseFilter = { status: "published" };
  const filter = { ...baseFilter };

  if (params.category !== "all") {
    filter.category = params.category;
  }

  if (params.year !== "all") {
    const year = Number(params.year);

    filter.achievementDate = {
      $gte: new Date(`${year}-01-01T00:00:00.000Z`),
      $lt: new Date(`${year + 1}-01-01T00:00:00.000Z`),
    };
  }

  if (params.search) {
    const regex = new RegExp(escapeRegex(params.search), "i");

    filter.$or = [
      { title: regex },
      { shortDescription: regex },
      { description: regex },
      { category: regex },
      { recipient: regex },
      { organization: regex },
    ];
  }

  const sortOptions = {
    newest: { achievementDate: -1, order: 1, createdAt: -1, _id: -1 },
    oldest: { achievementDate: 1, order: 1, createdAt: 1, _id: 1 },
    title: { title: 1, _id: 1 },
  };

  const [achievements, total, categories, yearResults, totalPublished] =
    await Promise.all([
      Achievement.find(filter)
        .sort(sortOptions[params.sort])
        .skip((params.page - 1) * params.limit)
        .limit(params.limit)
        .select(
          "title slug shortDescription category recipient organization achievementDate image isFeatured"
        )
        .lean(),

      Achievement.countDocuments(filter),

      Achievement.distinct("category", {
        ...baseFilter,
        category: { $nin: ["", null] },
      }),

      Achievement.aggregate([
        { $match: { ...baseFilter, achievementDate: { $type: "date" } } },
        { $group: { _id: { $year: "$achievementDate" } } },
        { $sort: { _id: -1 } },
      ]),

      Achievement.countDocuments(baseFilter),
    ]);

  return JSON.parse(
    JSON.stringify({
      achievements,
      total,
      page: params.page,
      limit: params.limit,
      totalPages: Math.ceil(total / params.limit),
      totalPublished,
      categories: categories
        .filter((item) => typeof item === "string" && item.trim())
        .sort((a, b) => a.localeCompare(b)),
      years: yearResults.map((item) => item._id),
    })
  );
}

export async function getAchievements(input = {}) {
  const params = normalizeAchievementParams(input);

  const getCached = unstable_cache(
    async () => queryAchievements(params),
    [
      "achievements",
      params.search,
      params.category,
      params.year,
      params.sort,
      String(params.page),
      String(params.limit),
    ],
    { revalidate: CACHE_DURATION, tags: [ACHIEVEMENTS_TAG] }
  );

  return getCached();
}

export async function getAchievementBySlug(slug) {
  if (typeof slug !== "string" || !slug.trim()) return null;

  const normalizedSlug = slug.trim().toLowerCase();

  const getCached = unstable_cache(
    async () => {
      await connectDB();

      const achievement = await Achievement.findOne({
        slug: normalizedSlug,
        status: "published",
      }).lean();

      return achievement ? JSON.parse(JSON.stringify(achievement)) : null;
    },
    ["achievement-by-slug", normalizedSlug],
    {
      revalidate: CACHE_DURATION,
      tags: [ACHIEVEMENTS_TAG, getAchievementTag(normalizedSlug)],
    }
  );

  return getCached();
}

/** Other published achievements for the "More achievements" strip. */
export async function getRelatedAchievements(slug, limit = 3) {
  const normalizedSlug = String(slug || "").trim().toLowerCase();

  const getCached = unstable_cache(
    async () => {
      await connectDB();

      const items = await Achievement.find({
        status: "published",
        slug: { $ne: normalizedSlug },
      })
        .sort({ isFeatured: -1, achievementDate: -1, order: 1 })
        .limit(limit)
        .select(
          "title slug shortDescription category organization achievementDate image"
        )
        .lean();

      return JSON.parse(JSON.stringify(items));
    },
    ["achievements-related", normalizedSlug, String(limit)],
    { revalidate: CACHE_DURATION, tags: [ACHIEVEMENTS_TAG] }
  );

  return getCached();
}