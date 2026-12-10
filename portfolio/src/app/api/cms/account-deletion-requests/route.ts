import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const rows = await prisma.accountDeletionRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return NextResponse.json(rows);
}
