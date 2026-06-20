import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ProfileModel } from "@/models/Profile";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getProfile } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const profile = await getProfile();
  return NextResponse.json(profile);
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const data = await request.json();
    await connectDB();
    await ProfileModel.findOneAndUpdate(
      { key: "main" },
      { data },
      { upsert: true, new: true }
    );
    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
