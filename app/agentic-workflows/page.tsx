import Link from "next/link";
import { Terminal, Zap, Globe, RefreshCw, FileCode2, CheckCircle2, ChevronRight, Activity, Database, Blocks } from "lucide-react";
import { motion } from "framer-motion";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { getSignupUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Agentic Workflows | AutoBlogWriter",
  description:
    "Design and run agentic SEO workflows with AutoBlogWriter. Validate specs, execute idea-to-publish runs, and track status with deterministic JSON output.",
  path: "/agentic-workflows",
  type: "article",
});

const capabilities = [
  {
    name: "Validate before execution",
    description: "Use workflow validation before starting runs so malformed specs fail fast before any publishing actions.",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    name: "Run the full pipeline",
    description: "Execute end-to-end flows across idea generation, draft creation, scheduling, and publishing.",
    icon: Activity,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    name: "Resume, retry, and inspect",
    description: "Resume runs when needed, check current state, and inspect event logs for predictable operational debugging.",
    icon: RefreshCw,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    name: "Agent-friendly output contract",
    description: "All commands return a JSON envelope with clear exit codes, making integrations with CI and coding agents reliable.",
    icon: FileCode2,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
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
    title: "Weekly scheduled publishing",
    description: "Define fixed publish windows with timezone and weekend controls, then let the run orchestrate the entire path from ideas to scheduled posts.",
    icon: Database,
  },
  {
    title: "Publish-now execution",
    description: "Use immediate mode for high-priority topics while still preserving metadata and structured publishing constraints.",
    icon: Zap,
  },
  {
    title: "Safe recovery",
    description: "Resume interrupted runs or rerun with bounded retries so transient failures do not require manual rework.",
    icon: Blocks,
  },
];

export default function AgenticWorkflowsPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <Navbar />
      <main className="pb-24 pt-20 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none -mr-2" />

        <section className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="text-center mx-auto max-w-3xl mb-20 fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Terminal className="size-4" />
              <span>CLI & SDK Capabilities</span>
            </div>
            <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
              End-to-End Execution via Agentic Workflows
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Automate your entire content pipeline. One CLI command or SDK call can generate ideas, draft posts, create social media assets, instantly publish to your site, and trigger static revalidation.
            </p>
          </div>

          {/* Hero Terminal Simulation */}
          <div className="mx-auto max-w-4xl mb-32 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-2xl bg-[#0d1117] ring-1 ring-border shadow-2xl overflow-hidden flex flex-col">
              <div className="h-10 border-b border-border bg-[#161b22] flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="size-3 rounded-full bg-red-500/80" />
                  <div className="size-3 rounded-full bg-yellow-500/80" />
                  <div className="size-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-text-tertiary font-mono">workflow.json</div>
                <div className="w-16" /> {/* Spacer */}
              </div>
              <div className="p-6 md:p-8 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="text-purple-400">{`{`}</div>
                <div className="pl-4 space-y-1">
                  <div><span className="text-emerald-300">"version"</span>: <span className="text-blue-300">"1"</span>,</div>
                  <div><span className="text-emerald-300">"workspace"</span>: <span className="text-blue-300">"my-workspace"</span>,</div>
                  <div><span className="text-emerald-300">"inputs"</span>: {`{`}</div>
                  <div className="pl-4"><span className="text-emerald-300">"keywords"</span>: [<span className="text-blue-300">"saas onboarding"</span>, <span className="text-blue-300">"activation"</span>],</div>
                  <div className="pl-4"><span className="text-emerald-300">"contentStyle"</span>: <span className="text-blue-300">"Educational"</span>,</div>
                  <div className="pl-4"><span className="text-emerald-300">"count"</span>: <span className="text-orange-300">2</span></div>
                  <div>{`},`}</div>
                  <div><span className="text-emerald-300">"schedule"</span>: {`{`}</div>
                  <div className="pl-4"><span className="text-emerald-300">"strategy"</span>: <span className="text-blue-300">"fixed_time"</span>,</div>
                  <div className="pl-4"><span className="text-emerald-300">"timezone"</span>: <span className="text-blue-300">"America/New_York"</span>,</div>
                  <div className="pl-4"><span className="text-emerald-300">"fixedTimeOfDay"</span>: <span className="text-blue-300">"09:00"</span>,</div>
                  <div className="pl-4"><span className="text-emerald-300">"skipWeekends"</span>: <span className="text-purple-400">true</span></div>
                  <div>{`},`}</div>
                  <div><span className="text-emerald-300">"publish"</span>: {`{`} <span className="text-emerald-300">"mode"</span>: <span className="text-blue-300">"scheduled"</span> {`},`}</div>
                  <div><span className="text-emerald-300">"flow"</span>: [<span className="text-blue-300">"idea"</span>, <span className="text-blue-300">"draft"</span>, <span className="text-blue-300">"schedule"</span>, <span className="text-blue-300">"publish"</span>]</div>
                </div>
                <div className="text-purple-400">{`}`}</div>

                <div className="mt-8 pt-6 border-t border-white/10 text-gray-400 italic mb-2">// Execute pipeline</div>
                <div className="text-gray-300 flex items-center gap-2 mb-4">
                  <span className="text-primary font-bold">❯</span> autoblogwriter runs:start --file workflow.json
                </div>

                <div className="mt-2 p-4 bg-black/50 rounded-lg border border-white/5 space-y-2 text-xs">
                  <div className="flex gap-2 items-center text-gray-400">
                    <Zap className="size-3 text-emerald-400" /> <span className="text-emerald-400">[info]</span> Validating spec... <span className="text-emerald-500">ok</span>
                  </div>
                  <div className="flex gap-2 items-center text-gray-400">
                    <Activity className="size-3 text-blue-400" /> <span className="text-blue-400">[info]</span> Running full pipeline... <span className="text-blue-500">done</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 text-gray-300 whitespace-pre">
                    {`>>> {
  "ok": true,
  "command": "runs:start",
  "data": { "runId": "run_9872", "status": "completed", "postsCreated": 2 },
  "meta": { "workspace": "my-workspace" },
  "error": null
}`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-32 border-t border-border pt-32">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Built for Autonomous Operations</h2>
            <p className="mt-4 text-text-secondary max-w-2xl mx-auto">A robust set of capabilities defining the execution environment.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {capabilities.map((capability) => (
              <div key={capability.name} className="relative group rounded-2xl border border-border bg-surface-1 p-8 hover:bg-surface-2 transition-colors overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <capability.icon className="size-32 rotate-12" />
                </div>
                <div className={`inline-flex items-center justify-center p-3 rounded-xl ${capability.bg} ${capability.color} mb-5`}>
                  <capability.icon className="size-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{capability.name}</h3>
                <p className="text-text-secondary leading-relaxed">{capability.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Spec Shape Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-32">
          <div className="rounded-3xl border border-border bg-surface-1/50 p-8 lg:p-12 relative overflow-hidden backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <div className="relative z-10 lg:flex gap-12 items-center">
              <div className="lg:w-1/2 mb-10 lg:mb-0">
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
                  Declarative Workflow Specs
                </h2>
                <p className="text-lg text-text-secondary leading-relaxed mb-8">
                  A run spec captures execution intent from inputs through outputs, allowing agents and engineers to
                  operate from the same predictable contract.
                </p>
                <div className="space-y-4">
                  {specFields.slice(0, 4).map((field) => (
                    <div key={field} className="flex items-center gap-3">
                      <div className="flex-shrink-0 size-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <CheckCircle2 className="size-4 text-primary" />
                      </div>
                      <span className="text-foreground font-medium">{field}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="rounded-xl border border-border bg-[#0d1117] p-6 font-mono text-xs sm:text-sm text-gray-300 shadow-xl">
                  <div className="text-purple-400 mb-2">{`{`}</div>
                  <div className="pl-4 space-y-1">
                    <div><span className="text-emerald-300">"version"</span>: <span className="text-blue-300">"1.0"</span>,</div>
                    <div><span className="text-emerald-300">"workspace"</span>: <span className="text-blue-300">"ws_abc123"</span>,</div>
                    <div><span className="text-emerald-300">"inputs"</span>: {`{`}</div>
                    <div className="pl-4"><span className="text-emerald-300">"keywords"</span>: [<span className="text-blue-300">"agentic"</span>, <span className="text-blue-300">"seo"</span>],</div>
                    <div className="pl-4"><span className="text-emerald-300">"style"</span>: <span className="text-blue-300">"technical"</span></div>
                    <div>{`},`}</div>
                    <div><span className="text-emerald-300">"pipeline"</span>: [<span className="text-blue-300">"idea"</span>, <span className="text-blue-300">"draft"</span>, <span className="text-blue-300">"publish"</span>]</div>
                  </div>
                  <div className="text-purple-400 mt-2">{`}`}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLI Commands Section */}
        <section className="bg-surface-1 py-24 mb-32 border-y border-border">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Core Run Commands</h2>
                <p className="mt-4 text-lg text-text-secondary leading-relaxed">
                  Validate specs before execution, start runs with file or inline payloads, and inspect status/logs for
                  operational visibility directly from your terminal.
                </p>
                <div className="mt-8 flex gap-4">
                  <Button variant="outline" asChild className="rounded-full">
                    <Link href="https://docs.autoblogwriter.app/docs/getting-started/cli-and-agent-skill" target="_blank">
                      View full CLI docs <ChevronRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { cmd: "autoblogwriter runs:validate --file workflow.json", desc: "Validate spec syntax and workspace access" },
                  { cmd: "autoblogwriter runs:start --file workflow.json", desc: "Execute the workflow end-to-end" },
                  { cmd: "autoblogwriter runs:status <runId>", desc: "Check progress of a specific run" },
                  { cmd: "autoblogwriter runs:logs <runId>", desc: "Stream real-time execution logs" },
                ].map((item, i) => (
                  <div key={i} className="group relative rounded-xl border border-border bg-background p-4 pl-6 hover:border-primary/50 transition-colors">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/50 to-transparent rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="font-mono text-sm text-foreground mb-1 flex items-center gap-2">
                      <span className="text-primary select-none">$</span> {item.cmd}
                    </div>
                    <div className="text-xs text-text-tertiary">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Independent Use Cases */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-32">
          <div className="mb-12 text-center text-balance max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Decoupled & Framework Agnostic</h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              You aren't locked into our end-to-end platform. Run the CLI independently to generate raw assets, then route that JSON data wherever your stack requires.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Repurposing Card */}
            <div className="rounded-2xl border border-border bg-surface-1 p-8 lg:p-10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent pointer-events-none transition duration-500 group-hover:from-violet-500/10" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-violet-500/10 text-violet-500 mb-6">
                  <Database className="size-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Content Repurposing</h3>
                <p className="text-text-secondary leading-relaxed mb-8">
                  Generate a post and ingest the JSON envelope. Use the rich output array (blog markdown, SEO meta, hero image URL) to simultaneously populate your database and trigger automated drops across Twitter and LinkedIn.
                </p>

                <div className="rounded-xl border border-border bg-[#0d1117] p-4 font-mono text-xs text-gray-400 overflow-x-auto">
                  <div className="text-emerald-400 mb-2">{`// Your custom pipeline script`}</div>
                  <div><span className="text-purple-400">const</span> <span className="text-gray-300">result</span> = <span className="text-purple-400">await</span> <span className="text-blue-300">exec</span>(<span className="text-emerald-300">'autoblogwriter posts:create ...'</span>);</div>
                  <br />
                  <div><span className="text-purple-400">await</span> <span className="text-blue-400">Promise</span>.<span className="text-blue-300">all</span>([</div>
                  <div className="pl-4"><span className="text-gray-300">db</span>.<span className="text-blue-300">insert</span>(<span className="text-gray-300">result</span>.<span className="text-gray-300">data</span>.<span className="text-gray-300">markdownUrl</span>),</div>
                  <div className="pl-4"><span className="text-gray-300">twitter</span>.<span className="text-blue-300">post</span>(<span className="text-gray-300">result</span>.<span className="text-gray-300">data</span>.<span className="text-gray-300">socialCopy</span>),</div>
                  <div className="pl-4"><span className="text-gray-300">slack</span>.<span className="text-blue-300">notify</span>(<span className="text-emerald-300">"New content ready!"</span>)</div>
                  <div>]);</div>
                </div>
              </div>
            </div>

            {/* External App Card */}
            <div className="rounded-2xl border border-border bg-surface-1 p-8 lg:p-10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-bl from-amber-500/5 to-transparent pointer-events-none transition duration-500 group-hover:from-amber-500/10" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-amber-500/10 text-amber-500 mb-6">
                  <Globe className="size-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">External Publication</h3>
                <p className="text-text-secondary leading-relaxed mb-8">
                  Use our AI orchestration to generate deeply researched content, but bypass our hosting entirely. Route the returned Markdown directly into your own Next.js, Ghost, or WordPress applications.
                </p>

                <div className="flex flex-col gap-3">
                  {[
                    { cmd: "Ghost CMS API", icon: Globe, color: "text-amber-500" },
                    { cmd: "Next.js MDX Pipeline", icon: FileCode2, color: "text-blue-500" },
                    { cmd: "WordPress REST API", icon: Database, color: "text-emerald-500" }
                  ].map((integration, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-background">
                      <div className={`p-2 rounded-lg bg-surface-2 ${integration.color}`}>
                        <integration.icon className="size-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">Push to {integration.cmd}</span>
                      <ChevronRight className="size-4 text-text-tertiary ml-auto" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Common Flows Section */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Supported Flow Patterns</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {commonFlows.map((flow) => (
              <div key={flow.title} className="rounded-2xl border border-border bg-surface-1 p-8 text-center flex flex-col items-center">
                <div className="p-4 rounded-full bg-surface-2 border border-border mb-6">
                  <flow.icon className="size-8 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{flow.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{flow.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
                Build repeatable SEO execution, not ad hoc tasks
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10">
                Start with validated run specs, keep output deterministic, and let your team focus on strategy instead
                of manual workflow coordination.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full font-medium px-8" asChild>
                  <Link href={getSignupUrl()}>Start Free Trial</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                  <Link href="https://docs.autoblogwriter.app/" target="_blank">View Documentation</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
