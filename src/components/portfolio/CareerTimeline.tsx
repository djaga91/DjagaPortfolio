import React, { useEffect, useRef, useState } from "react";

/**
 * Frise linéaire du parcours (hero) : chaque nœud est une étape cliquable
 * qui fait défiler jusqu'à la section correspondante.
 * Idée de présentation inspirée du portfolio d'un camarade (frise en zigzag).
 */

type L10n = { fr: string; en: string };
type Step = {
  id: string;
  title: L10n;
  sub: L10n;
  target: string;
  /** position en % dans le conteneur */
  x: number;
  top: boolean;
  last?: boolean;
};

const STEPS: Step[] = [
  { id: "miashs", title: { fr: "Licence MIASHS", en: "MIASHS Bachelor" }, sub: { fr: "Paris · 2020 - 2022", en: "Paris · 2020 - 2022" }, target: "education", x: 8, top: false },
  { id: "efrei", title: { fr: "Efrei Paris", en: "Efrei Paris" }, sub: { fr: "Ingénieur · 2023 - 2026", en: "Engineer · 2023 - 2026" }, target: "education", x: 30, top: true },
  { id: "thales", title: { fr: "Thales LAS France", en: "Thales LAS France" }, sub: { fr: "Alternance · 2023 - 2026", en: "Work-study · 2023 - 2026" }, target: "experiences", x: 52, top: false },
  { id: "ukm", title: { fr: "UKM, Malaisie", en: "UKM, Malaysia" }, sub: { fr: "Recherche en IA · 2025", en: "AI research · 2025" }, target: "experiences", x: 74, top: true },
  { id: "next", title: { fr: "Votre équipe ?", en: "Your team?" }, sub: { fr: "Dès maintenant", en: "Right now" }, target: "contact", x: 92, top: false, last: true },
];

// Hauteur des nœuds en % : haut / bas / dernier
const Y_TOP = 24;
const Y_LOW = 70;
const yOf = (s: Step) => (s.last ? 56 : s.top ? Y_TOP : Y_LOW);

export function CareerTimeline({
  lang,
  isDark,
  onNavigate,
}: {
  lang: "fr" | "en";
  isDark: boolean;
  onNavigate: (id: string) => void;
}) {
  const t = (v: L10n) => v[lang];
  // L'animation démarre quand la frise entre à l'écran (le héros est haut).
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const main = STEPS.slice(0, -1);
  const last = STEPS[STEPS.length - 1];
  const prev = main[main.length - 1];
  const line = isDark ? "#38bdf8" : "#2563eb";
  const txt = isDark ? "text-white" : "text-slate-900";
  const sub = isDark ? "text-slate-400" : "text-slate-600";

  // Animation : tracé progressif de la ligne, apparition des nœuds, puis un point
  // lumineux qui parcourt le chemin en boucle.
  const DRAW = 2.4; // secondes
  const x0 = STEPS[0].x;
  const span = last.x - x0;
  const dotFrames = STEPS.map((s) => {
    const pct = (80 * (s.x - x0)) / span;
    return `${pct.toFixed(1)}%{left:${s.x}%;top:${yOf(s)}%}`;
  }).join("");
  const css = `
    @keyframes ct-draw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
    @keyframes ct-pop{0%{transform:scale(0);opacity:0}70%{transform:scale(1.35);opacity:1}100%{transform:scale(1);opacity:1}}
    @keyframes ct-fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
    @keyframes ct-ring{0%{box-shadow:0 0 0 0 ${line}99}100%{box-shadow:0 0 0 14px ${line}00}}
    @keyframes ct-dot{0%{opacity:0;left:${x0}%;top:${yOf(STEPS[0])}%}2%{opacity:1}${dotFrames}82%{opacity:0;left:${last.x}%;top:${yOf(last)}%}100%{opacity:0;left:${x0}%;top:${yOf(STEPS[0])}%}}
    @keyframes ct-slide{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
    .ct-wait *{animation-play-state:paused !important}
    .ct-line{animation:ct-draw ${DRAW}s cubic-bezier(.4,0,.2,1) both}
    .ct-node{animation:ct-pop .5s ease-out backwards}
    .ct-label{animation:ct-fade .5s ease-out backwards}
    .ct-last{animation:ct-ring 1.8s ease-out infinite}
    .ct-dot{animation:ct-dot 6s linear ${DRAW + 0.6}s infinite;opacity:0}
    .ct-item{animation:ct-slide .5s ease-out both}
    @media (prefers-reduced-motion: reduce){
      .ct-line,.ct-node,.ct-label,.ct-last,.ct-item{animation:none}
      .ct-dot{display:none}
    }`;
  const delayOf = (s: Step) => ((s.x - x0) / span) * DRAW;

  return (
    <div ref={ref} className={`w-full max-w-4xl mx-auto px-4 mt-4 sm:mt-8 ${seen ? "" : "ct-wait"}`}>
      <style>{css}</style>
      {/* Bureau : frise en zigzag */}
      <div className="relative hidden sm:block w-full" style={{ height: 200 }}>
        <svg className="ct-line absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline
            points={main.map((s) => `${s.x},${yOf(s)}`).join(" ")}
            fill="none"
            stroke={line}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            opacity="0.8"
          />
          <line
            x1={main[1].x} y1={yOf(main[1])} x2={main[3].x} y2={yOf(main[3])}
            stroke={line} strokeWidth="1.5" strokeDasharray="2 5"
            vectorEffect="non-scaling-stroke" opacity="0.45"
          />
          <line
            x1={prev.x} y1={yOf(prev)} x2={last.x} y2={yOf(last)}
            stroke={line} strokeWidth="2" strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke" opacity="0.8"
          />
        </svg>
        <span
          aria-hidden
          className="ct-dot pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
          style={{ background: line, boxShadow: `0 0 12px 4px ${line}` }}
        />
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onNavigate(s.target)}
            aria-label={`${t(s.title)} - ${t(s.sub)}`}
            className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none"
            style={{ left: `${s.x}%`, top: `${yOf(s)}%` }}
          >
            <span
              style={{ animationDelay: `${delayOf(s)}s` }}
              className={`ct-node ${s.last ? "ct-last" : ""} block w-5 h-5 rounded-full border-2 transition-transform group-hover:scale-125 group-focus-visible:scale-125 ${
                s.last
                  ? "border-dashed animate-pulse " + (isDark ? "border-sky-300 bg-transparent" : "border-blue-600 bg-transparent")
                  : isDark
                    ? "border-sky-300 bg-slate-900 group-hover:bg-sky-300"
                    : "border-blue-600 bg-white group-hover:bg-blue-600"
              }`}
            />
            <span
              style={{ animationDelay: `${delayOf(s) + 0.15}s` }}
              className={`ct-label absolute w-44 text-center left-1/2 -ml-[5.5rem] ${
                s.top ? "bottom-full mb-3" : "top-full mt-3"
              }`}
            >
              <span className={`block text-[13px] font-bold leading-tight ${txt}`}>{t(s.title)}</span>
              <span className={`block text-[11px] mt-0.5 leading-tight ${sub}`}>{t(s.sub)}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Mobile : frise verticale */}
      <ol className="sm:hidden relative ml-3 pl-6 border-l-2 space-y-5" style={{ borderColor: line }}>
        {STEPS.map((s, i) => (
          <li key={s.id} className="ct-item relative" style={{ animationDelay: `${i * 0.35}s` }}>
            <button
              type="button"
              onClick={() => onNavigate(s.target)}
              className="text-left w-full"
            >
              <span
                className={`absolute -left-[34px] top-1 block w-4 h-4 rounded-full border-2 ${
                  s.last
                    ? "border-dashed animate-pulse " + (isDark ? "border-sky-300 bg-slate-900" : "border-blue-600 bg-white")
                    : isDark
                      ? "border-sky-300 bg-slate-900"
                      : "border-blue-600 bg-white"
                }`}
              />
              <span className={`block text-sm font-bold ${txt}`}>{t(s.title)}</span>
              <span className={`block text-xs ${sub}`}>{t(s.sub)}</span>
            </button>
          </li>
        ))}
      </ol>

      <p className={`text-center text-[11px] sm:text-xs mt-4 ${sub}`}>
        {lang === "en"
          ? "Each node is a step of my path: click it to open the section."
          : "Chaque nœud est une étape de mon parcours : cliquez dessus pour ouvrir la section."}
      </p>
    </div>
  );
}
