import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { SkillModel } from "@/models/Skill";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidatePortfolio } from "@/lib/revalidate";
import { getSkills } from "@/lib/content";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;
  return NextResponse.json(await getSkills());
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  try {
    const skills = await request.json();
    if (!Array.isArray(skills)) {
      return NextResponse.json({ error: "Expected array of skills" }, { status: 400 });
    }

    await connectDB();
    await SkillModel.deleteMany({});

    await SkillModel.insertMany(
      skills.map((skill, index) => ({
        name: skill.name,
        category: skill.category,
        proficiency: skill.proficiency,
        icon: skill.icon,
        order: index,
      }))
    );

    revalidatePortfolio();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Skills update error:", error);
    return NextResponse.json({ error: "Failed to update skills" }, { status: 500 });
  }
}
