"use client";

import type { Doc } from "@/lib/model";
import { PEOPLE, PERSON_KEYS } from "@/lib/model";
import type { Person } from "@/lib/model";
import { useMC } from "../App";
import { Avatar, Chip, IconCheck } from "../ui";

/** Programa de socios de YouTube (YPP): 1.000 suscriptores y, además, 4.000 horas o 10 M de vistas de Shorts. */
const META = { subs: 1000, horas: 4000, shorts: 10_000_000 } as const;

const nf = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });
const fmt = (n: number) => (Math.abs(n) >= 1_000_000 ? `${nf1.format(n / 1_000_000)} M` : nf.format(n));
const num = (x: unknown): number | null => (typeof x === "number" && Number.isFinite(x) ? x : typeof x === "string" && x.trim() !== "" && Number.isFinite(Number(x)) ? Number(x) : null);
/** 0,2 % en vez de 0 % cuando falta mucho: así se ve que algo se movió. */
const pct = (x: number) => `${x < 0.1 ? nf1.format(x * 100) : nf.format(Math.round(x * 100))} %`;
const pcName = (pc: unknown) => (PERSON_KEYS.includes(pc as Person) ? PEOPLE[pc as Person].name : String(pc));
const asPerson = (x: unknown): Person | null => (PERSON_KEYS.includes(x as Person) ? (x as Person) : null);

function ago(iso: unknown, now: number): string {
  const t = typeof iso === "string" ? Date.parse(iso) : NaN;
  if (!Number.isFinite(t)) return "nunca";
  const h = (now - t) / 3_600_000;
  if (h < 1) return "hace menos de 1 h";
  if (h < 48) return `hace ${Math.round(h)} h`;
  return `hace ${Math.round(h / 24)} días`;
}

/** Avance de 0 a 1: la mitad son los suscriptores y la otra mitad el mejor de los dos caminos (horas o Shorts). */
function progress(m: Doc): number {
  const s = Math.min(1, (num(m.suscriptores) ?? 0) / META.subs);
  const h = num(m.horas_largos_12m);
  const v = num(m.vistas_shorts_90d);
  const path = Math.max(h == null ? 0 : h / META.horas, v == null ? 0 : v / META.shorts);
  return (s + Math.min(1, path)) / 2;
}

/** Suscriptores ganados por día, con el primer punto que tenga al menos 3 días de distancia del último. */
function pace(m: Doc): { perDay: number; days: number } | null {
  const h = (Array.isArray(m.historial) ? m.historial : []).filter((p: Doc) => typeof p?.fecha === "string" && num(p.suscriptores) != null);
  if (h.length < 2) return null;
  const last = h[h.length - 1];
  const tLast = Date.parse(last.fecha);
  const from = [...h].reverse().find((p: Doc) => (tLast - Date.parse(p.fecha)) / 86_400_000 >= 7) ?? h[0];
  const days = (tLast - Date.parse(from.fecha)) / 86_400_000;
  if (days < 3) return null;
  return { perDay: ((num(last.suscriptores) ?? 0) - (num(from.suscriptores) ?? 0)) / days, days: Math.round(days) };
}

function Meter({ label, value, goal, unit = "", hint }: { label: string; value: number | null; goal: number; unit?: string; hint?: string }) {
  const done = value != null && value >= goal;
  const pct = value == null ? 0 : Math.min(100, (value / goal) * 100);
  return (
    <div className="grid gap-1">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular text-muted">
          {value == null ? "sin dato" : (
            <>
              <span className="font-semibold text-ink">{fmt(value)}</span> / {fmt(goal)}
              {unit}
            </>
          )}
        </span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={goal} aria-valuenow={value ?? 0} className="h-2 overflow-hidden rounded-full bg-primary/15">
        <div className={`h-full rounded-full ${done ? "bg-ok" : "bg-primary"}`} style={{ width: `${value ? Math.max(pct, 1.5) : 0}%` }} />
      </div>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

/** Texto con un enlace si trae una URL (los errores de Analytics traen la página para activarla). */
function WithLink({ text }: { text: string }) {
  const m = /(https:\/\/\S+)/.exec(text);
  if (!m) return <>{text}</>;
  const [before, after] = [text.slice(0, m.index), text.slice(m.index + m[1].length)];
  return (
    <>
      {before}
      <a href={m[1]} target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-2">
        abrir y activar
      </a>
      {after}
    </>
  );
}

const CHECKS: { key: string; label: string }[] = [
  { key: "ok_dos_pasos", label: "Verificación en 2 pasos en la cuenta de Google" },
  { key: "ok_adsense", label: "Cuenta de AdSense lista" },
  { key: "ok_aviso", label: "«Notificarme cuando sea apto» en Studio" },
];

function ChannelCard({ m, now, owner }: { m: Doc; now: number; owner?: Person | null }) {
  const { patch } = useMC();
  const subs = num(m.suscriptores);
  const horas = num(m.horas_largos_12m);
  const shorts = num(m.vistas_shorts_90d);
  const analyticsOk = m.analytics === "ok" || horas != null;
  const p = pace(m);
  const faltan = subs == null ? null : Math.max(0, META.subs - subs);
  const eta = p && p.perDay > 0 && faltan ? Math.ceil(faltan / p.perDay) : null;
  const camino = horas == null && shorts == null ? null : (horas ?? 0) / META.horas >= (shorts ?? 0) / META.shorts ? "horas" : "shorts";
  const who = asPerson(m.responsable) ?? owner ?? null;
  const publico = m.fuente === "publico";
  const handle = typeof m.handle === "string" && m.handle ? m.handle : null;
  const apto = subs != null && subs >= META.subs && ((horas ?? 0) >= META.horas || (shorts ?? 0) >= META.shorts);

  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted">{m.plataforma || "YouTube"}</p>
          <p className="text-base font-semibold leading-tight">{m.nombre || m.cuenta}</p>
          {handle && (
            <a href={`https://www.youtube.com/${handle}`} target="_blank" rel="noreferrer" className="mt-0.5 block truncate text-xs text-muted hover:text-ink">
              {handle}
            </a>
          )}
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold leading-none tabular">{pct(progress(m))}</p>
          <p className="mt-1 text-[11px] text-muted">del camino</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {apto ? <Chip tone="ok"><IconCheck className="size-3" /> Cumple: pedir el ingreso</Chip> : <Chip>Aún no cumple</Chip>}
        {publico ? <Chip tone="info">Solo datos públicos</Chip> : !analyticsOk && <Chip tone="warn">Horas y Shorts pendientes</Chip>}
        {m.suscriptores_ocultos && <Chip tone="warn">Suscriptores ocultos</Chip>}
        {m.espacio && <Chip>{m.espacio === "raiz" ? "Raíz" : `Espacio ${m.espacio}`}</Chip>}
      </div>

      <div className="grid gap-3">
        <Meter label="Suscriptores" value={subs} goal={META.subs} hint={faltan ? `Faltan ${fmt(faltan)}.` : undefined} />
        <Meter
          label="Horas de videos largos (12 meses)"
          value={horas}
          goal={META.horas}
          unit=" h"
          hint={camino === "horas" ? "Camino más cercano." : undefined}
        />
        <Meter label="Vistas de Shorts (90 días)" value={shorts} goal={META.shorts} hint={camino === "shorts" ? "Camino más cercano." : undefined} />
      </div>

      <p className="text-sm text-muted">
        {p ? (
          <>
            {p.perDay >= 0 ? "+" : ""}
            {nf1.format(p.perDay * 7)} suscriptores por semana (últimos {p.days} días)
            {eta ? <> · a este ritmo llega a 1.000 en unos {eta > 60 ? `${Math.round(eta / 30)} meses` : `${eta} días`}</> : null}.
          </>
        ) : (
          "El ritmo aparece cuando haya al menos 3 días de datos."
        )}
      </p>

      {publico && !analyticsOk && (
        <p className="rounded-2xl border border-info/30 bg-info/5 px-3 py-2 text-xs text-info">
          Este canal está autorizado en otra PC: aquí solo se leyeron sus datos públicos. Las horas y los Shorts aparecen cuando esa PC corra{" "}
          <code>publicar.ps1 metricas</code>.
        </p>
      )}

      {!publico && !analyticsOk && typeof m.error === "string" && m.error && (
        <p className="rounded-2xl border border-warn/30 bg-warn/5 px-3 py-2 text-xs text-warn">
          <WithLink text={m.error} />
        </p>
      )}

      <div className="grid gap-1.5">
        {CHECKS.map((c) => (
          <label key={c.key} className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={!!m[c.key]} onChange={() => patch("metricas", m._id, { [c.key]: !m[c.key] })} className="size-4 accent-[var(--color-primary)]" />
            <span className={m[c.key] ? "text-muted line-through" : ""}>{c.label}</span>
          </label>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-xs text-muted">
        {who && (
          <span className="flex items-center gap-1.5">
            <Avatar p={who} size="sm" /> {PEOPLE[who].name}
          </span>
        )}
        <span>
          {num(m.videos) ?? 0} videos · {fmt(num(m.vistas_total) ?? 0)} vistas
        </span>
        <span>
          Medido {ago(m.actualizado, now)}
          {m.pc ? ` en la PC de ${pcName(m.pc)}` : ""}
        </span>
        {m.canal_id && (
          <a href={`https://studio.youtube.com/channel/${m.canal_id}/monetization`} target="_blank" rel="noreferrer" className="ml-auto font-medium text-primary hover:underline">
            Ganar dinero en Studio
          </a>
        )}
      </div>
    </article>
  );
}

const norm = (s: unknown) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

export default function Money() {
  const { metricas, cuentas } = useMC();
  const now = Date.now();
  const list = [...metricas].sort((a, b) => progress(b) - progress(a) || (num(b.suscriptores) ?? 0) - (num(a.suscriptores) ?? 0));
  const totalSubs = list.reduce((s, m) => s + (num(m.suscriptores) ?? 0), 0);
  const totalViews = list.reduce((s, m) => s + (num(m.vistas_total) ?? 0), 0);
  const best = list[0];

  // Cuentas de YouTube del registro que todavía no tienen métricas (se miden en la PC que tiene su autorización)
  const measured = new Set(list.flatMap((m) => [norm(m.canal_id), norm(m.handle), norm(m.nombre)]).filter(Boolean));
  const pending = cuentas.filter(
    (c) => /youtube/i.test(String(c.plataforma)) && ![c.canal_id, c.handle, c.marca].some((x) => x && measured.has(norm(x))),
  );
  const tiktok = cuentas.filter((c) => /tiktok/i.test(String(c.plataforma))).length;

  return (
    <div className="grid min-w-0 grid-cols-1 gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Monetización</h2>
        <p className="mt-1 max-w-3xl text-sm text-muted">
          Programa de socios de YouTube: <strong className="text-ink">1.000 suscriptores</strong> y además{" "}
          <strong className="text-ink">4.000 horas</strong> de videos largos públicos en 12 meses, o{" "}
          <strong className="text-ink">10 millones de vistas</strong> de Shorts en 90 días. Se actualiza solo con el turno diario de cada PC
          (<code className="text-xs">publicar.ps1 metricas</code>).
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { k: "Canales medidos", v: nf.format(list.length) },
          { k: "Suscriptores en total", v: fmt(totalSubs) },
          { k: "Vistas en total", v: fmt(totalViews) },
          { k: "El más cerca", v: best ? pct(progress(best)) : "—", sub: best ? String(best.nombre || best.cuenta) : undefined },
        ].map((t) => (
          <div key={t.k} className="rounded-3xl border border-line bg-surface p-4">
            <p className="text-xs font-medium text-muted">{t.k}</p>
            <p className="mt-1 text-2xl font-semibold tabular">{t.v}</p>
            {t.sub && <p className="truncate text-xs text-muted">{t.sub}</p>}
          </div>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted">
          Todavía no hay métricas. Corre <code>publicar.ps1 metricas</code> en la PC que tiene autorizados los canales.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((m) => (
            <ChannelCard key={m._id} m={m} now={now} owner={asPerson(cuentas.find((c) => c.canal_id && c.canal_id === m.canal_id)?.responsable)} />
          ))}
        </div>
      )}

      {pending.length > 0 && (
        <section className="grid grid-cols-1 gap-3">
          <div>
            <h3 className="text-base font-semibold">Cuentas de YouTube sin datos todavía</h3>
            <p className="text-sm text-muted">
              Aparecen cuando la PC que tiene su autorización corre <code className="text-xs">publicar.ps1 metricas</code> (el canal debe estar en el{" "}
              <code className="text-xs">config.json</code> del Publicador y autorizado en esa PC).
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {pending.map((c) => {
              const who = asPerson(c.responsable);
              return (
                <div key={c._id} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{c.marca}</p>
                    <p className="truncate text-xs text-muted">{c.handle || c.plataforma}</p>
                  </div>
                  {who && <Avatar p={who} size="sm" />}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="rounded-3xl border border-line bg-sunken/50 p-5 text-sm text-muted">
        <h3 className="mb-1 text-base font-semibold text-ink">Otras plataformas</h3>
        TikTok{tiktok ? ` (${tiktok} en el registro de cuentas)` : ""}: el programa de recompensas para creadores no está disponible en Colombia. Esas cuentas
        se monetizan con marcas, con TikTok Shop o llevando gente a los canales de YouTube.
      </section>
    </div>
  );
}
