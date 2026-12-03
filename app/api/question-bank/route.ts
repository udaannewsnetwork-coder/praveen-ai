import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const exam = searchParams.get("exam");
  const year = searchParams.get("year");
  const subject = searchParams.get("subject");
  const sourceType = searchParams.get("sourceType");
  const where = {
    verified: true,
    ...(exam && exam !== "all" ? { examName: exam } : {}),
    ...(year && year !== "all" ? { year: Number(year) } : {}),
    ...(subject && subject !== "all" ? { subject } : {}),
    ...(sourceType && sourceType !== "all" ? { sourceType: sourceType as any } : {}),
  };

  try {
    const items = await prisma.questionBankItem.findMany({
      where,
      orderBy: [{ year: "desc" }, { examName: "asc" }, { questionNumber: "asc" }],
      take: 200,
    });
    return NextResponse.json({ items, count: items.length, source: "database" });
  } catch (error) {
    console.error("Question bank database read failed:", error);
    return NextResponse.json(
      { items: [], count: 0, source: "database-unavailable", message: "Question database is not connected yet. Configure DATABASE_URL and run the Prisma setup commands." },
      { status: 503 },
    );
  }
}
