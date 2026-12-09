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