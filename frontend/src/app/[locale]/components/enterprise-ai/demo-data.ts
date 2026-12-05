import fixture from "./demo-data.fixture.json";

export type LocaleText = { vi: string; en: string };

export type DemoDocument = {
  id: string;
  title: LocaleText;
  format: "pdf" | "docx" | "xlsx" | "csv" | "drawing" | "form";
  category: LocaleText;
  version: string;
  status: "current" | "archived";
  page: number;
  section: string;
  excerpt: LocaleText;
};

export type DemoQuestion = {
  id: string;
  question: LocaleText;
  citationIds: string[];
  answer: LocaleText;
};

export type MonthlyRecord = {
  month: string;
  revenueA: number;
  revenueB: number;
  cogs: number;
};

export type DemoData = {
  synthetic: true;
  label: LocaleText;
  currency: "VND";
  unit: "million";
  year: number;
  asOf: string;
  source: string;
  monthly: MonthlyRecord[];
  documents: DemoDocument[];
  questions: DemoQuestion[];
};

// Keep the fixture inside the frontend build context so Docker and local builds
// use the same versioned synthetic values and source excerpts.
export const demoData = fixture as DemoData;
export const currentDocuments = demoData.documents.filter(
  (document) => document.status === "current",
);

export function getQuestion(id: string) {
  return demoData.questions.find((question) => question.id === id);
}

export function getCurrentCitation(id: string) {
  return currentDocuments.find((document) => document.id === id);
}
