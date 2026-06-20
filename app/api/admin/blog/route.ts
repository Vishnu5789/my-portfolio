import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { BlogPostModel } from "@/models/BlogPost";
import { requireAdminApi, slugify } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getAllPostsAdmin } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;
  return NextResponse.json(await getAllPostsAdmin());
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const slug = body.slug?.trim() || slugify(body.title || `post-${Date.now()}`);

    await connectDB();
    const exists = await BlogPostModel.findOne({ slug });
    if (exists) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }

    await BlogPostModel.create({
      slug,
      title: body.title,
      date: body.date || new Date().toISOString().slice(0, 10),
      excerpt: body.excerpt,
      coverImage: body.coverImage,
      tags: body.tags ?? [],
      content: body.content ?? "",
      published: body.published !== false,
    });

    revalidatePortfolio();
    return NextResponse.json({ success: true, slug });
  } catch (error) {
    console.error("Blog create error:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
