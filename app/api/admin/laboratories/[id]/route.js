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