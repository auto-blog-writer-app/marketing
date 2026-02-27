"use client";

import { motion } from "framer-motion";
import { Database, Zap, RefreshCw, CheckCircle2, Globe, BarChart, FileCode2, Webhook, Box } from "lucide-react";

type Step = {
    id: string;
    title: string;
    description: string;
    icon: any;
    color: string;
    bgColor: string;
};

const publishSteps: Step[] = [
    { id: "post", title: "POST /v1/publish", description: "SDK receives payload from your app", icon: FileCode2, color: "text-blue-600", bgColor: "bg-blue-100 ring-blue-50" },
    { id: "persist", title: "Persist Data", description: "Saves generated post and structured metadata", icon: Database, color: "text-purple-600", bgColor: "bg-purple-100 ring-purple-50" },
    { id: "emit", title: "Emit Event", description: "Broadcasts a publish.completed event", icon: Zap, color: "text-amber-600", bgColor: "bg-amber-100 ring-amber-50" },
    { id: "revalidate", title: "Revalidate Routes", description: "Triggers on-demand hooks for /blog & [slug]", icon: RefreshCw, color: "text-emerald-600", bgColor: "bg-emerald-100 ring-emerald-50" },
    { id: "done", title: "Return Payload", description: "Responds with success to the client", icon: CheckCircle2, color: "text-slate-600", bgColor: "bg-slate-100 ring-slate-50" },
];

const sitemapSteps: Step[] = [
    { id: "event", title: "publish.completed", description: "Event listener picks up the new publish", icon: Zap, color: "text-amber-600", bgColor: "bg-amber-100 ring-amber-50" },
    { id: "delta", title: "Update Sitemap", description: "Adds the new URL and metadata to /sitemap.xml", icon: Box, color: "text-blue-600", bgColor: "bg-blue-100 ring-blue-50" },
    { id: "robots", title: "Expose in robots.txt", description: "Keeps sitemap location discoverable for crawlers", icon: Globe, color: "text-emerald-600", bgColor: "bg-emerald-100 ring-emerald-50" },
    { id: "crawl", title: "Crawler Discovery", description: "Googlebot and Bingbot pick it up on their next crawl", icon: Webhook, color: "text-purple-600", bgColor: "bg-purple-100 ring-purple-50" },
    { id: "analytics", title: "Track Coverage", description: "Monitor crawl and indexing status in analytics", icon: BarChart, color: "text-slate-600", bgColor: "bg-slate-100 ring-slate-50" },
];

function FlowDiagram({ steps }: { steps: Step[] }) {
    return (
        <div className="mt-8 flow-root">
            <ul role="list" className="-mb-8">
                {steps.map((step, stepIdx) => (
                    <li key={step.id}>
                        <div className="relative pb-8">
                            {stepIdx !== steps.length - 1 ? (
                                <motion.span
                                    initial={{ height: 0 }}
                                    whileInView={{ height: "100%" }}
                                    transition={{ duration: 0.4, delay: stepIdx * 0.4 + 0.2 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="absolute left-5 top-5 -ml-px w-0.5 bg-gray-200"
                                    aria-hidden="true"
                                />
                            ) : null}
                            <div className="relative flex items-start space-x-4">
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: stepIdx * 0.4 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="relative"
                                >
                                    <span className={`flex size-10 items-center justify-center rounded-full ring-8 ring-gray-50 ${step.bgColor}`}>
                                        <step.icon className={`size-5 ${step.color}`} aria-hidden="true" />
                                    </span>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, x: 10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: stepIdx * 0.4 + 0.1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="min-w-0 flex-1 pt-1.5"
                                >
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                                        <p className="mt-1 text-sm text-gray-600">{step.description}</p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function PublishFlow() {
    return <FlowDiagram steps={publishSteps} />;
}

export function SitemapFlow() {
    return <FlowDiagram steps={sitemapSteps} />;
}
