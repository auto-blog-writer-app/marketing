"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CircleCheck, CircleX, Copy, Eraser, TriangleAlert, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
  score: number;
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

    if (!s["@context"]) {
      results.push({ field: `${prefix}@context`, message: 'Missing @context. Should be "https://schema.org".', severity: "error" });
    } else if (s["@context"] !== "https://schema.org" && s["@context"] !== "http://schema.org") {
      results.push({ field: `${prefix}@context`, message: `Unexpected @context value: "${s["@context"]}". Use "https://schema.org".`, severity: "warning" });
    } else {
      results.push({ field: `${prefix}@context`, message: "@context is valid.", severity: "info" });
      totalScore += 10;
    }

    const type = s["@type"] as string | undefined;
    if (!type) {
      results.push({ field: `${prefix}@type`, message: "Missing @type. Required for all schemas.", severity: "error" });
      return;
    }
    results.push({ field: `${prefix}@type`, message: `Schema type: ${type}`, severity: "info" });
    totalScore += 10;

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

    if (!REQUIRED_BY_TYPE[type]) {
      results.push({ field: `${prefix}@type`, message: `"${type}" is not a commonly validated type. Check schema.org for required fields.`, severity: "warning" });
    }

    totalScore += 15;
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

type FaqSample = { question: string; answer: string };

const EXAMPLES: Record<string, (faq: FaqSample) => string> = {
  BlogPosting: () => JSON.stringify({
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
  SoftwareApplication: () => JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AutoBlogWriter",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://autoblogwriter.app",
    description: "Automated blog content pipeline for React and Next.js apps.",
    offers: { "@type": "Offer", price: "19", priceCurrency: "USD" },
  }, null, 2),
  FAQPage: (faq) => JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      },
    ],
  }, null, 2),
};

// ─── Component ────────────────────────────────────────────────────────────────

const GROUPS: Array<{
  severity: Severity;
  title: string;
  icon: LucideIcon;
  tone: string;
}> = [
  { severity: "error", title: "Errors", icon: CircleX, tone: "text-destructive" },
  { severity: "warning", title: "Warnings", icon: TriangleAlert, tone: "text-foreground" },
  { severity: "info", title: "Passing", icon: CircleCheck, tone: "text-primary" },
];

function plural(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

type SchemaValidatorClientProps = {
  faqSample: FaqSample;
  copyLabel: string;
  clearLabel: string;
};

export function SchemaValidatorClient({
  faqSample,
  copyLabel,
  clearLabel,
}: SchemaValidatorClientProps) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SchemaValidation | null>(null);
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const validate = useCallback(() => {
    if (!input.trim()) return;
    setResult(validateSchema(input));
  }, [input]);

  const replaceInput = (value: string) => {
    setInput(value);
    setResult(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(input);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 2000);
  };

  const count = (severity: Severity) =>
    result?.results.filter((item) => item.severity === severity).length ?? 0;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <div className="min-w-0">
        <h2 className="type-h3">
          <label htmlFor="json-ld-input">Your JSON-LD</label>
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Load example">
          <span aria-hidden="true" className="type-small text-text-secondary">
            Load example:
          </span>
          {Object.entries(EXAMPLES).map(([type, build]) => (
            <Button
              key={type}
              type="button"
              variant="outline"
              size="compact"
              onClick={() => replaceInput(build(faqSample))}
            >
              {type}
            </Button>
          ))}
        </div>

        <textarea
          id="json-ld-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="code-block type-code mt-3 block h-[26rem] w-full resize-y rounded-[0.625rem] border-input bg-background px-4 py-3"
          spellCheck={false}
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button type="button" onClick={validate} disabled={!input.trim()}>
            Validate Schema
          </Button>
          <Button type="button" variant="outline" size="icon" aria-label={copyLabel} title={copyLabel} className="size-12" onClick={handleCopy}>
            <Copy aria-hidden="true" strokeWidth={1.75} />
          </Button>
          <Button type="button" variant="outline" size="icon" aria-label={clearLabel} title={clearLabel} className="size-12" onClick={() => replaceInput("")}>
            <Eraser aria-hidden="true" strokeWidth={1.75} />
          </Button>
          <p role="status" className="type-small text-text-secondary">
            {copied ? "Copied to clipboard" : ""}
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <h2 id="validation-results" className="type-h3">
          Validation Results
        </h2>
        {/* Only the summary is announced. The full list below can be long. */}
        <div role="status" aria-labelledby="validation-results" className="mt-3">
          {result ? (
            <Card className="bg-surface-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  {result.valid ? (
                    <CircleCheck aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-primary" />
                  ) : (
                    <CircleX aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-destructive" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {result.valid ? "Valid schema" : "Schema has errors"}
                    </p>
                    <p className="type-small text-text-secondary">
                      {result.type ?? "Unknown type"} · {plural(count("error"), "error")} ·{" "}
                      {plural(count("warning"), "warning")}
                    </p>
                  </div>
                </div>
                <p className="type-h3 shrink-0 tabular-nums">
                  {result.score}
                  <span className="type-small font-normal text-text-secondary"> / 100</span>
                </p>
              </div>
            </Card>
          ) : (
            <p className="type-body grid min-h-44 place-items-center rounded-[0.625rem] border border-border p-6 text-center text-text-secondary">
              Results will appear here after validation
            </p>
          )}
        </div>

        {result ? (
          <div className="mt-6 space-y-6">
            {GROUPS.filter((group) => count(group.severity) > 0).map((group) => (
              <div key={group.severity}>
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-2 border-t border-border">
                  {result.results
                    .filter((item) => item.severity === group.severity)
                    .map((item, index) => (
                      <li key={`${item.field}-${index}`} className="flex gap-3 border-b border-border py-3">
                        <group.icon aria-hidden="true" strokeWidth={1.75} className={`size-5 shrink-0 ${group.tone}`} />
                        <div className="min-w-0">
                          <p className="type-code break-words">{item.field}</p>
                          <p className="type-small break-words text-text-secondary">{item.message}</p>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
