import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";

// Badges (mockups, 2026-11-19).
//   HonoureeCard – lanyard card, 4 × 6 in portrait, for the principals and educators felicitated. Canvas 600 × 900
//                  (150 px per inch); print at --scale=2 (300 dpi).
//   HostBadge    – 6 cm round button badge for organisers and volunteers. Canvas 600 × 600 (100 px per cm); the
//                  printer adds the wrap-around edge. Text stays inside the inner ring (about 4.6 cm).
// Same palette as the standees and guest cards: navy, gold, ivory.

const NAVY = "#0f2547", GOLD = "#c99a3c", GOLD_TEXT = "#7a5410", IVORY = "#fbf7ee", CREAM = "#fbf3e0", PALE = "#e6c886", GREY = "#4f586a";


// Lighthouse (2026-11-19, honourees only): simple drawn shape, not AI art. line = outline (watermark), solid = icon.
const xl = (y: number) => 84 - 12 * (y - 80) / 160, xr = (y: number) => 116 + 12 * (y - 80) / 160;
const band = (a: number, b: number) => `${xl(a)},${a} ${xr(a)},${a} ${xr(b)},${b} ${xl(b)},${b}`;
export const Lighthouse: React.FC<{ color: string; solid?: boolean; beams?: boolean; style?: React.CSSProperties }> = ({ color, solid = false, beams = true, style }) => {
  const f = solid ? color : "none", sw = solid ? 0 : 3;
  return (
    <svg viewBox="0 0 200 260" style={style}>
      {beams && <g fill={color} opacity={solid ? 0.55 : 0.5}>
        <polygon points="88,63 0,34 0,92" /><polygon points="112,63 200,34 200,92" />
      </g>}
      <g stroke={color} strokeWidth={sw} fill={f} strokeLinejoin="round">
        <line x1={100} y1={28} x2={100} y2={40} stroke={color} strokeWidth={solid ? 4 : 3} />
        <path d="M86 52 Q100 34 114 52 Z" />
        <rect x={88} y={52} width={24} height={22} fill={solid ? "none" : "none"} stroke={color} strokeWidth={solid ? 4 : 3} />
        <line x1={100} y1={52} x2={100} y2={74} stroke={color} strokeWidth={solid ? 3 : 2} />
        <rect x={78} y={74} width={44} height={7} />
        <polygon points={band(81, 240)} fill={solid ? color : "none"} />
        {!solid && <><polygon points={band(118, 136)} fill={color} opacity={0.6} /><polygon points={band(172, 190)} fill={color} opacity={0.6} /></>}
        {solid && <><polygon points={band(118, 132)} fill={GOLD} stroke="none" /><polygon points={band(172, 186)} fill={GOLD} stroke="none" /></>}
        <line x1={52} y1={240} x2={148} y2={240} stroke={color} strokeWidth={solid ? 6 : 3} />
        <line x1={66} y1={250} x2={134} y2={250} stroke={color} strokeWidth={solid ? 5 : 3} />
      </g>
    </svg>
  );
};

const nameSize = (n: string) => (n.length <= 16 ? 60 : n.length <= 22 ? 50 : 44);

export const HonoureeCard: React.FC<{ name?: string; title?: string; institution?: string }> = ({
  name = "Ms Anisha Sen", title = "Principal", institution = "The Choice School, Thiruvalla",
}) => (
  <AbsoluteFill style={{ background: IVORY, color: NAVY, textAlign: "center", fontFamily: text }}>
    {/* Navy band */}
    <div style={{ height: 318, background: NAVY, color: CREAM, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 90, height: 16, borderRadius: 8, background: IVORY, marginTop: 26, opacity: .9 }} />
      <Img src={staticFile("oba-logo.png")} style={{ width: 104, height: 104, marginTop: 18 }} />
      <div style={{ fontFamily: display, fontSize: 64, lineHeight: 1, color: PALE, marginTop: 12 }}>Guiding Lights</div>
      <div style={{ fontSize: 19, fontStyle: "italic", marginTop: 8 }}>Celebrating Educators Who Shape Generations</div>
    </div>
    {/* Gold ribbon */}
    <div style={{ height: 62, background: GOLD, color: NAVY, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 30, letterSpacing: 12, paddingLeft: 12, fontWeight: 600, gap: 10 }}>
      HONOUREE</div>
    {/* Name block */}
    <div style={{ position: "relative", height: 462, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 34px" }}>
      <Lighthouse color={GOLD} style={{ width: 150, height: 120, marginBottom: 18, opacity: 0.45 }} />
      <div style={{ fontFamily: display, fontSize: nameSize(name), lineHeight: 1.1 }}>{name}</div>
      {title && <div style={{ fontSize: 28, color: GREY, marginTop: 14 }}>{title}</div>}
      {title && institution && <div style={{ width: 70, height: 2, background: GOLD, margin: "20px auto" }} />}
      {institution && <div style={{ fontSize: 30, lineHeight: 1.3, color: GOLD_TEXT }}>{institution}</div>}
    </div>
    {/* Footer */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 58, background: NAVY, color: CREAM,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, letterSpacing: .5 }}>
      Saturday, 21 November 2026 · Cariappa Auditorium
    </div>
  </AbsoluteFill>
);

// Round host badge. Rim text on SVG arcs: "GUIDING LIGHTS" over the top, "HOST" under the bottom.
export const HostBadge: React.FC<{ name?: string; role?: string }> = ({ name = "Arun Sathyan", role = "Coordinator" }) => {
  const words = name.split(" ");
  const two = name.length > 12 && words.length > 1;
  const lines = two ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [name];
  const longest = Math.max(...lines.map(l => l.length));
  const fs = longest <= 8 ? 84 : longest <= 11 ? 70 : 58;
  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      <svg width={600} height={600} viewBox="0 0 600 600">
        <defs>
          <path id="top" d="M 92 300 A 208 208 0 0 1 508 300" />
          <path id="bot" d="M 78 300 A 222 222 0 0 0 522 300" />
        </defs>
        <circle cx={300} cy={300} r={298} fill={NAVY} />
        <circle cx={300} cy={300} r={282} fill="none" stroke={GOLD} strokeWidth={8} />
        <circle cx={300} cy={300} r={178} fill="none" stroke={GOLD} strokeWidth={2} opacity={.7} />
        <text fill={PALE} fontFamily={text} fontSize={46} letterSpacing={8}>
          <textPath href="#top" startOffset="50%" textAnchor="middle">GUIDING LIGHTS</textPath>
        </text>
        <text fill={GOLD} fontFamily={text} fontSize={50} letterSpacing={14} fontWeight={600}>
          <textPath href="#bot" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">HOST</textPath>
        </text>
        <text x={118} y={316} fill={GOLD} fontSize={26} textAnchor="middle">★</text>
        <text x={482} y={316} fill={GOLD} fontSize={26} textAnchor="middle">★</text>
      </svg>
      <div style={{ position: "absolute", left: 130, top: 130, width: 340, height: 340, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center", color: CREAM }}>
        {lines.map(l => <div key={l} style={{ fontFamily: display, fontSize: fs, lineHeight: 1.02, whiteSpace: "nowrap" }}>{l}</div>)}
        {role && <div style={{ fontFamily: text, fontSize: 30, color: PALE, marginTop: 14 }}>{role}</div>}
      </div>
    </AbsoluteFill>
  );
};

// Honouree ID card, classic version (2026-11-19): ivory, fine double gold border, navy HONOUREE band.
// Same style as the plain ivory guest card. 4 × 6 in portrait, canvas 600 × 900, print at --scale=2 (300 dpi).
// blank = background only (no name, designation or institution), for the vendor to overprint from the Excel list.
const GOLD_DEEP = "#77510f";
const idNameSize = (n: string) => (n.length <= 16 ? 58 : n.length <= 21 ? 50 : 46);
export const HonoureeID: React.FC<{ name?: string; title?: string; institution?: string; blank?: boolean; navy?: boolean }> = ({
  name = "Ms Retna Satheesh", title = "Principal",
  institution = "Sree Vivekananda Memorial Public School, Aralummoodu, Thiruvananthapuram", blank = false, navy = false,
}) => { const C = navy
  ? { bg: NAVY, ink: CREAM, title: PALE, accent: PALE, sub: "#c9cfdb", inst: PALE, bandBg: GOLD, bandInk: NAVY }
  : { bg: IVORY, ink: NAVY, title: NAVY, accent: GOLD_DEEP, sub: GREY, inst: GOLD_DEEP, bandBg: NAVY, bandInk: PALE };
  return (
  <AbsoluteFill style={{ background: C.bg, color: C.ink, textAlign: "center", fontFamily: text }}>
    <div style={{ position: "absolute", inset: 20, border: `2px solid ${GOLD}` }} />
    <div style={{ position: "absolute", inset: 27, border: `1px solid ${GOLD}`, opacity: 0.8 }} />
    {/* Head: logo, title, tagline (top 70 px left clear for the lanyard slot) */}
    <div style={{ position: "absolute", top: 78, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Img src={staticFile("oba-logo.png")} style={{ width: 92, height: 92 }} />
      <div style={{ fontFamily: display, fontSize: 60, lineHeight: 1, marginTop: 16, color: C.title }}>Guiding Lights</div>
      <div style={{ fontSize: 19, fontStyle: "italic", color: C.accent, marginTop: 10 }}>Celebrating Educators Who Shape Generations</div>
    </div>
    {/* HONOUREE band */}
    <div style={{ position: "absolute", top: 336, left: 28, right: 28, height: 58, background: C.bandBg, color: C.bandInk,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, letterSpacing: 14, paddingLeft: 14 }}>
      HONOUREE</div>
    {/* Name zone 418–760 */}
    <div style={{ position: "absolute", top: 418, height: 342, left: 56, right: 56, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center" }}>
      {!blank && <>
        <div style={{ fontFamily: display, fontSize: idNameSize(name), lineHeight: 1.08 }}>{name}</div>
        {title && <div style={{ fontSize: 26, color: C.sub, marginTop: 16 }}>{title}</div>}
        {institution && <>
          <div style={{ width: 56, height: 1.5, background: GOLD, margin: "18px auto" }} />
          <div style={{ fontSize: 25, lineHeight: 1.32, color: C.inst }}>{institution}</div>
        </>}
      </>}
    </div>
    {/* Footer */}
    <div style={{ position: "absolute", bottom: 46, left: 0, right: 0 }}>
      <div style={{ width: 300, height: 1, background: GOLD, margin: "0 auto 14px", opacity: 0.8 }} />
      <div style={{ fontSize: 18 }}>Saturday, 21 November 2026</div>
      <div style={{ fontSize: 18, marginTop: 4 }}>Cariappa Auditorium, Pangode</div>
    </div>
  </AbsoluteFill>
); };

// Honouree ID card, sky version (2026-11-19): deep morning sky over the real school building, gold ribbon,
// name on a light panel (dark on light reads best at a distance). 4 × 6 in, canvas 600 × 900, print at --scale=2.
const SKY = "linear-gradient(180deg, #0b3266 0%, #154c8f 38%, #2f6fb8 72%, #5b97d6 100%)";
const GOLD_GRAD = "linear-gradient(180deg, #ecd08a 0%, #d2a548 48%, #b0832e 100%)";
const skyName = (n: string) => (n.length <= 16 ? 64 : n.length <= 21 ? 56 : 50);
export const HonoureeSky: React.FC<{ name?: string; title?: string; institution?: string; blank?: boolean; school?: boolean }> = ({
  name = "Ms Retna Satheesh", title = "Principal",
  institution = "Sree Vivekananda Memorial Public School, Aralummoodu, Thiruvananthapuram", blank = false, school = false,
}) => (
  <AbsoluteFill style={{ background: "#fdfbf6", color: NAVY, textAlign: "center", fontFamily: text, overflow: "hidden" }}>
    {/* Sky with the school */}
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 400, background: SKY, overflow: "hidden" }}>
            {school ? <Img src={staticFile("school.jpg")} style={{ position: "absolute", left: -40, width: 680, bottom: -6, height: 170, objectFit: "cover",
        objectPosition: "50% 62%", opacity: 0.72, filter: "saturate(.8) brightness(1.04)",
        WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 60%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 60%)" }} />
      : <svg width={600} height={400} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* "Guiding Lights" as the sun: a warm halo behind the title, soft shafts of light falling from it */}
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#ffffff" stopOpacity={0.5} />
            <stop offset="45%" stopColor="#dcebff" stopOpacity={0.16} /><stop offset="100%" stopColor="#dcebff" stopOpacity={0} /></radialGradient>
          <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fffaf0" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#fff4d8" stopOpacity={0} /></linearGradient>
          <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="60%" stopColor="#061a3a" stopOpacity={0} />
            <stop offset="100%" stopColor="#061a3a" stopOpacity={0.45} /></radialGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter>
        </defs>
        <rect width={600} height={400} fill="url(#vig)" />
        <g filter="url(#soft)">
          {[-62, -40, -20, 0, 20, 40, 62].map((d, i) => { const r = d * Math.PI / 180, w = [5, 7, 6, 8, 6, 7, 5][i] * Math.PI / 180, cx = 300, cy = 230, R = 260;
            const p = (t: number) => `${cx + R * Math.sin(t)},${cy + R * Math.cos(t)}`;
            return <polygon key={d} points={`${cx},${cy} ${p(r - w / 2)} ${p(r + w / 2)}`} fill="url(#shaft)" />; })}
        </g>
        <ellipse cx={300} cy={215} rx={300} ry={150} fill="url(#halo)" />
        <line x1={0} y1={398} x2={600} y2={398} stroke="#e6c886" strokeWidth={1} opacity={0.6} />
      </svg>}
      <div style={{ position: "absolute", top: 54, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 88, height: 88, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.35))" }} />
        <div style={{ fontFamily: display, fontSize: 62, lineHeight: 1, marginTop: 14, textShadow: "0 2px 10px rgba(0,20,60,.45)" }}>Guiding Lights</div>
        <div style={{ fontSize: 19, fontStyle: "italic", color: "#f3dc9e", marginTop: 10, textShadow: "0 1px 6px rgba(0,20,60,.6)" }}>
          Celebrating Educators Who Shape Generations</div>
      </div>
    </div>
    {/* Gold ribbon */}
    <div style={{ position: "absolute", top: 400, left: 0, right: 0, height: 60, background: GOLD_GRAD, color: NAVY,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 27, letterSpacing: 14, paddingLeft: 14,
      boxShadow: "0 3px 10px rgba(60,40,0,.25)", fontWeight: 600 }}>HONOUREE</div>
    {/* Light panel with a faint sky wash at the foot */}
    <div style={{ position: "absolute", top: 460, bottom: 62, left: 0, right: 0,
      background: "linear-gradient(180deg, #fdfbf6 0%, #fbf8f0 60%, #e9f1fa 100%)" }} />
    <div style={{ position: "absolute", top: 470, height: 360, left: 40, right: 40, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center" }}>
      {!blank && <>
        <div style={{ fontFamily: display, fontSize: skyName(name), lineHeight: 1.06, color: "#0b2a55" }}>{name}</div>
        {title && <div style={{ fontSize: 27, color: "#3d4a60", marginTop: 14 }}>{title}</div>}
        {institution && <>
          <div style={{ width: 60, height: 2, background: GOLD, margin: "16px auto" }} />
          <div style={{ fontSize: 25, lineHeight: 1.3, color: GOLD_DEEP }}>{institution}</div>
        </>}
      </>}
    </div>
    {/* Footer */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 62, background: "linear-gradient(90deg, #0b3266, #154c8f 50%, #0b3266)",
      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17.5, letterSpacing: .3 }}>
      Saturday, 21 November 2026 · Cariappa Auditorium, Pangode</div>
    {/* Fine gold frame */}
    <div style={{ position: "absolute", inset: 12, border: "1.5px solid rgba(214,172,82,.9)", borderRadius: 4, pointerEvents: "none" }} />
  </AbsoluteFill>
);

// Honouree ID card, final candidate (2026-11-19, after an independent review). 4 × 6 in = 600 × 900 trim (150 px/in);
// bleed adds 18 px (3 mm) on every side for the print file. "Guiding Lights" is the sun: a warm glow behind the title;
// rays = optional soft shafts of light falling from it. No school building (the honourees head other schools).
// Safe area 30 px (5 mm); top 90 px (15 mm) kept clear for the lanyard slot.
const IVORY_FLAT = "#fbf7ee";
const fitName = (n: string) => (n.length <= 15 ? 60 : n.length <= 19 ? 52 : n.length <= 23 ? 46 : 42);
export const HonoureeLight: React.FC<{ name?: string; title?: string; institution?: string; blank?: boolean; rays?: boolean; bleed?: boolean }> = ({
  name = "Ms Retna Satheesh", title = "Principal",
  institution = "Sree Vivekananda Memorial Public School, Aralummoodu, Thiruvananthapuram", blank = false, rays = false, bleed = false,
}) => {
  const B = bleed ? 18 : 0, W = 600, SKY_H = 400, RIB = 56, FOOT = 58;
  const frame = (top: number, h: number) => <div style={{ position: "absolute", left: B + 30, right: B + 30, top: B + top, height: h,
    border: "1px solid rgba(214,172,82,.85)", pointerEvents: "none" }} />;
  return (
    <AbsoluteFill style={{ background: IVORY_FLAT, color: NAVY, textAlign: "center", fontFamily: text, overflow: "hidden" }}>
      {/* Sky */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: B + SKY_H, overflow: "hidden",
        background: "linear-gradient(180deg, #0a2d5e 0%, #12427f 40%, #1d5aa0 75%, #2b6bb3 100%)" }}>
        <svg width={W + 2 * B} height={SKY_H + B} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffaf0" stopOpacity={0.85} /><stop offset="22%" stopColor="#f8ebc8" stopOpacity={0.42} />
              <stop offset="62%" stopColor="#c9d9ee" stopOpacity={0.08} /><stop offset="100%" stopColor="#c9d9ee" stopOpacity={0} /></radialGradient>
            <radialGradient id="vig2" cx="50%" cy="48%" r="72%"><stop offset="58%" stopColor="#051632" stopOpacity={0} />
              <stop offset="100%" stopColor="#051632" stopOpacity={0.5} /></radialGradient>
            <linearGradient id="shaft2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fbf0d4" stopOpacity={0.42} />
              <stop offset="100%" stopColor="#fbf0d4" stopOpacity={0} /></linearGradient>
            <filter id="soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter>
            <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={7} /><feColorMatrix type="saturate" values="0" /></filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#vig2)" />
          {rays && <g filter="url(#soft2)">
            {[-48, -24, 0, 24, 48].map((d, i) => { const r = d * Math.PI / 180, w = [7, 9, 10, 9, 7][i] * Math.PI / 180, cx = 300 + B, cy = 225 + B, R = 240;
              const p = (t: number) => `${cx + R * Math.sin(t)},${cy + R * Math.cos(t)}`;
              return <polygon key={d} points={`${cx},${cy} ${p(r - w / 2)} ${p(r + w / 2)}`} fill="url(#shaft2)" />; })}
          </g>}
          <ellipse cx={300 + B} cy={225 + B} rx={330} ry={175} fill="url(#sun)" />
          <rect width="100%" height="100%" filter="url(#grain)" opacity={0.035} />
        </svg>
        <div style={{ position: "absolute", top: B + 92, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
          <Img src={staticFile("oba-logo.png")} style={{ width: 78, height: 78, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.35))" }} />
          <div style={{ fontFamily: display, fontSize: 60, lineHeight: 1, marginTop: 16, textShadow: "0 2px 12px rgba(0,20,60,.45)" }}>Guiding Lights</div>
          <div style={{ fontSize: 18, fontStyle: "italic", color: "#f3dc9e", marginTop: 10, textShadow: "0 1px 6px rgba(0,20,60,.6)" }}>
            Celebrating Educators Who Shape Generations</div>
        </div>
      </div>
      {/* Gold ribbon */}
      <div style={{ position: "absolute", left: 0, right: 0, top: B + SKY_H, height: RIB,
        background: "linear-gradient(180deg, #ddb965 0%, #c9a04a 45%, #a87b2c 100%)", borderTop: "1px solid #f0d995",
        display: "flex", alignItems: "center", justifyContent: "center", color: NAVY, fontSize: 28, letterSpacing: "0.3em", paddingLeft: "0.3em" }}>HONOUREE</div>
      {/* Name zone */}
      <div style={{ position: "absolute", top: B + SKY_H + RIB + 20, height: 330, left: B + 44, right: B + 44, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center" }}>
        {!blank && <>
          <div style={{ fontWeight: 700, fontSize: fitName(name), lineHeight: 1.1, color: NAVY, letterSpacing: "-0.005em" }}>{name}</div>
          {title && <div style={{ fontSize: 26, color: "rgba(15,37,71,.72)", marginTop: 12 }}>{title}</div>}
          {institution && <>
            <div style={{ width: 56, height: 1.5, background: GOLD, margin: "16px auto" }} />
            <div style={{ fontSize: 25, lineHeight: 1.3, color: GOLD_DEEP }}>{institution}</div>
          </>}
        </>}
      </div>
      {/* Footer */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: B + FOOT, paddingBottom: B, boxSizing: "border-box",
        background: "linear-gradient(90deg, #0a2d5e, #12427f 50%, #0a2d5e)", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, letterSpacing: .3 }}>
        Saturday, 21 November 2026 · Cariappa Auditorium, Pangode</div>
      {/* Frames: sky and ivory panel, each inside the 5 mm safe line, stopping at the bands */}
      {frame(SKY_H + RIB + 14, 900 - SKY_H - RIB - FOOT - 28)}
    </AbsoluteFill>
  );
};

// Honouree ID card at the vendor's size, 55 × 87 mm (2026-11-19). Canvas 10 px per mm: 550 × 870 trim; bleed adds 30 px
// (3 mm) each side. Safe border 4 mm (40 px) all round, so a cut or a card holder hides nothing; top 7 mm kept clear for
// a slot or clip. Glow-only "Guiding Lights" sun (user's choice). Print at --scale=2 (about 500 dpi).
// Name size: from the longest line ("\n" marks a chosen break); every line stays on one line (never wraps by itself).
const cardName = (n: string) => { const L = Math.max(...n.split("\n").map(l => l.length)); return Math.max(34, Math.min(52, Math.floor(420 / (L * 0.6)))); };
export const HonoureeCR: React.FC<{ name?: string; title?: string; institution?: string; blank?: boolean; bleed?: boolean }> = ({
  name = "Ms Retna Satheesh", title = "Principal",
  institution = "Sree Vivekananda Memorial Public School, Aralummoodu, Thiruvananthapuram", blank = false, bleed = false,
}) => {
  const B = bleed ? 30 : 0, SKY = 350, RIB = 46, FOOT = 100, H = 870;
  const fs = cardName(name);
  return (
    <AbsoluteFill style={{ background: IVORY_FLAT, color: NAVY, textAlign: "center", fontFamily: text, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: B + SKY, overflow: "hidden",
        background: "linear-gradient(180deg, #0a2d5e 0%, #12427f 40%, #1d5aa0 75%, #2b6bb3 100%)" }}>
        <svg width="100%" height="100%" style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="sunc" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffaf0" stopOpacity={0.85} /><stop offset="22%" stopColor="#f8ebc8" stopOpacity={0.42} />
              <stop offset="62%" stopColor="#c9d9ee" stopOpacity={0.08} /><stop offset="100%" stopColor="#c9d9ee" stopOpacity={0} /></radialGradient>
            <radialGradient id="vigc" cx="50%" cy="48%" r="72%"><stop offset="58%" stopColor="#051632" stopOpacity={0} />
              <stop offset="100%" stopColor="#051632" stopOpacity={0.5} /></radialGradient>
            <filter id="grainc"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={7} /><feColorMatrix type="saturate" values="0" /></filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#vigc)" />
          <ellipse cx={275 + B} cy={112 + B} rx={230} ry={85} fill="url(#sunc)" opacity={0.6} />
          <rect width="100%" height="100%" filter="url(#grainc)" opacity={0.035} />
        </svg>
        <div style={{ position: "absolute", top: B + 78, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
          <Img src={staticFile("oba-logo.png")} style={{ width: 72, height: 72, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.35))" }} />
          <div style={{ fontFamily: display, fontSize: 58, lineHeight: 1, marginTop: 14, WebkitTextStroke: "2px rgba(6,26,58,.95)", paintOrder: "stroke fill", textShadow: "0 1px 2px rgba(4,18,44,.85), 0 2px 10px rgba(4,18,44,.7)" } as React.CSSProperties}>Guiding Lights</div>
          <div style={{ fontSize: 21, fontStyle: "italic", color: "#f3dc9e", marginTop: 10, textShadow: "0 1px 2px rgba(4,18,44,.85), 0 1px 8px rgba(4,18,44,.6)" }}>
            Celebrating Educators Who Shape Generations</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: B + SKY, height: RIB,
        background: "linear-gradient(180deg, #ddb965 0%, #c9a04a 45%, #a87b2c 100%)", borderTop: "1px solid #f0d995",
        display: "flex", alignItems: "center", justifyContent: "center", color: NAVY, fontSize: 28, letterSpacing: "0.3em", paddingLeft: "0.3em" }}>HONOUREE</div>
      <div style={{ position: "absolute", top: B + SKY + RIB + 14, height: H - SKY - RIB - FOOT - 28, left: B + 52, right: B + 52, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {!blank && <>
          <div style={{ fontWeight: 700, fontSize: fs, lineHeight: 1.1, color: NAVY }}>
            {name.split("\n").map(l => <div key={l} style={{ whiteSpace: "nowrap" }}>{l}</div>)}</div>
          {title && <div style={{ fontSize: 33, color: "rgba(15,37,71,.85)", marginTop: 10 }}>{title}</div>}
          {institution && <>
            <div style={{ width: 50, height: 1.5, background: GOLD, margin: "11px auto" }} />
            {/* Title 26 → 33 px, school 27 → 34 px, tagline 17 → 21, footer 16 → 20 (user, 20 Nov: everything but the name too small) */}
            <div style={{ fontSize: name.includes("\n") && institution.length > 50 ? 31 : 34, lineHeight: 1.2, color: GOLD_DEEP, textWrap: "balance" } as React.CSSProperties}>{institution}</div>
          </>}
        </>}
      </div>
      {/* Footer: text stays inside the 4 mm safe border */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: B + FOOT, paddingBottom: B + 46, boxSizing: "border-box",
        background: "linear-gradient(90deg, #0a2d5e, #12427f 50%, #0a2d5e)", color: "#fff",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", fontSize: 20, lineHeight: 1.25 }}>
        <div>Saturday, 21 November 2026</div><div style={{ color: "#f3dc9e" }}>Cariappa Auditorium, Pangode</div></div>
      {/* Gold frame on the ivory panel, inside the 4 mm safe border */}
      <div style={{ position: "absolute", left: B + 40, right: B + 40, top: B + SKY + RIB + 14, height: H - SKY - RIB - FOOT - 28,
        border: "1px solid rgba(214,172,82,.85)" }} />
    </AbsoluteFill>
  );
};

// Guide overlay for the draft only: dashed lines for the 4 mm safe border and the 7 mm top clearance.
export const HonoureeCRGuides: React.FC<React.ComponentProps<typeof HonoureeCR>> = (p) => (
  <AbsoluteFill><HonoureeCR {...p} />
    <div style={{ position: "absolute", inset: 40, border: "2px dashed rgba(220,40,40,.8)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, borderTop: "2px dashed rgba(220,40,40,.8)" }} />
  </AbsoluteFill>
);

// Print page for one card: 3 mm bleed plus a 6 mm white slug with crop marks at the trim lines (10 px per mm).
export const HonoureeCRPrint: React.FC<React.ComponentProps<typeof HonoureeCR>> = (p) => {
  const S = 60, B = 30, W = 550, H = 870, M = "#000", t = 1.2;
  const mk = (x: number, y: number, w: number, h: number, k: string) => <div key={k} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: M }} />;
  const xs = [S + B, S + B + W], ys = [S + B, S + B + H];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <div style={{ position: "absolute", left: S, top: S, width: W + 2 * B, height: H + 2 * B, overflow: "hidden" }}><HonoureeCR {...p} bleed /></div>
      {xs.map(x => [mk(x - t / 2, 0, t, S - 6, `t${x}`), mk(x - t / 2, S + 2 * B + H + 6, t, S - 6, `b${x}`)])}
      {ys.map(y => [mk(0, y - t / 2, S - 6, t, `l${y}`), mk(S + 2 * B + W + 6, y - t / 2, S - 6, t, `r${y}`)])}
    </AbsoluteFill>
  );
};

// Keychain (round, small, about 35–40 mm), 2026-11-19. Canvas 600 × 600; the design scales to any diameter.
// Front: "Guiding Lights" on two lines inside the glow, date on the rim. Back: OBA logo with the remembrance line on the rim.
// The tagline is left out: at this size it would print about 1 mm tall.
const KeyBase: React.FC<{ children: React.ReactNode; top: string; bottom: string; plain?: boolean }> = ({ children, top, bottom, plain }) => (
  <AbsoluteFill style={{ background: "transparent" }}>
    <svg width={600} height={600} viewBox="0 0 600 600" style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="kbg" cx="50%" cy="46%" r="55%"><stop offset="0%" stopColor="#3b78c0" /><stop offset="55%" stopColor="#174a8c" />
          <stop offset="100%" stopColor="#0a2a58" /></radialGradient>
        <radialGradient id="kglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fffaf0" stopOpacity={0.7} />
          <stop offset="30%" stopColor="#f8ebc8" stopOpacity={0.3} /><stop offset="100%" stopColor="#c9d9ee" stopOpacity={0} /></radialGradient>
        <path id="ktop" d="M 70 300 A 230 230 0 0 1 530 300" />
        <path id="kbot" d="M 58 300 A 242 242 0 0 0 542 300" />
      </defs>
      <circle cx={300} cy={300} r={300} fill="url(#kbg)" />
      <ellipse cx={300} cy={300} rx={230} ry={170} fill="url(#kglow)" />
      <circle cx={300} cy={300} r={280} fill="none" stroke="#d6ac52" strokeWidth={6} />
      {!plain && <circle cx={300} cy={300} r={196} fill="none" stroke="#d6ac52" strokeWidth={2} opacity={0.75} />}
      <text fill="#f3dc9e" fontFamily={text} fontSize={38} letterSpacing={6}>
        <textPath href="#ktop" startOffset="50%" textAnchor="middle">{top}</textPath></text>
      <text fill="#f3dc9e" fontFamily={text} fontSize={38} letterSpacing={6}>
        <textPath href="#kbot" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">{bottom}</textPath></text>
      {!plain && <><circle cx={84} cy={300} r={6} fill="#d6ac52" /><circle cx={516} cy={300} r={6} fill="#d6ac52" /></>}
    </svg>
    <div style={{ position: "absolute", left: 110, top: 110, width: 380, height: 380, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff" }}>{children}</div>
  </AbsoluteFill>
);
export const KeychainFront: React.FC = () => (
  <KeyBase top="SSKZM OBA" bottom="21 · 11 · 2026">
    <div style={{ fontFamily: display, fontSize: 112, lineHeight: 0.98, textShadow: "0 3px 14px rgba(0,20,60,.5)" }}>Guiding<br />Lights</div>
  </KeyBase>
);
export const KeychainBack: React.FC = () => (
  <KeyBase top="" bottom="" plain>
    <div style={{ width: 90, height: 2, background: "#d6ac52", marginBottom: 26 }} />
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 60, lineHeight: 1.12, color: "#fbf3df",
      textShadow: "0 2px 10px rgba(0,20,60,.5)" }}>Celebrating<br />Educators<br />Who Shape<br />Generations</div>
    <div style={{ width: 90, height: 2, background: "#d6ac52", marginTop: 30 }} />
  </KeyBase>
);

// Host button (2026-11-19): 58 mm metal pin-back button, gloss print. Canvas 700 × 700 = 70 mm at 10 px/mm: the
// visible face is the 58 mm circle (r 290); the blue runs on to r 350 for the edge that wraps round the button.
// All text stays inside r 255 (51 mm). `name` takes "\n" for line breaks; `role` is optional; `guides` shows the face edge.
export const HostButton: React.FC<{ name?: string; role?: string; guides?: boolean; ivory?: boolean; label?: string; logo?: boolean; top?: string }> = ({
  name = "Capt(IN)\nKM Breeze Antony", role = "President, SSKZM OBA", guides = false, ivory = false, label = "HOST", logo = false, top = "GUIDING LIGHTS",
}) => {
  // ivory = the alumni version (ivory face, navy name, gold rim) so the blue host buttons stand out from it.
  const c = ivory ? { a: "#fffdf8", b: "#f7efdc", z: "#e8d8b4", ring: "#b8862e", top: "#7a5410", bot: "#0f2547", name: "#0f2547", role: "#7a5410", shadow: "none" }
    : { a: "#3b78c0", b: "#174a8c", z: "#0a2a58", ring: "#d6ac52", top: "#f3dc9e", bot: "#e3b862", name: "#fff", role: "#f3dc9e", shadow: "0 2px 10px rgba(0,20,60,.5)" };
  const lines = name.split("\n");
  const longest = Math.max(...lines.map(l => l.length));
  const fs = Math.max(40, Math.min(80, Math.floor(330 / (longest * 0.58))));
  const small = (l: string) => lines.length > 1 && /^(Capt|Cdr|Sqn Ldr|Wg Cdr|Lt|Col|Maj|Brig|Gp Capt|[(])/.test(l); // ranks and (Retd) print smaller
  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      <svg width={700} height={700} viewBox="0 0 700 700" style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="hbg" cx="50%" cy="47%" r="52%"><stop offset="0%" stopColor={c.a} /><stop offset="55%" stopColor={c.b} />
            <stop offset="100%" stopColor={c.z} /></radialGradient>
          <radialGradient id="hglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fffaf0" stopOpacity={0.55} />
            <stop offset="35%" stopColor="#f8ebc8" stopOpacity={0.22} /><stop offset="100%" stopColor="#c9d9ee" stopOpacity={0} /></radialGradient>
          <path id="htop" d="M 138 350 A 212 212 0 0 1 562 350" />
          <path id="hbot" d="M 130 350 A 220 220 0 0 0 570 350" />
        </defs>
        <circle cx={350} cy={350} r={350} fill="url(#hbg)" />
        {!ivory && <ellipse cx={350} cy={350} rx={220} ry={160} fill="url(#hglow)" />}
        <circle cx={350} cy={350} r={268} fill="none" stroke={c.ring} strokeWidth={7} />
        <text fill={c.top} fontFamily={text} fontSize={top.length > 16 ? 30 : 36} letterSpacing={top.length > 16 ? 3.5 : 7}>
          <textPath href="#htop" startOffset="50%" textAnchor="middle">{top}</textPath></text>
        <text fill={c.bot} fontFamily={text} fontSize={40} fontWeight={700} letterSpacing={label.length > 6 ? 8 : 14}>
          <textPath href="#hbot" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">{label}</textPath></text>
        {guides && <><circle cx={350} cy={350} r={290} fill="none" stroke="#ff3b3b" strokeWidth={2} strokeDasharray="8 6" />
          <circle cx={350} cy={350} r={255} fill="none" stroke="#3bff8a" strokeWidth={1.5} strokeDasharray="4 6" /></>}
      </svg>
      <div style={{ position: "absolute", left: 175, top: 175, width: 350, height: 350, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center", color: c.name, textShadow: c.shadow }}>
        {logo && <Img src={staticFile("oba-logo.png")} style={name ? { width: 104, height: 104, marginBottom: 14 } : { width: 230, height: 230 }} />}
        {lines.map(l => <div key={l} style={{ fontFamily: text, fontWeight: 700, fontSize: small(l) ? Math.round(fs * 0.62) : fs,
          lineHeight: 1.12, whiteSpace: "nowrap" }}>{l}</div>)}
        {role && <div style={{ width: 70, height: 2, background: c.ring, margin: "16px 0 12px" }} />}
        {role && <div style={{ fontFamily: text, fontSize: 30, color: c.role, whiteSpace: "nowrap" }}>{role}</div>}
      </div>
    </AbsoluteFill>
  );
};
