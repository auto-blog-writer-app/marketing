import { Minus } from "lucide-react";

import { Tick } from "@/components/ProductStudio";
import { copy } from "@/lib/copy";
import { planList } from "@/lib/marketing-plans";
import { planFeatures, planFit } from "@/lib/pricing-content";
import { cn } from "@/lib/utils";

const yes = copy("pricing.details.yes");
const no = copy("pricing.details.no");

function Value({ children }: { children: string }) {
  if (children === yes || children === no) {
    return (
      <span className={cn("inline-flex items-center gap-2", children === no && "text-text-secondary")}>
        {children === yes ? (
          <Tick />
        ) : (
          <Minus aria-hidden="true" className="size-4 shrink-0 text-text-tertiary" />
        )}
        {children}
      </span>
    );
  }
  return <span className="font-medium">{children}</span>;
}

export function PlanComparison() {
  return (
    <>
      <div data-reveal="" className="panel mt-12 hidden overflow-hidden lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{copy("pricing.details.h2")}</caption>
          <thead>
            <tr>
              <td className="p-6" />
              {planList.map((plan) => (
                <th key={plan.id} scope="col" className={cn("type-h3 px-6 py-5", plan.id === "starter" && "bg-surface-2")}>
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {planFeatures.map((feature) => (
              <tr key={feature.label} className="border-t border-border">
                <th scope="row" className="px-8 py-4.5 font-medium">
                  {feature.label}
                </th>
                {planList.map((plan) => (
                  <td key={plan.id} className={cn("px-6 py-4.5 tabular-nums", plan.id === "starter" && "bg-surface-2")}>
                    <Value>{feature.value(plan)}</Value>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-5 lg:hidden">
        {planList.map((plan) => (
          <div key={plan.id} data-reveal="" className="panel p-5">
            <h3 className="type-h3">{plan.name}</h3>
            <p className="mt-1 text-text-secondary">{planFit[plan.id]}</p>
            <dl className="mt-3">
              {planFeatures.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center justify-between gap-4 border-t border-border py-3"
                >
                  <dt className="font-medium">{feature.label}</dt>
                  <dd className="shrink-0 text-right tabular-nums">
                    <Value>{feature.value(plan)}</Value>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}
