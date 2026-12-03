import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { QuestionSourceType } from "@prisma/client";

export const dynamic = "force-dynamic";

const allowedSourceTypes = new Set<string>(Object.values(QuestionSourceType));

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const exam = searchParams.get("exam");
  const yearParam = searchParams.get("year");
  const subject = searchParams.get("subject");
  const sourceType = searchParams.get("sourceType");

  if (yearParam && yearParam !== "all" && (!/^\\d{4}$/.test(yearParam) || Number(yearParam) < 1900 || Number(yearParam) > 2100)) {
    return NextResponse.json({ message: "Invalid year filter." }, { status: 400 });
  }
  if (sourceType && sourceType !== "all" && !allowedSourceTypes.has(sourceType)) {
    return NextResponse.json({ message: "Invalid source type filter." }, { status: 400 });
  }

  const where = {
    verified: true,
    ...(exam && exam !== "all" ? { examName: exam } : {}),
    ...(yearParam && yearParam !== "all" ? { year: Number(yearParam) } : {}),
    ...(subject && subject !== "all" ? { subject } : {}),
    ...(sourceType && sourceType !== "all" ? { sourceType: sourceType as QuestionSourceType } : {}),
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
