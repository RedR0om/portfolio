import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { accountDeletionStatusSchema } from "@/lib/validations/forms";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const { error } = await requireAdmin();
  if (error) return error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const { id } = await params;
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = accountDeletionStatusSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const row = await prisma.accountDeletionRequest.update({
      where: { id },
      data: {
        status: parsed.data.status,
        adminNotes: parsed.data.adminNotes?.trim() || null,
      },
    });
    return NextResponse.json(row);
  } catch {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
}
