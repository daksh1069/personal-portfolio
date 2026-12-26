/**
 * Charts for projects marked `hidden` in src/data/projects.ts.
 *
 * Deliberately not imported anywhere, so their code and data stay out of the
 * deployed bundle. To unhide a project: remove its `hidden` flag, then move its
 * case below into `ProjectCharts` (app/projects/[slug]/page.tsx) and its card
 * chart into `CardChart` (project-card.tsx). For the LOB engine, also copy
 * be/data/replay/lob-replay.html to ui/public/replay/.
 */
import { ChartBlock } from "@/components/charts/chart-block";
import { IrdCurveChart, IrdSpreadChart, IrdVolFitChart } from "@/components/charts/ird-charts";
import { LobMidChart, LobLatencyChart, LobMsgRateChart } from "@/components/charts/lob-charts";

export function HiddenCardChart({ chart }: { chart: "ird" | "lob" }) {
  return chart === "ird" ? <IrdCurveChart /> : <LobMidChart compact />;
}

export function HiddenProjectCharts({ slug }: { slug: string }) {
  switch (slug) {
    case "ird-pricing-engine":
      return (
        <div className="flex flex-col gap-10">
          <ChartBlock title="Bootstrapped zero curve, forwards, and NSS fit">
            <IrdCurveChart />
          </ChartBlock>
          <div className="border-t border-border pt-8">
            <ChartBlock title="Hull-White calibration: market vs. model ATM swaption vols">
              <IrdVolFitChart />
            </ChartBlock>
          </div>
          <div className="border-t border-border pt-8">
            <ChartBlock title="2s10s slope across the dataset (the 2022–2024 inversion)">
              <IrdSpreadChart />
            </ChartBlock>
          </div>
        </div>
      );
    case "lob-engine":
      return (
        <div className="flex flex-col gap-10">
          <ChartBlock title="Live session replay — the engine's own dashboard, playing the real trading day">
            <iframe
              src="/replay/lob-replay.html"
              title="AAPL limit order book session replay"
              className="h-[720px] w-full rounded-xl border border-border bg-black"
              loading="lazy"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                Press play. Every top-of-book change and fill from AAPL on 2024-01-05, delta-encoded
                and replayed at 0.5–15 market-minutes per second.
              </p>
              <a
                href="/replay/lob-replay.html"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 text-xs font-medium text-primary hover:underline"
              >
                Open full screen ↗
              </a>
            </div>
          </ChartBlock>
          <div className="border-t border-border pt-8">
            <ChartBlock title="Book-update latency distribution (C++ benchmark)">
              <LobLatencyChart />
            </ChartBlock>
          </div>
          <div className="border-t border-border pt-8">
            <ChartBlock title="Message intensity through the session">
              <LobMsgRateChart />
            </ChartBlock>
          </div>
        </div>
      );
    default:
      return null;
  }
}
