import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";
import { requireAdminApi } from "@/lib/admin-api";
import type { ContactMessage } from "@/types/portfolio";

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

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  await connectDB();
  const docs = await ContactMessageModel.find()
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json(docs.map(toContactMessage));
}
