import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { BlogPostModel } from "@/models/BlogPost";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const { slug } = await params;
    const body = await request.json();

    await connectDB();
    const updated = await BlogPostModel.findOneAndUpdate(
      { slug },
      {
        title: body.title,
        date: body.date,
        excerpt: body.excerpt,
        coverImage: body.coverImage,
        tags: body.tags ?? [],
        content: body.content ?? "",
        published: body.published !== false,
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
    const { slug } = await params;
    await connectDB();
    await BlogPostModel.deleteOne({ slug });
    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
