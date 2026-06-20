import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { TestimonialModel } from "@/models/Testimonial";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getTestimonials } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;
  return NextResponse.json(await getTestimonials());
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const externalId = body.id || `test-${Date.now()}`;

    await connectDB();
    const count = await TestimonialModel.countDocuments();

    await TestimonialModel.create({
      externalId,
      name: body.name,
      role: body.role,
      company: body.company,
      photo: body.photo,
      quote: body.quote,
      rating: body.rating ?? 5,
      order: count,
    });

    revalidatePortfolio();
    return NextResponse.json({ success: true, id: externalId });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create testimonial" }, { status: 500 });
  }
}
