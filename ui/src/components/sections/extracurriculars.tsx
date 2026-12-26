import { Trophy } from "lucide-react";
import { extracurriculars } from "@/data/extracurriculars";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

export function Extracurriculars() {
  return (
    <section
      id="extracurriculars"
      className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28"
    >
      <SectionHeading eyebrow="Beyond coursework" title="Extracurriculars" />
      <div className="flex flex-col gap-6">
        {extracurriculars.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <div className="flex items-start gap-3">
                  <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold tracking-tight">{item.title}</h3>
                    {item.team ? (
                      <p className="mt-0.5 text-sm text-muted-foreground">{item.team}</p>
                    ) : null}
                  </div>
                </div>
                <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
                  {item.period}
                </span>
              </div>
              {item.description ? (
                <p className="mt-4 text-sm text-foreground/85">{item.description}</p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.highlights.map((highlight) => (
                  <Badge key={highlight} variant="outline" className="font-normal">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
