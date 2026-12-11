"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Award,
  Check,
  Edit3,
  ExternalLink,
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
  category: "",
  recipient: "",
  organization: "",
  achievementDate: "",
  image: "",
  certificateUrl: "",
  status: "published",
  isFeatured: false,
  order: 0,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100";

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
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
  if (!value) return "No date";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No date";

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
    throw new Error(result.message || result.error || "Something went wrong.");
  }

  return result;
}

export default function AchievementsAdminClient() {
  const [achievements, setAchievements] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [slugEdited, setSlugEdited] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [toDelete, setToDelete] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setPageError("");

    try {
      const response = await fetch("/api/admin/achievements", {
        cache: "no-store",
      });
      const result = await readResponse(response);
      setAchievements(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      setPageError(error.message || "Unable to load achievements.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleTitleChange = (value) => {
    setForm((current) => ({
      ...current,
      title: value,
      ...(!slugEdited ? { slug: slugify(value) } : {}),
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setSlugEdited(false);
  };

  const scrollToForm = () =>
    document.getElementById("achievement-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  const startEditing = (item) => {
    setEditingId(item._id);
    setSlugEdited(true);
    setForm({
      title: item.title || "",
      slug: item.slug || "",
      shortDescription: item.shortDescription || "",
      description: item.description || "",
      category: item.category || "",
      recipient: item.recipient || "",
      organization: item.organization || "",
      achievementDate: dateForInput(item.achievementDate),
      image: item.image || "",
      certificateUrl: item.certificateUrl || "",
      status: item.status || "published",
      isFeatured: Boolean(item.isFeatured),
      order: Number(item.order) || 0,
    });
    scrollToForm();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      toast.error("Please enter an achievement title.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        slug: slugify(form.slug || form.title),
        shortDescription: form.shortDescription.trim(),
        category: form.category.trim(),
        recipient: form.recipient.trim(),
        organization: form.organization.trim(),
        achievementDate: form.achievementDate || null,
        order: Number(form.order) || 0,
      };

      const response = await fetch(
        editingId
          ? `/api/admin/achievements/${editingId}`
          : "/api/admin/achievements",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      await readResponse(response);

      toast.success(
        editingId ? "Achievement updated." : "Achievement created."
      );
      resetForm();
      await load();
    } catch (error) {
      toast.error(error.message || "Unable to save achievement.");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;

    const item = toDelete;
    setDeletingId(item._id);

    try {
      const response = await fetch(`/api/admin/achievements/${item._id}`, {
        method: "DELETE",
      });

      await readResponse(response);

      toast.success("Achievement deleted.");
      if (editingId === item._id) resetForm();

      setToDelete(null);
      await load();
    } catch (error) {
      toast.error(error.message || "Unable to delete achievement.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return achievements.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      const searchable = [
        item.title,
        item.slug,
        item.shortDescription,
        item.category,
        item.recipient,
        item.organization,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && (!query || searchable.includes(query));
    });
  }, [achievements, search, statusFilter]);

  const publishedCount = achievements.filter(
    (item) => item.status === "published"
  ).length;
  const draftCount = achievements.filter(
    (item) => item.status === "draft"
  ).length;
  const featuredCount = achievements.filter((item) => item.isFeatured).length;

  const categorySuggestions = useMemo(
    () =>
      [...new Set(achievements.map((item) => item.category).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [achievements]
  );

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
                Content management
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Achievements
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                Record awards, recognitions, and milestones of students,
                faculty, and the department. Featured achievements also appear
                on the homepage.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetForm();
                scrollToForm();
              }}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-blue-950 transition hover:bg-amber-300"
            >
              <Plus size={18} />
              Add achievement
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total achievements", value: achievements.length },
            { label: "Published", value: publishedCount },
            { label: "Drafts", value: draftCount },
            { label: "Featured on homepage", value: featuredCount },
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
          id="achievement-form"
          className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-blue-950">
                {editingId ? "Edit achievement" : "Create achievement"}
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
            <div>
              <h3 className="mb-4 text-sm font-bold text-blue-950">
                General information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Title *">
                  <input
                    required
                    value={form.title}
                    onChange={(event) => handleTitleChange(event.target.value)}
                    placeholder="e.g. First place at National Software Competition"
                    className={inputClass}
                  />
                </Field>

                <Field
                  label="URL slug"
                  hint={`Public URL: /achievements/${
                    form.slug || "your-achievement"
                  }`}
                >
                  <input
                    value={form.slug}
                    onChange={(event) => {
                      setSlugEdited(true);
                      updateField("slug", slugify(event.target.value));
                    }}
                    placeholder="first-place-national-software-competition"
                    className={inputClass}
                  />
                </Field>

                <Field label="Category" hint="Used for filtering on the public page.">
                  <input
                    list="achievement-categories"
                    value={form.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
                    placeholder="e.g. Competition, Award, Research"
                    className={inputClass}
                  />
                  <datalist id="achievement-categories">
                    {categorySuggestions.map((category) => (
                      <option key={category} value={category} />
                    ))}
                  </datalist>
                </Field>

                <Field label="Achievement date">
                  <input
                    type="date"
                    value={form.achievementDate}
                    onChange={(event) =>
                      updateField("achievementDate", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Recipient" hint="Person, team, or group who earned it.">
                  <input
                    value={form.recipient}
                    onChange={(event) =>
                      updateField("recipient", event.target.value)
                    }
                    placeholder="e.g. Dr. Ahmed Khan or Team Alpha"
                    className={inputClass}
                  />
                </Field>

                <Field label="Awarding organization">
                  <input
                    value={form.organization}
                    onChange={(event) =>
                      updateField("organization", event.target.value)
                    }
                    placeholder="e.g. Higher Education Commission"
                    className={inputClass}
                  />
                </Field>

                <div className="md:col-span-2">
                  <Field
                    label="Short description"
                    hint="Shown on cards and in search results."
                  >
                    <textarea
                      rows={3}
                      value={form.shortDescription}
                      onChange={(event) =>
                        updateField("shortDescription", event.target.value)
                      }
                      placeholder="One or two sentences summarizing the achievement."
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="md:col-span-2">
                  <RichTextEditor
                    label="Full description"
                    value={form.description || ""}
                    onChange={(value) => updateField("description", value)}
                    placeholder="Describe the achievement, the context, and why it matters..."
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold text-blue-950">
                Media and documents
              </h3>

              <div className="grid gap-6 md:grid-cols-2">
                <ImageUploader
                  value={form.image}
                  onChange={(url) => updateField("image", url)}
                  folder="achievements"
                  label="Cover image"
                  description="Photo of the award, event, or recipient."
                  aspect="aspect-video"
                />

                <div>
                  <FileUploader
                    value={form.certificateUrl}
                    onChange={({ url }) => updateField("certificateUrl", url)}
                    folder="achievements/certificates"
                    label="Certificate or document"
                    description="Optional certificate, letter, or supporting file."
                  />
                  {form.certificateUrl && (
                    <a
                      href={form.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline"
                    >
                      <FileText size={16} />
                      View uploaded document
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-7">
              <h3 className="mb-4 text-sm font-bold text-blue-950">
                Display settings
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Status">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateField("status", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="published">Published — visible publicly</option>
                    <option value="draft">Draft — hidden publicly</option>
                  </select>
                </Field>

                <Field label="Display order" hint="Lower numbers appear first.">
                  <input
                    type="number"
                    value={form.order}
                    onChange={(event) =>
                      updateField("order", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 md:col-span-2">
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
                      Show on homepage
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-600">
                      Featured, published achievements appear in the homepage
                      achievements section.
                    </span>
                  </span>
                </label>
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
                    : "Create achievement"}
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
                Existing achievements
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filtered.length} of {achievements.length} achievements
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
                  placeholder="Search achievements..."
                  className={`${inputClass} pl-9 sm:w-60`}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter by status"
                className={`${inputClass} sm:w-40`}
              >
                <option value="all">All statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>

              <button
                type="button"
                onClick={load}
                disabled={loading}
                aria-label="Refresh achievements"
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
                <p className="font-semibold">Could not load achievements</p>
                <p className="mt-1 text-sm">{pageError}</p>
                <button
                  type="button"
                  onClick={load}
                  className="mt-3 text-sm font-bold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-950">
                <Award size={24} />
              </div>
              <h3 className="mt-4 font-bold text-blue-950">
                {search || statusFilter !== "all"
                  ? "No matching achievements"
                  : "No achievements yet"}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {search || statusFilter !== "all"
                  ? "Try changing the search term or status filter."
                  : "Create your first achievement using the form above."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
              {filtered.map((item) => (
                <article
                  key={item._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-linear-to-br from-blue-950 to-blue-800">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Award size={44} className="text-white/40" />
                      </div>
                    )}

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.status === "published" ? "Published" : "Draft"}
                      </span>

                      {item.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-blue-950">
                          <Star size={12} fill="currentColor" />
                          Homepage
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-3 right-3 rounded-lg bg-blue-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      Order: {item.order ?? 0}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold text-blue-700">
                      {[item.category, displayDate(item.achievementDate)]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-blue-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      /{item.slug}
                    </p>

                    <p className="mt-3 line-clamp-3 min-h-12 text-sm leading-6 text-slate-600">
                      {item.shortDescription ||
                        "No short description has been added yet."}
                    </p>

                    <div className="mt-4 space-y-1.5 text-sm text-slate-600">
                      {item.recipient && (
                        <p>
                          <span className="font-semibold text-slate-700">
                            Recipient:
                          </span>{" "}
                          {item.recipient}
                        </p>
                      )}
                      {item.organization && (
                        <p>
                          <span className="font-semibold text-slate-700">
                            Awarded by:
                          </span>{" "}
                          {item.organization}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => startEditing(item)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2.5 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                      >
                        <Edit3 size={15} />
                        Edit
                      </button>

                      {item.status === "published" && (
                        <a
                          href={`/achievements/${item.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${item.title} on the website`}
                          title="View on website"
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-slate-600 transition hover:bg-slate-50"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setToDelete(item)}
                        disabled={deletingId === item._id}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                      >
                        {deletingId === item._id ? (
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
      {toDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!deletingId) setToDelete(null);
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-achievement-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertCircle size={28} />
            </div>

            <h2
              id="delete-achievement-title"
              className="mt-5 text-xl font-bold text-slate-900"
            >
              Delete this achievement?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              You are about to delete{" "}
              <span className="font-bold text-slate-900">
                &quot;{toDelete.title}&quot;
              </span>
              . This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setToDelete(null)}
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
                {deletingId ? "Deleting..." : "Delete achievement"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}