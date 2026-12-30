import type { CSSProperties } from "react";
import { CloseBand } from "@/components/CTA";
import { CodeBlock } from "@/components/CodeBlock";
import { CodeWindow } from "@/components/CodeWindow";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Heading, Section } from "@/components/Section";
import { SignupLink, TrackedLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { DOCS_URL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.workflowsTitle"),
  description: copy("meta.routes.workflowsDescription"),
  path: "/agentic-workflows",
});

const capabilities = [
  {
    name: "Validate before execution",
    description: "Use workflow validation before starting runs so malformed specs fail fast before any publishing actions.",
  },
  {
    name: "Run the full pipeline",
    description: "Execute end-to-end flows across idea generation, draft creation, scheduling, and publishing.",
  },
  {
    name: "Resume, retry, and inspect",
    description: "Resume runs when needed, check current state, and inspect event logs for predictable operational debugging.",
  },
  {
    name: "Agent-friendly output contract",
    description: "All commands return a JSON envelope with clear exit codes, making integrations with CI and coding agents reliable.",
  },
];

const specFields = [
  "version + workspace",
  "inputs (keywords, style, count)",
  "schedule (strategy, timezone, startAt)",
  "publish mode (scheduled or immediate)",
  "execution controls (retry, concurrency)",
  "flow order (idea -> draft -> schedule -> publish)",
  "outputs (summary files and artifacts)",
];

const commonFlows = [
  {
    name: "Weekly scheduled publishing",
    description: "Define fixed publish windows with timezone and weekend controls, then let the run orchestrate the entire path from ideas to scheduled posts.",
  },
  {
    name: "Publish-now execution",
    description: "Use immediate mode for high-priority topics while still preserving metadata and structured publishing constraints.",
  },
  {
    name: "Safe recovery",
    description: "Resume interrupted runs or rerun with bounded retries so transient failures do not require manual rework.",
  },
];

const commands = [
  {
    command: "autoblogwriter runs:validate --file workflow.json",
    description: "Validate spec syntax and workspace access",
  },
  {
    command: "autoblogwriter runs:start --file workflow.json",
    description: "Execute the workflow end-to-end",
  },
  {
    command: "autoblogwriter runs:status <runId>",
    description: "Check progress of a specific run",
  },
  {
    command: "autoblogwriter runs:logs <runId>",
    description: "Stream real-time execution logs",
  },
];

const workflowFile = `{
  "version": "1",
  "workspace": "my-workspace",
  "inputs": {
    "keywords": ["saas onboarding", "activation"],
    "contentStyle": "Educational",
    "count": 2
  },
  "schedule": {
    "strategy": "fixed_time",
    "timezone": "America/New_York",
    "fixedTimeOfDay": "09:00",
    "skipWeekends": true
  },
  "publish": { "mode": "scheduled" },
  "flow": ["idea", "draft", "schedule", "publish"]
}`;

const runOutput = `$ autoblogwriter runs:start --file workflow.json

{
  "ok": true,
  "command": "runs:start",
  "data": { "runId": "run_9872", "status": "completed", "postsCreated": 2 },
  "meta": { "workspace": "my-workspace" },
  "error": null
}`;

type Feature = { name: string; description: string };

function FeatureList({ items, className }: { items: Feature[]; className: string }) {
  return (
    <ul className={cn("mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:gap-y-14", className)}>
      {items.map(({ name, description }, index) => (
        <li key={name} data-reveal="" className="border-t border-border pt-6" style={{ "--i": index % 3 } as CSSProperties}>
          <Heading level={3}>{name}</Heading>
          <p className="type-body mt-2.5 text-text-secondary">{description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AgenticWorkflowsPage() {
  return (
    <PageShell>
      <PageHero
        title="End-to-End Execution via Agentic Workflows"
        lead={copy("workflows.intro.lead")}
        titleClassName="lg:max-w-[18ch]"
      >
        <div className="mt-10 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          <CodeWindow label="workflow.json">{workflowFile}</CodeWindow>
          <CodeWindow label="runs:start">
            {runOutput}
          </CodeWindow>
        </div>
      </PageHero>

      <Section>
        <Heading level={2} className="max-w-[14ch]">
          Built for Autonomous Operations
        </Heading>
        <p className="type-lead prose-cap mt-4">
          A robust set of capabilities defining the execution environment.
        </p>
        <FeatureList items={capabilities} className="lg:grid-cols-2" />
      </Section>

      <Section wrapClassName="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading level={2}>
            Declarative Workflow Specs
          </Heading>
          <p className="type-lead prose-cap mt-5">
            A run spec captures execution intent from inputs through outputs, allowing agents and
            engineers to operate from the same predictable contract.
          </p>
        </div>
        <ul data-reveal="" className="border-t border-border">
          {specFields.map((field) => (
            <li key={field} className="type-code flex min-h-14 items-center border-b border-border lg:text-[0.9375rem]">
              {field}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Heading level={2}>
          Core Run Commands
        </Heading>
        <p className="type-lead prose-cap mt-4">
          Validate specs before execution, start runs with file or inline payloads, and inspect
          status/logs for operational visibility directly from your terminal.
        </p>
        <ul className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
          {commands.map((item, index) => (
            <li key={item.command} data-reveal="" className="flex min-w-0" style={{ "--i": index % 2 } as CSSProperties}>
              <div className="flex w-full min-w-0 flex-col justify-between gap-4 border-t border-border pt-6">
                <p className="type-body text-text-secondary">{item.description}</p>
                <CodeBlock label={item.description}>{item.command}</CodeBlock>
              </div>
            </li>
          ))}
        </ul>
        <TrackedLink
          href={`${DOCS_URL}docs/getting-started/cli-and-agent-skill`}
          section="workflows"
          event="marketing_docs_clicked"
          className="text-link mt-6"
        >
          View full CLI docs
        </TrackedLink>
      </Section>

      <Section>
        <Heading level={2}>
          Supported Flow Patterns
        </Heading>
        <FeatureList items={commonFlows} className="lg:grid-cols-3" />
      </Section>

      <CloseBand title="Build repeatable SEO execution, not ad hoc tasks">
        <p className="type-lead mt-5 max-w-[56ch]">
          Start with validated run specs, keep output deterministic, and let your team focus on
          strategy instead of manual workflow coordination.
        </p>
        <div className="mt-7 flex w-full flex-col items-center gap-x-6 gap-y-2 sm:w-auto sm:flex-row">
          <Button className="w-full sm:w-auto" asChild>
            <SignupLink plan="starter" section="workflows">
              {copy("nav.bar.trial")}
            </SignupLink>
          </Button>
          <TrackedLink
            href={DOCS_URL}
            section="workflows"
            event="marketing_docs_clicked"
            className="text-link"
          >
            {copy("footer.links.docs")}
          </TrackedLink>
        </div>
        <p className="type-small mt-4 text-balance text-text-secondary">{copy("shared.action.trialNote")}</p>
      </CloseBand>
    </PageShell>
  );
}
