"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, FileText, ShieldCheck, BookOpenCheck } from "lucide-react";

type PaperSource = {
  title: string;
  exams: string[];
  kind: "PYQ / question papers" | "Model / sample papers" | "Answer keys";
  description: string;
  url: string;
  source: string;
  note: string;
};

const SOURCES: PaperSource[] = [
  {
    title: "UP Board (UPMSP) Model Papers",
    exams: ["UP Board Class 10", "UP Board Class 12"],
    kind: "Model / sample papers",
    description: "Board-office model papers by class and subject, including Class 12 Physics, Chemistry, Mathematics and other subjects.",
    url: "https://upmsp.edu.in/Board_ModelPaper.aspx",
    source: "UPMSP official website",
    note: "Official model papers. These are not past-year board papers.",
  },
  {
    title: "UP Board Student Study Material",
    exams: ["UP Board Class 10", "UP Board Class 12"],
    kind: "Model / sample papers",
    description: "Official student resources including syllabus, model papers and question banks.",
    url: "https://upmsp.edu.in/",
    source: "UPMSP official website",
    note: "Choose the relevant class and resource on the official portal.",
  },
  {
    title: "CBSE Class 10 Sample Papers",
    exams: ["CBSE Class 10"],
    kind: "Model / sample papers",
    description: "Sample Question Papers and marking schemes published by CBSE Academic.",
    url: "https://cbseacademic.nic.in/SQP_CLASSX_2025-26.html",
    source: "CBSE Academic",
    note: "Session-specific sample paper page; confirm the current session before practice.",
  },
  {
    title: "CBSE Class 12 Sample Papers",
    exams: ["CBSE Class 12"],
    kind: "Model / sample papers",
    description: "Subject-wise sample question papers and marking schemes for Senior Secondary.",
    url: "https://cbseacademic.nic.in/SQP_CLASSXII_2025-26.html",
    source: "CBSE Academic",
    note: "Session-specific sample paper page; confirm the current session before practice.",
  },
  {
    title: "NTA Downloads — JEE Main, NEET, CUET",
    exams: ["JEE Main", "NEET UG", "CUET UG", "UGC NET"],
    kind: "PYQ / question papers",
    description: "NTA's official downloads area for exam-wise and year-wise papers, answer keys and related documents where published.",
    url: "https://www.nta.ac.in/Downloads",
    source: "National Testing Agency",
    note: "Availability varies by exam and year. Some items are answer keys or candidate response documents, not open public question-paper PDFs.",
  },
  {
    title: "JEE Advanced Question Paper Archive",
    exams: ["JEE Advanced"],
    kind: "PYQ / question papers",
    description: "Official archive of JEE Advanced question papers and examination resources.",
    url: "https://jeeadv.ac.in/archive.html",
    source: "JEE Advanced official website",
    note: "Use the archive to select the year and paper. Check the corresponding official answer key separately.",
  },
  {
    title: "UPSC Previous Year Question Papers",
    exams: ["UPSC CSE", "NDA", "CDS", "CAPF", "Other UPSC exams"],
    kind: "PYQ / question papers",
    description: "Exam-wise official question papers published by UPSC, with an archive for older papers.",
    url: "https://www.upsc.gov.in/exam-documents/question-papers/",
    source: "Union Public Service Commission",
    note: "Select the examination and year on the UPSC portal.",
  },
  {
    title: "UPSC Previous Exam Details",
    exams: ["UPSC CSE", "NDA", "CDS", "CAPF", "Other UPSC exams"],
    kind: "Answer keys",
    description: "Previous exam documents such as question papers, answer keys, cut-offs and notices where released.",
    url: "https://www.upsc.gov.in/previous-exam-details/",
    source: "Union Public Service Commission",
    note: "Document availability differs by examination and stage.",
  },
  {
    title: "SSC Answer Keys & Response Sheets",
    exams: ["SSC CGL", "SSC CHSL", "SSC GD", "SSC JE", "SSC Selection Posts"],
    kind: "Answer keys",
    description: "Official notices for tentative/final answer keys and candidate response sheets.",
    url: "https://ssc.gov.in/home/answer-key",
    source: "Staff Selection Commission",
    note: "Response sheets may be time-limited and require candidate login. We do not label memory-based sets as official papers.",
  },
];

const EXAM_FILTERS = ["All exams", ...Array.from(new Set(SOURCES.flatMap((source) => source.exams)))];
const KIND_FILTERS = ["All resources", "PYQ / question papers", "Model / sample papers", "Answer keys"];

export default function PaperLibraryPage() {
  const [query, setQuery] = useState("");
  const [exam, setExam] = useState("All exams");
  const [kind, setKind] = useState("All resources");

  const filtered = useMemo(() => SOURCES.filter((source) => {
    const text = [source.title, source.description, source.source, ...source.exams].join(" ").toLowerCase();
    return (exam === "All exams" || source.exams.includes(exam))
      && (kind === "All resources" || source.kind === kind)
      && text.includes(query.trim().toLowerCase());
  }), [query, exam, kind]);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <div className="mb-7">
          <div className="mb-2 flex items-center gap-2">
            <BookOpenCheck className="h-6 w-6 text-electric-glow" />
            <Badge variant="electric">Official source directory</Badge>
          </div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">PYQ & Model Paper Library</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted">
            Find official exam portals, previous papers, model papers and answer keys. Open the publisher's source to view or download the original document.
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="grid gap-3 p-4 md:grid-cols-[1fr_220px_220px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search exam, board or resource..." className="w-full rounded-lg border border-border bg-surface-2 py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-electric" />
            </div>
            <select value={exam} onChange={(event) => setExam(event.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-sm text-foreground">
              {EXAM_FILTERS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={kind} onChange={(event) => setKind(event.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-sm text-foreground">
              {KIND_FILTERS.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </CardContent>
        </Card>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">{filtered.length} official source portals</p>
          <p className="flex items-center gap-1 text-xs text-emerald-glow"><ShieldCheck className="h-3.5 w-3.5" /> Links point to exam authorities</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((source) => (
            <Card key={source.title} className="h-full">
              <CardContent className="flex h-full flex-col p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{source.kind}</Badge>
                  <Badge variant="secondary">Official portal</Badge>
                </div>
                <h2 className="font-display text-base font-semibold">{source.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{source.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {source.exams.map((item) => <Badge key={item} variant="outline">{item}</Badge>)}
                </div>
                <p className="mt-3 text-xs text-muted">{source.source}</p>
                <p className="mt-2 rounded-md bg-surface-2 p-2.5 text-xs leading-relaxed text-muted">{source.note}</p>
                <a href={source.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-medium text-white hover:opacity-90">
                  <FileText className="h-4 w-4" /> Open official source <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && <p className="col-span-full py-12 text-center text-sm text-muted">No matching source found. Try another exam or keyword.</p>}
        </div>

        <div className="mt-7 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
          <strong>Trust & accuracy rule:</strong> A PYQ must have an identifiable exam, year, paper/set and source. A board-issued sample/model paper is shown separately. Memory-based questions and AI-generated practice questions will never be marked as official PYQs.
        </div>
      </div>
    </AppShell>
  );
}
