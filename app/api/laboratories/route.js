import { NextResponse } from "next/server";
import { getLaboratories } from "@/lib/data/laboratories";

export async function GET() {
  try {
    const labs = await getLaboratories();
    return NextResponse.json({ success: true, data: labs });
  } catch (error) {
    console.error("Laboratories API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load laboratories" },
      { status: 500 }
    );
  }
}