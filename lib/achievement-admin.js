import { revalidateTag } from "next/cache";
import {
  ACHIEVEMENTS_TAG,
  getAchievementTag,
} from "@/lib/data/achievements";

export const allowedFields = [
  "title",
  "slug",
  "shortDescription",
  "description",
  "category",
  "recipient",
  "organization",
  "achievementDate",
  "image",
  "certificateUrl",
  "status",
  "isFeatured",
  "order",
];

const STATUSES = ["published", "draft"];

export const slugify = (value = "") =>
  String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Validates a request body.
 * Pass { partial: true } for updates where fields may be omitted.
 */
export function validateAchievement(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Invalid request body";
  }

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      return "Achievement title is required";
    }
  }

  if (!partial && !slugify(body.slug || body.title)) {
    return "A valid slug is required";
  }

  if (body.slug !== undefined && !slugify(body.slug)) {
    return "A valid slug is required";
  }

  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    return "Invalid achievement status";
  }

  if (body.achievementDate && Number.isNaN(Date.parse(body.achievementDate))) {
    return "Invalid achievement date";
  }

  if (
    body.order !== undefined &&
    body.order !== "" &&
    !Number.isFinite(Number(body.order))
  ) {
    return "Order must be a number";
  }

  return null;
}

export function buildAchievementData(body) {
  const data = {};

  for (const field of allowedFields) {
    if (body[field] !== undefined) data[field] = body[field];
  }

  if (data.title !== undefined) data.title = String(data.title).trim();
  if (data.slug !== undefined) data.slug = slugify(data.slug);

  for (const field of [
    "shortDescription",
    "category",
    "recipient",
    "organization",
    "certificateUrl",
    "image",
  ]) {
    if (data[field] !== undefined) data[field] = String(data[field]).trim();
  }

  if (data.achievementDate !== undefined) {
    data.achievementDate = data.achievementDate
      ? new Date(data.achievementDate)
      : null;
  }

  if (data.order !== undefined) data.order = Number(data.order) || 0;

  if (data.isFeatured !== undefined) {
    data.isFeatured = data.isFeatured === true || data.isFeatured === "true";
  }

  return data;
}

export function invalidateAchievements(...slugs) {
  revalidateTag(ACHIEVEMENTS_TAG, "max");
  // The homepage shows featured achievements.
  revalidateTag("homepage-data", "max");

  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidateTag(getAchievementTag(slug), "max");
  }
}