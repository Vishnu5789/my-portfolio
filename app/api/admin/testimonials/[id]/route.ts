import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { TestimonialModel } from "@/models/Testimonial";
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
    const updated = await TestimonialModel.findOneAndUpdate(
      { externalId: id },
      {
        name: body.name,
        role: body.role,
        company: body.company,
        photo: body.photo,
        quote: body.quote,
        rating: body.rating ?? 5,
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
    await TestimonialModel.deleteOne({ externalId: id });
    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
