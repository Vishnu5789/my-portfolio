import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";
import { requireAdminApi } from "@/lib/admin-api";
import type { ContactMessage } from "@/types/portfolio";

type RouteContext = { params: Promise<{ id: string }> };

function toContactMessage(doc: {
  _id: { toString(): string };
  name?: string;
  email?: string;
  message?: string;
  read?: boolean;
  createdAt?: Date;
}): ContactMessage {
  return {
    id: doc._id.toString(),
    name: doc.name ?? "",
    email: doc.email ?? "",
    message: doc.message ?? "",
    read: Boolean(doc.read),
    createdAt: doc.createdAt?.toISOString() ?? new Date().toISOString(),
  };
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const body = await request.json();

  await connectDB();
  const doc = await ContactMessageModel.findByIdAndUpdate(
    id,
    { read: Boolean(body.read) },
    { new: true }
  ).lean();

  if (!doc) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  return NextResponse.json(toContactMessage(doc));
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { id } = await context.params;

  await connectDB();
  const doc = await ContactMessageModel.findByIdAndDelete(id);
  if (!doc) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
