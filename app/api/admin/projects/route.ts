import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ProjectModel } from "@/models/Project";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getProjects } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;
  return NextResponse.json(await getProjects());
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const externalId = body.id || `proj-${Date.now()}`;

    await connectDB();
    const count = await ProjectModel.countDocuments();

    await ProjectModel.create({
      externalId,
      title: body.title,
      description: body.description,
      longDescription: body.longDescription,
      thumbnail: body.thumbnail,
      category: body.category,
      technologies: body.technologies ?? [],
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      featured: Boolean(body.featured),
      year: body.year ?? new Date().getFullYear(),
      order: count,
    });

    revalidatePortfolio();
    return NextResponse.json({ success: true, id: externalId });
  } catch (error) {
    console.error("Project create error:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
