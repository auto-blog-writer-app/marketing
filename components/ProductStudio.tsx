import type { CSSProperties, ReactNode } from "react";
import {
  Bold,
  CalendarDays,
  FileText,
  Globe,
  Heading2,
  Image as ImageIcon,
  Italic,
  Lightbulb,
  Link2,
  List,
  Plus,
  Redo2,
  Store,
  Undo2,
  type LucideIcon,
} from "lucide-react";

import { StudioStage, TypedTitle } from "@/components/HeroStudio";
import { MotionToggle } from "@/components/MotionToggle";
import { PlatformMark, ProductMark } from "@/components/PlatformMark";
import { copy } from "@/lib/copy";
import { platforms } from "@/lib/platforms";
import { cn } from "@/lib/utils";

const at = (seconds: number) => ({ "--t": seconds }) as CSSProperties;

export function Tick({ className, ...props }: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-4 shrink-0", className)} {...props}>
      <circle cx="8" cy="8" r="8" fill="var(--primary)" />
      <path d="M4.6 8.2l2.3 2.3 4.6-4.8" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const menu: Array<{ label: string; Icon: LucideIcon }> = [
  { label: copy("visual.app.posts"), Icon: FileText },
  { label: copy("visual.app.topics"), Icon: Lightbulb },
  { label: copy("visual.app.calendar"), Icon: CalendarDays },
  { label: copy("visual.app.website"), Icon: Globe },
  { label: copy("visual.app.details"), Icon: Store },
];

const checks = [
  copy("home.checks.item4"),
  copy("home.checks.item7"),
  copy("home.checks.item8"),
  copy("home.checks.item2"),
];

/** Ten of the checks behind the post score, by the names the app shows. */
export const allChecks = [
  copy("home.checks.item1"),
  copy("home.checks.item2"),
  copy("home.checks.item3"),
  copy("home.checks.item4"),
  copy("home.checks.item5"),
  copy("home.checks.item6"),
  copy("home.checks.item7"),
  copy("home.checks.item8"),
  copy("home.checks.item9"),
  copy("home.checks.item10"),
];

function Toolbar({ className }: { className?: string }) {
  const groups = [[Undo2, Redo2], [Heading2, Bold, Italic], [List, Link2, ImageIcon]];
  return (
    <div aria-hidden="true" className={cn("flex h-11 items-center gap-3 border-b border-border px-4 text-text-tertiary", className)}>
      {groups.map((group, index) => (
        <span key={index} className={cn("flex items-center gap-1", index && "border-l border-border pl-3")}>
          {group.map((Icon, position) => (
            <span key={position} className={cn("grid size-7 place-items-center rounded-md", Icon === Heading2 && "bg-surface-3 text-foreground")}>
              <Icon className="size-4" strokeWidth={1.75} />
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

function RailTitle({ children }: { children: ReactNode }) {
  return <p className="text-[0.8125rem] font-medium text-text-tertiary">{children}</p>;
}

function Field({ children, value }: { children: ReactNode; value: string }) {
  return (
    <span className="flex min-h-11 items-center gap-2.5 rounded-[0.5625rem] border border-[var(--window-line)] bg-surface-2 px-3 text-[0.8125rem]">
      {children}
      <span className="ml-auto text-text-tertiary">{value}</span>
    </span>
  );
}

function SentRow() {
  return (
    <span className="flex min-h-11 items-center gap-2.5 rounded-[0.5625rem] border border-primary/45 bg-primary/12 px-3 text-[0.8125rem] font-medium">
      <Tick />
      {copy("visual.mock.sent")}
    </span>
  );
}

/**
 * The opening visual: the plumber example being written, checked, scheduled and
 * sent, in the app's own layout. The post is real text in the page.
 */
export function ProductStudio() {
  return (
    <StudioStage className="stage">
      <div className="window fade-foot mx-auto grid max-w-[70rem] rounded-b-none border-b-0 pb-20 lg:min-h-[38rem] lg:grid-cols-[13rem_1fr_17.5rem] lg:rounded-t-2xl lg:pb-0">
        <span aria-hidden="true" className="edge-light" />

        <div aria-hidden="true" className="hidden border-r border-border bg-[#0c0c0e] px-3 py-4 lg:block">
          <span className="flex items-center gap-2.5 px-2.5 pt-1 pb-5 text-sm font-semibold">
            <ProductMark className="size-4 rounded" />
            autoblogwriter
          </span>
          {menu.map(({ label, Icon }, index) => (
            <span
              key={label}
              className={cn(
                "mb-0.5 flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[0.8125rem] text-text-secondary",
                index === 0 && "bg-surface-3 text-foreground",
              )}
            >
              <Icon className="size-4" strokeWidth={1.75} />
              {label}
            </span>
          ))}
        </div>

        <article className="min-w-0">
          <div className="window-bar pr-1 text-text-tertiary">
            <span className="hidden sm:inline">
              {copy("visual.app.posts")} <span aria-hidden="true">/</span>
            </span>
            <span className="text-foreground">{copy("examples.plumbing.label")}</span>
            <span className="window-tag">{copy("shared.action.sample")}</span>
            <MotionToggle text={{ pause: copy("visual.motion.pause"), play: copy("visual.motion.play") }} />
          </div>
          <Toolbar className="hidden lg:flex" />
          <div data-page="" className="relative px-5 pt-5 pb-7 lg:px-12 lg:pt-9">
            <span aria-hidden="true" className="caret" />
            <TypedTitle
              text={copy("examples.plumbing.question")}
              step={0.055}
              className="font-display text-2xl leading-[1.14] font-semibold tracking-[-0.028em] lg:text-[2.125rem]"
            />
            <div className="text-pretty text-[0.9375rem] leading-[1.65] text-[#c4c4cc]">
              <p data-rise="" style={at(3.3)} className="mt-4">
                {copy("examples.plumbing.excerpt")}
                <span data-caret="3.5" />
              </p>
              <h3 data-rise="" style={at(4.6)} className="mt-6 text-base font-semibold text-foreground">
                {copy("visual.mock.heading")}
                <span data-caret="4.8" />
              </h3>
              <p data-rise="" style={at(5.2)} className="mt-1.5 text-balance">
                {copy("visual.mock.paragraph")}
                <span data-caret="5.4" />
              </p>
              <p className="mt-7 border-t border-border pt-4 text-[0.8125rem] leading-5 text-text-tertiary">
                {copy("home.sample.note")}
              </p>
            </div>
          </div>
        </article>

        <div className="border-t border-border px-5 py-6 lg:border-t-0 lg:border-l lg:bg-[#0c0c0e] lg:py-5">
          <RailTitle>{copy("visual.app.checks")}</RailTitle>
          <ul className="mt-3 text-[0.8438rem]">
            {checks.map((check, index) => (
              <li key={check} data-check="" style={at(6.4 + index * 0.55)} className="flex h-8 items-center gap-2.5">
                <span className="grid size-4 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1.5px_#67676f]">
                  <Tick data-tick="" style={at(6.4 + index * 0.55)} />
                </span>
                {check}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-border pt-5">
            <RailTitle>{copy("visual.app.publishing")}</RailTitle>
            <div className="mt-3 grid gap-2">
              <Field value={copy("visual.app.connected")}>
                <PlatformMark platform="wordpress" className="size-5 rounded" />
                {platforms.wordpress}
              </Field>
              <div data-rise="" style={at(9.2)}>
                <Field value={copy("visual.mock.scheduled")}>
                  <CalendarDays aria-hidden="true" className="size-4 text-text-tertiary" strokeWidth={1.75} />
                  {copy("visual.mock.time")}
                </Field>
              </div>
              <div data-rise="" style={at(10.8)}>
                <SentRow />
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudioStage>
  );
}

function Screen({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("window", className)}>
      <div className="window-bar text-text-secondary">
        <ProductMark className="size-3.5 rounded-[0.25rem]" />
        {title}
      </div>
      {children}
    </div>
  );
}

const topics = [
  copy("examples.plumbing.question"),
  copy("visual.topics.one"),
  copy("visual.topics.two"),
  copy("visual.topics.three"),
];

/** Topic ideas for the example plumber. The first one becomes the post. */
export function TopicsScreen({ className }: { className?: string }) {
  return (
    <Screen title={copy("visual.app.topics")} className={className}>
      <ul className="text-[0.8438rem] leading-5">
        {topics.map((topic, index) => (
          <li key={topic} className={cn("flex min-h-15 items-center gap-3 border-b border-border px-4 py-2.5 text-text-secondary", index === 0 && "bg-surface-3 text-foreground")}>
            {index === 0 ? <Tick /> : <Plus className="size-4 shrink-0 text-text-tertiary" strokeWidth={1.75} />}
            {topic}
          </li>
        ))}
      </ul>
    </Screen>
  );
}

type ExampleKey = "plumbing" | "planning" | "dental" | "legal";

/** A draft in the editor. Without a title when a caption already carries it. */
export function DraftScreen({ id = "plumbing", titled = true, className }: { id?: ExampleKey; titled?: boolean; className?: string }) {
  return (
    <Screen title={copy("visual.app.posts")} className={className}>
      <Toolbar className={titled ? undefined : "max-md:hidden"} />
      <div className={titled ? "p-5" : "p-4 md:p-5"}>
        {titled ? (
          <p className="mb-3 font-display text-xl leading-[1.16] font-semibold tracking-[-0.025em]">{copy(`examples.${id}.question`)}</p>
        ) : null}
        <p className={cn("text-[0.8438rem] leading-[1.65] text-[#c4c4cc]", !titled && "max-md:line-clamp-3")}>{copy(`examples.${id}.excerpt`)}</p>
      </div>
    </Screen>
  );
}

/** Ten of the post checks beside a draft. No score is shown. */
export function ChecksScreen({ id, className }: { id: ExampleKey; className?: string }) {
  return (
    <Screen title={copy("visual.app.checks")} className={className}>
      <p className="border-b border-border px-5 py-4 font-display text-lg leading-snug font-semibold tracking-[-0.02em]">
        {copy(`examples.${id}.question`)}
      </p>
      <ul className="grid gap-x-6 px-5 py-3 text-[0.8438rem] sm:grid-cols-2">
        {allChecks.map((check) => (
          <li key={check} className="flex h-10 items-center gap-2.5">
            <Tick />
            {check}
          </li>
        ))}
      </ul>
    </Screen>
  );
}

/** An example month without dates. Marked days hold a scheduled post. */
export function CalendarScreen({ legend = true, className }: { legend?: boolean; className?: string }) {
  const posts = [1, 8, 15, 22];
  return (
    <Screen title={copy("visual.app.calendar")} className={className}>
      <div className="grid grid-cols-7 text-[0.6875rem]">
        {copy("visual.mock.days").split(" ").map((day) => (
          <span key={day} className="border-b border-border px-2 py-2 text-text-tertiary">{day}</span>
        ))}
        {Array.from({ length: 28 }, (_, cell) => (
          <span key={cell} className={cn("h-13 border-border p-1", (legend || cell < 21) && "border-b", (cell + 1) % 7 && "border-r")}>
            {posts.includes(cell) ? (
              <span className="block h-full rounded-[0.3125rem] border-l-2 border-primary bg-surface-3 p-1.5">
                <span className="block h-1 w-full rounded-full bg-[#67676f]" />
                <span className="mt-1.5 block h-1 w-3/5 rounded-full bg-[#46464d]" />
              </span>
            ) : null}
          </span>
        ))}
      </div>
      {legend ? (
        <div className="flex h-11 items-center gap-2.5 px-4 text-[0.8125rem] text-text-secondary">
          <span className="h-4 w-0.5 rounded-full bg-primary" />
          {copy("visual.mock.scheduled")}
        </div>
      ) : null}
    </Screen>
  );
}

/** Where a site is connected: one connected platform and one still to connect. */
export function WebsiteScreen({ className }: { className?: string }) {
  return (
    <Screen title={copy("visual.app.website")} className={className}>
      <ul>
        {(["wordpress", "shopify"] as const).map((id) => (
          <li key={id} className="flex items-center gap-4 border-b border-border p-5 last:border-b-0 lg:px-6 lg:py-7">
            <PlatformMark platform={id} className="size-11 rounded-[0.625rem]" />
            <span className="font-display text-xl font-semibold tracking-[-0.02em]">{platforms[id]}</span>
            {id === "wordpress" ? (
              <span className="ml-auto flex items-center gap-2 text-[0.8125rem] text-text-secondary">
                <Tick />
                {copy("visual.app.connected")}
              </span>
            ) : (
              <span className="ml-auto rounded-lg border border-input px-3 py-1.5 text-[0.8125rem] font-medium">
                {copy("visual.app.connect")}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Screen>
  );
}
