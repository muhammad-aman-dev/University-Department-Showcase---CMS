import { NextResponse } from "next/server";
import { queryAchievements } from "@/lib/data/achievements";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const data = await queryAchievements({
      search: searchParams.get("search"),
      category: searchParams.get("category"),
      year: searchParams.get("year"),
      sort: searchParams.get("sort"),
      page: searchParams.get("page"),
      limit: searchParams.get("limit"),
    });

    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Public achievements API error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load achievements" },
      { status: 500 }
    );
  }
}