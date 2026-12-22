import { METHOD_STEPS, PROFILE } from "@/data/portfolio";
import { ACCENT_STYLES } from "@/lib/accent";
import { SectionHeader } from "./SectionHeader";

export function MethodSection() {
  return (
    <section
      id="como-atuo"
      className="py-20 sm:py-24 lg:py-28 border-b border-hairline bg-subtle/40"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <SectionHeader
          number="05"
          eyebrow="Como atuo"
          title="Método em quatro etapas"
          description="Um ciclo objetivo para sair de sintomas difusos e chegar a soluções tecnicamente auditáveis, compreendidas por quem opera e sustentáveis após o encerramento do projeto."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-surface mb-14">
          {METHOD_STEPS.map((step) => {
            const accent = ACCENT_STYLES[step.accent];
            return (
              <article
                key={step.number}
                className="p-6 sm:p-7 border-r border-b border-hairline flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`font-editorial text-[36px] leading-none font-normal block mb-4 ${accent.text}`}
                  >
                    {step.number}
                  </span>
                  <h3 className="font-editorial text-[20px] leading-[1.28] font-medium text-ink mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.68] text-ink-secondary mb-6">
                    {step.summary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-hairline/80 mt-auto">
                  <span className="tabular-nums-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted block mb-1">
                    Entrega típica
                  </span>
                  <span className="text-[12.5px] font-medium text-ink">
                    {step.deliverable}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Highlighted editorial pull-quote */}
        <blockquote className="bg-surface border border-hairline border-l-4 border-l-ink px-7 sm:px-10 py-8 sm:py-10">
          <p className="font-editorial italic text-[22px] sm:text-[27px] leading-[1.4] text-ink max-w-[44ch]">
            “{PROFILE.editorialQuote}”
          </p>
          <footer className="mt-5 tabular-nums-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            — {PROFILE.quoteAttribution}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
