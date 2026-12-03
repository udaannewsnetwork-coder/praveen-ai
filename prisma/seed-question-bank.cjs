const { PrismaClient, QuestionSourceType } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // This is an official model-paper question, NOT a past-year exam question.
  // English wording is a practice translation of the official UPMSP paper.
  await prisma.questionBankItem.upsert({
    where: {
      examName_year_session_paperCode_questionNumber: {
        examName: "UP Board Class 12",
        year: 2026,
        session: "2026-27",
        paperCode: "151",
        questionNumber: "1(a)",
      },
    },
    update: {
      verified: true,
      verifiedAt: new Date(),
      sourceUrl: "https://upmsp.edu.in/Downloads/ModelPaper/class12/151-Physics.pdf",
    },
    create: {
      examName: "UP Board Class 12",
      examCategory: "BOARDS",
      year: 2026,
      session: "2026-27",
      paperCode: "151",
      questionNumber: "1(a)",
      subject: "Physics",
      topic: "Electrostatics - Electric Flux",
      language: "en",
      questionText: "A charge q is placed at the centre of a face S of a cuboid of dimensions 2L × 2L × L. The area of face S is 4L². What is the electric flux through the face opposite to S?",
      optionsJSON: ["q / (12ε₀)", "q / (3ε₀)", "q / (2ε₀)", "q / (6ε₀)"],
      correctAnswer: "D",
      explanation: "The opposite square face subtends a solid angle of 2π/3 at the charge. Electric flux through an open surface is qΩ/(4πε₀), so Φ = q(2π/3)/(4πε₀) = q/(6ε₀).",
      sourceType: QuestionSourceType.OFFICIAL_MODEL_PAPER,
      sourceTitle: "UPMSP Class 12 Physics Official Model Paper 2026-27, Code 151, Question 1(a). English translation for practice.",
      sourceUrl: "https://upmsp.edu.in/Downloads/ModelPaper/class12/151-Physics.pdf",
      verified: true,
      verifiedAt: new Date(),
    },
  });
  console.log("Seeded 1 source-labelled official model-paper question.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
