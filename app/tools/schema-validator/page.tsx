"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, ClipboardDocumentIcon, ArrowPathIcon } from "@heroicons/react/20/solid";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";


import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Free JSON-LD Schema Validator for Next.js | AutoBlogWriter";
const description =
  "Validate your JSON-LD structured data instantly. Check for missing required fields, rich result eligibility, and common schema.org mistakes — free, no account needed.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/tools/schema-validator",
  type: "website",
});

// ─── Types ────────────────────────────────────────────────────────────────────

type Severity = "error" | "warning" | "info";

interface ValidationResult {
  field: string;
  message: string;
  severity: Severity;
}

interface SchemaValidation {
  valid: boolean;
  type: string | null;
  results: ValidationResult[];
  score: number; // 0–100
}

// ─── Validator logic ──────────────────────────────────────────────────────────

const REQUIRED_BY_TYPE: Record<string, string[]> = {
  Article: ["headline", "author", "datePublished"],
  BlogPosting: ["headline", "author", "datePublished"],
  SoftwareApplication: ["name", "applicationCategory", "operatingSystem"],
  Organization: ["name", "url"],
  WebSite: ["name", "url"],
  Product: ["name", "offers"],
  FAQPage: ["mainEntity"],
  BreadcrumbList: ["itemListElement"],
  WebPage: ["name", "url"],
  LocalBusiness: ["name", "address", "telephone"],
};

const RECOMMENDED_BY_TYPE: Record<string, string[]> = {
  Article: ["description", "image", "dateModified", "mainEntityOfPage"],
  BlogPosting: ["description", "image", "dateModified", "mainEntityOfPage"],
  SoftwareApplication: ["description", "url", "offers", "featureList"],
  Organization: ["description", "logo", "contactPoint", "sameAs"],
  WebSite: ["description", "potentialAction"],
  Product: ["description", "image", "brand", "aggregateRating"],
  FAQPage: [],
  BreadcrumbList: [],
  WebPage: ["description"],
  LocalBusiness: ["openingHours", "geo", "url"],
};

function validateSchema(input: string): SchemaValidation {
  const results: ValidationResult[] = [];
  let parsed: unknown;

  // Parse JSON
  try {
    parsed = JSON.parse(input);
  } catch {
    return {
      valid: false,
      type: null,
      score: 0,
      results: [{ field: "JSON", message: "Invalid JSON — check for missing commas, brackets, or quotes.", severity: "error" }],
    };
  }

  // Unwrap @graph if present
  const schemas: unknown[] = [];
  if (Array.isArray(parsed)) {
    schemas.push(...parsed);
  } else if (parsed && typeof parsed === "object" && "@graph" in (parsed as object)) {
    const graph = (parsed as Record<string, unknown>)["@graph"];
    if (Array.isArray(graph)) schemas.push(...graph);
  } else {
    schemas.push(parsed);
  }

  if (schemas.length === 0) {
    return { valid: false, type: null, score: 0, results: [{ field: "schema", message: "No schema objects found.", severity: "error" }] };
  }

  let totalScore = 0;

  schemas.forEach((schema, idx) => {
    const prefix = schemas.length > 1 ? `[${idx}] ` : "";
    if (typeof schema !== "object" || schema === null) {
      results.push({ field: `${prefix}schema`, message: "Schema must be an object.", severity: "error" });
      return;
    }

    const s = schema as Record<string, unknown>;

    // @context
    if (!s["@context"]) {
      results.push({ field: `${prefix}@context`, message: 'Missing @context. Should be "https://schema.org".', severity: "error" });
    } else if (s["@context"] !== "https://schema.org" && s["@context"] !== "http://schema.org") {
      results.push({ field: `${prefix}@context`, message: `Unexpected @context value: "${s["@context"]}". Use "https://schema.org".`, severity: "warning" });
    } else {
      results.push({ field: `${prefix}@context`, message: "@context is valid.", severity: "info" });
      totalScore += 10;
    }

    // @type
    const type = s["@type"] as string | undefined;
    if (!type) {
      results.push({ field: `${prefix}@type`, message: "Missing @type. Required for all schemas.", severity: "error" });
      return;
    }
    results.push({ field: `${prefix}@type`, message: `Schema type: ${type}`, severity: "info" });
    totalScore += 10;

    // Required fields
    const required = REQUIRED_BY_TYPE[type] ?? [];
    let requiredPassed = 0;
    required.forEach((field) => {
      if (!s[field]) {
        results.push({ field: `${prefix}${field}`, message: `Missing required field "${field}" for ${type}.`, severity: "error" });
      } else {
        results.push({ field: `${prefix}${field}`, message: `"${field}" is present.`, severity: "info" });
        requiredPassed++;
      }
    });
    if (required.length > 0) totalScore += Math.round((requiredPassed / required.length) * 40);

    // Recommended fields
    const recommended = RECOMMENDED_BY_TYPE[type] ?? [];
    let recPassed = 0;
    recommended.forEach((field) => {
      if (!s[field]) {
        results.push({ field: `${prefix}${field}`, message: `Recommended field "${field}" is missing — may improve rich result eligibility.`, severity: "warning" });
      } else {
        results.push({ field: `${prefix}${field}`, message: `"${field}" is present.`, severity: "info" });
        recPassed++;
      }
    });
    if (recommended.length > 0) totalScore += Math.round((recPassed / recommended.length) * 25);

    // Type-specific checks
    if ((type === "Article" || type === "BlogPosting") && s["headline"]) {
      const hl = s["headline"] as string;
      if (hl.length > 110) {
        results.push({ field: `${prefix}headline`, message: `Headline is ${hl.length} chars — Google truncates at ~110. Consider shortening.`, severity: "warning" });
      }
    }

    if (type === "SoftwareApplication" && s["offers"]) {
      const offers = s["offers"] as Record<string, unknown>;
      if (!offers["price"] && offers["price"] !== 0) {
        results.push({ field: `${prefix}offers.price`, message: 'Missing "price" inside offers. Required for rich results.', severity: "error" });
      }
      if (!offers["priceCurrency"]) {
        results.push({ field: `${prefix}offers.priceCurrency`, message: 'Missing "priceCurrency" inside offers (e.g. "USD").', severity: "error" });
      }
    }

    if (type === "FAQPage" && s["mainEntity"]) {
      const entities = s["mainEntity"] as unknown[];
      if (!Array.isArray(entities) || entities.length === 0) {
        results.push({ field: `${prefix}mainEntity`, message: "mainEntity should be a non-empty array of Question objects.", severity: "error" });
      } else {
        entities.forEach((q: unknown, i: number) => {
          const question = q as Record<string, unknown>;
          if (!question["name"]) results.push({ field: `${prefix}mainEntity[${i}].name`, message: `Question ${i} is missing "name" (the question text).`, severity: "error" });
          if (!question["acceptedAnswer"]) results.push({ field: `${prefix}mainEntity[${i}].acceptedAnswer`, message: `Question ${i} is missing "acceptedAnswer".`, severity: "error" });
        });
      }
    }

    // Unknown type warning
    if (!REQUIRED_BY_TYPE[type]) {
      results.push({ field: `${prefix}@type`, message: `"${type}" is not a commonly validated type. Check schema.org for required fields.`, severity: "warning" });
    }

    totalScore += 15; // bonus for reaching this point
  });

  const score = Math.min(100, Math.round(totalScore / schemas.length));
  const hasErrors = results.some((r) => r.severity === "error");

  return {
    valid: !hasErrors,
    type: schemas.length === 1 ? ((schemas[0] as Record<string, unknown>)["@type"] as string) ?? null : `${schemas.length} schemas`,
    score,
    results,
  };
}

// ─── Examples ─────────────────────────────────────────────────────────────────

const EXAMPLES: Record<string, string> = {
  BlogPosting: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "How to Automate Blog Publishing in Next.js",
    description: "A complete guide to building an automated blog pipeline for Next.js apps.",
    datePublished: "2026-03-15T00:00:00Z",
    dateModified: "2026-03-15T00:00:00Z",
    author: { "@type": "Organization", name: "AutoBlogWriter Team" },
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://autoblogwriter.app/blog/example" },
    image: ["https://autoblogwriter.app/og-image.png"],
  }, null, 2),
  SoftwareApplication: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AutoBlogWriter",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://autoblogwriter.app",
    description: "Automated blog content pipeline for React and Next.js apps.",
    offers: { "@type": "Offer", price: "19", priceCurrency: "USD" },
  }, null, 2),
  FAQPage: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is AutoBlogWriter?", acceptedAnswer: { "@type": "Answer", text: "An SDK for automating blog content pipelines in Next.js and React apps." } },
      { "@type": "Question", name: "How long does setup take?", acceptedAnswer: { "@type": "Answer", text: "Most developers are live in under 5 minutes." } },
    ],
  }, null, 2),
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function SchemaValidatorPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SchemaValidation | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = useCallback(() => {
    if (!input.trim()) return;
    setResult(validateSchema(input));
  }, [input]);

  const loadExample = (type: string) => {
    setInput(EXAMPLES[type]);
    setResult(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput("");
    setResult(null);
  };

  const errors = result?.results.filter((r) => r.severity === "error") ?? [];
  const warnings = result?.results.filter((r) => r.severity === "warning") ?? [];
  const infos = result?.results.filter((r) => r.severity === "info") ?? [];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* ── Header ── */}
        <div className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-base/7 font-semibold text-primary">Free Tool</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                JSON-LD Schema Validator
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Paste your structured data and instantly check for missing required fields, rich result eligibility, and common mistakes.
                No account needed.
              </p>
              <p className="mt-3 text-sm text-gray-500">
                Supports Article, BlogPosting, SoftwareApplication, FAQPage, Organization, WebSite, Product, and more.
              </p>
            </div>
          </div>
        </div>

        {/* ── Main tool ── */}
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

            {/* Left: Input */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-900">Your JSON-LD</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Load example:</span>
                  {Object.keys(EXAMPLES).map((type) => (
                    <button
                      key={type}
                      onClick={() => loadExample(type)}
                      className="rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Paste your JSON-LD schema here...\n\n{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  ...\n}`}
                  className="w-full h-[420px] rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  spellCheck={false}
                />
                <div className="absolute top-3 right-3 flex gap-1">
                  <button
                    onClick={handleCopy}
                    title="Copy"
                    className="rounded-md p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
                  >
                    <ClipboardDocumentIcon className="size-4" />
                  </button>
                  <button
                    onClick={handleClear}
                    title="Clear"
                    className="rounded-md p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
                  >
                    <ArrowPathIcon className="size-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={validate}
                disabled={!input.trim()}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Validate Schema
              </button>

              {copied && <p className="text-center text-xs text-primary">Copied to clipboard</p>}
            </div>

            {/* Right: Results */}
            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-gray-900">Validation Results</h2>

              {!result && (
                <div className="flex h-[420px] items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50">
                  <p className="text-sm text-gray-400">Results will appear here after validation</p>
                </div>
              )}

              {result && (
                <div className="flex flex-col gap-4">
                  {/* Score card */}
                  <div className={`rounded-xl border p-5 ${result.valid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {result.valid
                          ? <CheckCircleIcon className="size-7 text-green-600" />
                          : <XCircleIcon className="size-7 text-red-500" />
                        }
                        <div>
                          <p className={`text-sm font-semibold ${result.valid ? "text-green-800" : "text-red-700"}`}>
                            {result.valid ? "Valid schema" : "Schema has errors"}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {result.type ?? "Unknown type"} · {errors.length} error{errors.length !== 1 ? "s" : ""} · {warnings.length} warning{warnings.length !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-3xl font-bold ${result.score >= 80 ? "text-green-700" : result.score >= 50 ? "text-yellow-600" : "text-red-600"}`}>
                          {result.score}
                        </p>
                        <p className="text-xs text-gray-500">/ 100</p>
                      </div>
                    </div>
                    {/* Score bar */}
                    <div className="mt-4 h-1.5 w-full rounded-full bg-white/60">
                      <div
                        className={`h-1.5 rounded-full transition-all ${result.score >= 80 ? "bg-green-500" : result.score >= 50 ? "bg-yellow-400" : "bg-red-400"}`}
                        style={{ width: `${result.score}%` }}
                      />
                    </div>
                  </div>

                  {/* Results list */}
                  <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">
                    {errors.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2">Errors</p>
                        {errors.map((r, i) => (
                          <div key={i} className="flex gap-2.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 mb-1.5">
                            <XCircleIcon className="size-4 shrink-0 text-red-500 mt-0.5" />
                            <div>
                              <p className="text-xs font-mono font-medium text-red-700">{r.field}</p>
                              <p className="text-xs text-red-600 mt-0.5">{r.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {warnings.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-yellow-600 uppercase tracking-wide mb-2 mt-1">Warnings</p>
                        {warnings.map((r, i) => (
                          <div key={i} className="flex gap-2.5 rounded-lg border border-yellow-100 bg-yellow-50 px-3 py-2.5 mb-1.5">
                            <ExclamationTriangleIcon className="size-4 shrink-0 text-yellow-500 mt-0.5" />
                            <div>
                              <p className="text-xs font-mono font-medium text-yellow-700">{r.field}</p>
                              <p className="text-xs text-yellow-700 mt-0.5">{r.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {infos.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 mt-1">Passing</p>
                        {infos.map((r, i) => (
                          <div key={i} className="flex gap-2.5 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2.5 mb-1.5">
                            <CheckCircleIcon className="size-4 shrink-0 text-green-500 mt-0.5" />
                            <div>
                              <p className="text-xs font-mono font-medium text-gray-600">{r.field}</p>
                              <p className="text-xs text-gray-500 mt-0.5">{r.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Info section ── */}
          <div className="mt-20 border-t border-gray-100 pt-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Why JSON-LD schema matters</h2>
              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3 text-sm text-gray-600">
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Rich results eligibility</p>
                  <p>Google uses structured data to generate rich results — star ratings, FAQ dropdowns, article details. Missing required fields disqualifies your page entirely.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">AI citation signals</p>
                  <p>AI systems like Google's AI Overviews and Perplexity use schema to understand authorship, dates, and content type. Clean schema improves your chances of being cited.</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Programmatic enforcement</p>
                  <p>The best time to catch schema errors is at generation time, not after publishing. AutoBlogWriter enforces valid schema on every post automatically.</p>
                </div>
              </div>
              <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">Want schema generated and validated automatically?</p>
                  <p className="text-sm text-gray-500 mt-1">AutoBlogWriter enforces valid JSON-LD on every post — no manual checking needed.</p>
                </div>
                <Link
                  href="https://app.autoblogwriter.app/signup"
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}