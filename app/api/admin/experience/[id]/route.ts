import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ExperienceModel } from "@/models/Experience";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;
    const body = await request.json();

    await connectDB();
    const updated = await ExperienceModel.findOneAndUpdate(
      { externalId: id },
      {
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
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Experience update error:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;
    await connectDB();
    await ExperienceModel.deleteOne({ externalId: id });
    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Experience delete error:", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
