import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ExperienceModel } from "@/models/Experience";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getExperiences } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;
  return NextResponse.json(await getExperiences());
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const externalId = body.id || `exp-${Date.now()}`;

    await connectDB();
    const count = await ExperienceModel.countDocuments();

    await ExperienceModel.create({
      externalId,
      company: body.company,
      role: body.role,
      location: body.location,
      startDate: body.startDate,
      endDate: body.endDate ?? null,
      current: Boolean(body.current),
      description: body.description,
      responsibilities: body.responsibilities ?? [],
      technologies: body.technologies ?? [],
      logo: body.logo,
      order: count,
    });

    revalidatePortfolio();
    return NextResponse.json({ success: true, id: externalId });
  } catch (error) {
    console.error("Experience create error:", error);
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}
