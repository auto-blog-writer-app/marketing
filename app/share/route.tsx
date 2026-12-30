import { ImageResponse } from "next/og";

import { copy } from "@/lib/copy";

export const dynamic = "force-static";

const line = "#2a2a2f";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#09090b", color: "#f4f4f5" }}>
        <div style={{ position: "absolute", top: 180, left: 60, width: 1080, height: 700, background: "radial-gradient(circle at center, rgba(5,150,105,0.34), rgba(5,150,105,0.1) 40%, rgba(9,9,11,0) 68%)" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 72px", width: 1200 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: "-0.02em", WebkitTextStroke: "1px #f4f4f5" }}>
            <div style={{ display: "flex", width: 40, height: 40, borderRadius: 11, marginRight: 16, background: "#059669" }} />
            autoblogwriter
          </div>
          <div style={{ display: "flex", marginTop: 46, maxWidth: 1040, fontSize: 80, lineHeight: 1.04, letterSpacing: "-0.045em", WebkitTextStroke: "2.5px #f4f4f5" }}>
            {copy("home.hero.h1")}
          </div>
        </div>
        <div style={{ position: "absolute", left: 72, top: 462, width: 1056, height: 220, display: "flex", borderRadius: 20, border: `1px solid ${line}`, background: "#0f0f12" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 210, padding: "26px 24px", borderRight: `1px solid ${line}`, fontSize: 19, color: "#a1a1aa" }}>
            <div style={{ display: "flex", color: "#f4f4f5" }}>{copy("visual.app.posts")}</div>
            <div style={{ display: "flex", marginTop: 18 }}>{copy("visual.app.topics")}</div>
            <div style={{ display: "flex", marginTop: 18 }}>{copy("visual.app.calendar")}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", width: 560, padding: "26px 36px" }}>
            <div style={{ display: "flex", fontSize: 17, color: "#a1a1aa" }}>{copy("shared.action.sample")}</div>
            <div style={{ display: "flex", marginTop: 12, fontSize: 31, lineHeight: 1.16, letterSpacing: "-0.03em", WebkitTextStroke: "0.8px #f4f4f5" }}>
              {copy("examples.plumbing.question")}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "26px 26px", borderLeft: `1px solid ${line}`, fontSize: 19 }}>
            {[copy("home.checks.item4"), copy("home.checks.item7"), copy("home.checks.item8")].map((check, index) => (
              <div key={check} style={{ display: "flex", alignItems: "center", marginTop: index ? 18 : 0 }}>
                <svg width="22" height="22" viewBox="0 0 16 16" style={{ marginRight: 12 }}>
                  <circle cx="8" cy="8" r="8" fill="#059669" />
                  <path d="M4.6 8.2l2.3 2.3 4.6-4.8" fill="none" stroke="#04130d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {check}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
