import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Achievement from "@/models/Achievement";
import { getCurrentUser } from "@/lib/getCurrentUser";
import {
  buildAchievementData,
  invalidateAchievements,
  slugify,
  validateAchievement,
} from "@/lib/achievement-admin";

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

    const achievements = await Achievement.find()
      .sort({ order: 1, achievementDate: -1, createdAt: -1, _id: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: JSON.parse(JSON.stringify(achievements)),
    });
  } catch (error) {
    console.error("Admin achievements GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load achievements" },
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
    const validationError = validateAchievement(body);

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 }
      );
    }

    const data = buildAchievementData(body);
    data.slug = slugify(body.slug || body.title);

    await connectDB();

    const existing = await Achievement.findOne({ slug: data.slug }).lean();

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: "An achievement with this slug already exists",
        },
        { status: 409 }
      );
    }

    const achievement = await Achievement.create(data);

    invalidateAchievements(achievement.slug);

    return NextResponse.json(
      {
        success: true,
        message: "Achievement created successfully",
        data: achievement.toObject(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin achievements POST error:", error);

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
      { success: false, message: "Failed to create achievement" },
      { status: 500 }
    );
  }
}