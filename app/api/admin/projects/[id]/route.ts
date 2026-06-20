import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ProjectModel } from "@/models/Project";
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
    const updated = await ProjectModel.findOneAndUpdate(
      { externalId: id },
      {
        title: body.title,
        description: body.description,
        longDescription: body.longDescription,
        thumbnail: body.thumbnail,
        category: body.category,
        technologies: body.technologies ?? [],
        githubUrl: body.githubUrl,
        liveUrl: body.liveUrl,
        featured: Boolean(body.featured),
        year: body.year,
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;
    await connectDB();
    await ProjectModel.deleteOne({ externalId: id });
    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
