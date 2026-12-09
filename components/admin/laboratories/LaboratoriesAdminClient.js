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