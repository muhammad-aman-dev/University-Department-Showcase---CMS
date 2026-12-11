import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Achievement from "@/models/Achievement";
import { getCurrentUser } from "@/lib/getCurrentUser";
import {
  buildAchievementData,
  invalidateAchievements,
  validateAchievement,
} from "@/lib/achievement-admin";

function unauthorized() {
  return NextResponse.json(
    { success: false, message: "Unauthorized" },
    { status: 401 }
  );
}

function invalidId() {
  return NextResponse.json(
    { success: false, message: "Invalid achievement ID" },
    { status: 400 }
  );
}

export async function GET(request, { params }) {
  try {
    if (!(await getCurrentUser())) return unauthorized();

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return invalidId();

    await connectDB();

    const achievement = await Achievement.findById(id).lean();

    if (!achievement) {
      return NextResponse.json(
        { success: false, message: "Achievement not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(achievement)),
    });
  } catch (error) {
    console.error("Admin achievement GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load achievement" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    if (!(await getCurrentUser())) return unauthorized();

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return invalidId();

    const body = await request.json();
    const validationError = validateAchievement(body, { partial: true });

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    await connectDB();

    const achievement = await Achievement.findById(id);

    if (!achievement) {
      return NextResponse.json(
        { success: false, message: "Achievement not found" },
        { status: 404 }
      );
    }

    const data = buildAchievementData(body);

    if (data.slug) {
      const duplicate = await Achievement.findOne({
        slug: data.slug,
        _id: { $ne: id },
      }).lean();

      if (duplicate) {
        return NextResponse.json(
          {
            success: false,
            message: "An achievement with this slug already exists",
          },
          { status: 409 }
        );
      }
    }

    const oldSlug = achievement.slug;

    Object.assign(achievement, data);
    await achievement.save();

    invalidateAchievements(oldSlug, achievement.slug);

    return NextResponse.json({
      success: true,
      message: "Achievement updated successfully",
      data: achievement.toObject(),
    });
  } catch (error) {
    console.error("Admin achievement PUT error:", error);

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
      { success: false, message: "Failed to update achievement" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    if (!(await getCurrentUser())) return unauthorized();

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return invalidId();

    await connectDB();

    const achievement = await Achievement.findByIdAndDelete(id);

    if (!achievement) {
      return NextResponse.json(
        { success: false, message: "Achievement not found" },
        { status: 404 }
      );
    }

    invalidateAchievements(achievement.slug);

    return NextResponse.json({
      success: true,
      message: "Achievement deleted successfully",
    });
  } catch (error) {
    console.error("Admin achievement DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete achievement" },
      { status: 500 }
    );
  }
}