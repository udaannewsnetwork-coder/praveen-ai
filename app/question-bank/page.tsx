"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, CheckCircle2, XCircle, RotateCcw } from "lucide-react";

type Question = {
  id: string;
  exam: string;
  year: number;
  paper: string;
  subject: string;
  topic: string;
  kind: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
  source: string;
  url: string;
};

const fallbackQuestions: Question[] = [{
  id: "upmsp-2026-27-physics-151-q1a",
  exam: "UP Board Class 12",
  year: 2026,
  paper: "Official Model Paper 2026–27 · Code 151 · Q1(a)",
  subject: "Physics",
  topic: "Electrostatics · Electric Flux",
  kind: "Official Model Paper",
  text: "A charge q is placed at the centre of a face S of a cuboid of dimensions 2L × 2L × L. The area of face S is 4L². What is the electric flux through the face opposite to S?",
  options: ["q / (12ε₀)", "q / (3ε₀)", "q / (2ε₀)", "q / (6ε₀)"],
  answer: 3,
  explanation: "The opposite square face subtends a solid angle of 2π/3 at the charge. Electric flux through an open surface is qΩ/(4πε₀). Therefore Φ = q(2π/3)/(4πε₀) = q/(6ε₀).",
  source: "UPMSP official Class 12 Physics model paper, session 2026–27, code 151, page 1. English translation for practice.",
  url: "https://upmsp.edu.in/Downloads/ModelPaper/class12/151-Physics.pdf",
}];

function answerIndex(answer: string | null | undefined): number {
  if (!answer) return -1;
  const normalized = answer.trim().toUpperCase();
  if (/^[A-Z]$/.test(normalized)) return normalized.charCodeAt(0) - 65;
  const numeric = Number(normalized);
  return Number.isInteger(numeric) ? numeric : -1;
}

export default function QuestionBankPage() {
  const [questions, setQuestions] = useState<Question[]>(fallbackQuestions);
  const [databaseStatus, setDatabaseStatus] = useState("Loading question database…");
  const [exam, setExam] = useState("All exams");
  const [year, setYear] = useState("All years");
  const [subject, setSubject] = useState("All subjects");
  const [kind, setKind] = useState("All types");
  const [query, setQuery] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/question-bank")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Database unavailable");
        return data;
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.items) && data.items.length > 0) {
          const mapped: Question[] = data.items.map((item: any) => ({
            id: String(item.id),
            exam: item.examName,
            year: item.year,
            paper: item.sourceTitle || item.paperCode || "Official source",
            subject: item.subject,
            topic: item.topic || "",
            kind: item.sourceType === "OFFICIAL_PYQ" ? "Official PYQ"
              : item.sourceType === "OFFICIAL_MODEL_PAPER" ? "Official Model Paper"
              : item.sourceType === "OFFICIAL_SAMPLE_PAPER" ? "Official Sample Paper" : "Practice",
            text: item.questionText,
            options: Array.isArray(item.optionsJSON) ? item.optionsJSON.map(String) : [],
            answer: answerIndex(item.correctAnswer),
            explanation: item.explanation || "Explanation not added yet.",
            source: item.sourceTitle || "Verified source",
            url: item.sourceUrl || "",
          })).filter((item: Question) => item.options.length > 0);
          setQuestions(mapped);
          setDatabaseStatus(mapped.length + " verified database question(s) loaded");
        } else {
          setQuestions([]);
          setDatabaseStatus("Database connected; no verified questions have been imported yet.");
        }
      })
      .catch(() => {
        if (active) setDatabaseStatus("Database unavailable — showing the local source-labelled preview.");
      });
    return () => { active = false; };
  }, []);

  const exams = ["All exams", ...Array.from(new Set(questions.map((q) => q.exam)))];
  const years = ["All years", ...Array.from(new Set(questions.map((q) => String(q.year))))];
  const subjects = ["All subjects", ...Array.from(new Set(questions.map((q) => q.subject)))];
  const kinds = ["All types", "Official PYQ", "Official Model Paper", "Official Sample Paper", "Practice"];

  const filtered = useMemo(() => questions.filter((q) => {
    const haystack = [q.exam, q.paper, q.subject, q.topic, q.text].join(" ").toLowerCase();
    return (exam === "All exams" || q.exam === exam)
      && (year === "All years" || String(q.year) === year)
      && (subject === "All subjects" || q.subject === subject)
      && (kind === "All types" || q.kind === kind)
      && haystack.includes(query.trim().toLowerCase());
  }), [questions, exam, year, subject, kind, query]);

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <div className="mb-6">
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge variant="electric">Question database</Badge>
            <Badge variant="outline">Collection range: 2015–2026</Badge>
          </div>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">Solve Questions Online</h1>
          <p className="mt-2 text-sm text-muted">Select an option, submit and view the answer with an explanation. PYQs and official model-paper questions are kept separate.</p>
        </div>
        <Card className="mb-6">
          <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions..." className="w-full rounded-lg border border-border bg-surface-2 py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-electric" />
            </div>
            <select value={exam} onChange={(e) => setExam(e.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">{exams.map((x) => <option key={x}>{x}</option>)}</select>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">{years.map((x) => <option key={x}>{x}</option>)}</select>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">{subjects.map((x) => <option key={x}>{x}</option>)}</select>
            <select value={kind} onChange={(e) => setKind(e.target.value)} className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm">{kinds.map((x) => <option key={x}>{x}</option>)}</select>
          </CardContent>
        </Card>
        <p className="mb-2 text-xs text-muted">{filtered.length} question(s) available · {databaseStatus}</p>
        <div className="space-y-5">
          {filtered.map((q, index) => {
            const done = !!submitted[q.id];
            const selected = answers[q.id];
            const correct = selected === q.answer && q.answer >= 0;
            return (
              <Card key={q.id}>
                <CardContent className="p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge variant="electric">{q.kind}</Badge><Badge variant="outline">{q.exam}</Badge><Badge variant="outline">{q.year}</Badge><Badge variant="outline">{q.subject}</Badge>
                  </div>
                  <p className="mb-1 text-xs text-muted">{q.paper} · {q.topic}</p>
                  <h2 className="mb-4 font-display text-base font-semibold">Q{index + 1}. {q.text}</h2>
                  <div className="space-y-2">
                    {q.options.map((option, i) => {
                      const selectedNow = selected === i;
                      const isAnswer = done && q.answer === i;
                      const isWrong = done && selectedNow && !correct;
                      return (
                        <button key={i} disabled={done} onClick={() => setAnswers((s) => ({ ...s, [q.id]: i }))} className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm ${isAnswer ? "border-emerald-500 bg-emerald-500/10" : isWrong ? "border-red-500 bg-red-500/10" : selectedNow ? "border-electric bg-electric/10" : "border-border bg-surface-2 hover:border-electric/50"}`}>
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs">{String.fromCharCode(65 + i)}</span>
                          <span>{option}</span>
                          {isAnswer && <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400" />}
                          {isWrong && <XCircle className="ml-auto h-4 w-4 text-red-400" />}
                        </button>
                      );
                    })}
                  </div>
                  {!done ? (
                    <Button className="mt-4 w-full sm:w-auto" disabled={selected === undefined} onClick={() => setSubmitted((s) => ({ ...s, [q.id]: true }))}>Submit answer</Button>
                  ) : (
                    <div className="mt-4 rounded-lg border border-border bg-surface-2 p-4">
                      <p className={`mb-2 text-sm font-semibold ${q.answer < 0 ? "text-amber-400" : correct ? "text-emerald-400" : "text-red-400"}`}>{q.answer < 0 ? "Answer key not available for this question." : correct ? "Correct answer!" : "Incorrect — correct answer is shown above."}</p>
                      <p className="text-sm leading-relaxed">{q.explanation}</p>
                      <p className="mt-3 text-xs text-muted">Source: {q.source} {q.url && <a href={q.url} target="_blank" rel="noreferrer" className="underline">View original paper</a>}</p>
                      <Button variant="outline" size="sm" className="mt-3" onClick={() => { setAnswers((s) => { const n = { ...s }; delete n[q.id]; return n; }); setSubmitted((s) => { const n = { ...s }; delete n[q.id]; return n; }); }}><RotateCcw className="mr-2 h-3.5 w-3.5" />Try again</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
          {filtered.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-muted">No verified questions in this batch match these filters yet.</CardContent></Card>}
        </div>
        <div className="mt-7 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100"><strong>Coverage status:</strong> Only source-checked questions are displayed. The 2015–2026 collection is still being assembled; this page does not claim complete archive coverage.</div>
      </div>
    </AppShell>
  );
}
