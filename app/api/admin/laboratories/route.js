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