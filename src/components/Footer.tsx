import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-subtle/60">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex h-7 w-7 items-center justify-center border border-ink bg-surface text-ink tabular-nums-mono text-[11px] font-medium">
                {PROFILE.initials}
              </span>
              <span className="font-editorial text-[18px] font-medium text-ink">
                {PROFILE.name}
              </span>
            </div>
            <p className="tabular-nums-mono text-[11px] text-ink-muted leading-relaxed">
              {PROFILE.crea} · {PROFILE.location}
              <br />
              Portfólio editorial · Última revisão {PROFILE.lastUpdated}
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="tabular-nums-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-2">
              Aviso de portfólio pessoal e não-oficialidade institucional
            </p>
            <p className="text-[12.5px] leading-relaxed text-ink-secondary">
              Este site reúne síntese autoral da trajetória profissional,
              acadêmica e comunitária de Anderson Marcolino. As opiniões, notas
              metodológicas e análises aqui apresentadas são pessoais e não
              representam comunicação oficial, posição ou endosso de empresas,
              universidades, conselhos ou comunidades mencionadas. Nenhum dado
              pessoal sensível ou documento sigiloso de terceiros é publicado
              neste portfólio.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-hairline/90 flex flex-wrap items-center justify-between gap-4 text-[11.5px] text-ink-muted tabular-nums-mono">
          <span>© 2026 {PROFILE.name}</span>
          <a
            href="#topo"
            className="text-ink-secondary hover:text-ink underline underline-offset-4"
          >
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
