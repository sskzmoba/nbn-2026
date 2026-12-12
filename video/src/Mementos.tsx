import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";
import { THEMES } from "./Felicitation";

// Mementos and certificate (mockups, 2026-11-10).
//   MementoPrincipal – crystal award CT-CR-015 (handshake, 7 × 3 in), engraved, same for every principal
//   MementoGuest     – crystal frame CT-CR-026 (10 × 7 in), printed black panel, one per guest
//   Certificate      – A4 landscape certificate for each principal (name and school filled in per person)
// The mementos are drawn over the vendor's product photos (public/mementos/, from _source/artwork/vendor/)
// for review only: the vendor makes the final artwork from the text and the OBA logo.

// ---------- Principal: crystal CT-CR-015 ----------
// Product photo crop (orig 1080×1352): x 200–500, y 790–1330, shown at 3×.
const K = 3, CX = 200, CY = 806;
const px = (x: number) => (x - CX) * K, py = (y: number) => (y - CY) * K;
// Front face of the column (orig coordinates), tapering towards the base
const FACE = [[315, 957], [388, 957], [378, 1176], [323, 1176]].map(([x, y]) => `${px(x)}px ${py(y)}px`).join(",");

const etch: React.CSSProperties = { color: "rgba(255,250,240,.88)", textShadow: "0 0 6px rgba(255,255,255,.35)", fontFamily: text };

// Name and school engraved for each principal (user, 2026-11-10); the example is a real invitee.
// base: remembrance line moved to the base with the alumni line (option, 2026-11-18)
// uv (2026-11-19): colour UV print instead of engraving: navy text and deep gold title and rules, each over a
// white underbase (so colours are solid on clear crystal), OBA logo in full colour. title = [TITLE] line.
const NAVY = "#0f2547", UVGOLD = "#9a6b1c";
export const MementoPrincipal: React.FC<{ name?: string; title?: string; school?: string; place?: string; base?: boolean; uv?: boolean }> = ({ name = "Fr. Salvin Augustine", title = "", school = "Loyola School", place = "Trivandrum", base = false, uv = false }) => {
  const ink = (c: string): React.CSSProperties => uv ? { color: c, textShadow: "none" } : {};
  const photo = staticFile("mementos/ct-cr-014-015-crystal.jpg");
  const imgStyle: React.CSSProperties = { position: "absolute", left: -CX * K, top: -CY * K, width: 1080 * K, height: 1352 * K };
  const rule = <div style={{ width: 60, height: uv ? 2 : 1.5, background: uv ? UVGOLD : "rgba(255,250,240,.7)", margin: "26px auto" }} />;
  const e = uv ? { ...etch, ...ink(NAVY) } : etch;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={photo} style={imgStyle} />
      {/* Remove the sample engraving: blurred copy of the photo inside the column face */}
      <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${FACE})` }}>
        <Img src={photo} style={{ ...imgStyle, filter: "blur(16px)" }} />
        {/* UV: white ink printed as a frosted panel on the column face, so navy and gold read on any background */}
        {uv && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(252,249,242,.93), rgba(246,241,230,.9))" }} />}
      </div>
      {/* Engraving */}
      <div style={{ position: "absolute", left: px(314), width: px(389) - px(314), top: py(978), textAlign: "center", ...e }}>
        <Img src={staticFile("oba-logo.png")} style={uv ? { width: 90, height: 90 } : { width: 90, height: 90, filter: "grayscale(1) contrast(1.4) brightness(1.3)", mixBlendMode: "screen", opacity: 0.85 }} />
        <div style={{ fontFamily: display, fontSize: 31, letterSpacing: 1.5, lineHeight: 1.05, marginTop: 14, ...ink(UVGOLD) }}>GUIDING<br />LIGHTS</div>
        <div style={{ fontSize: 14.5, fontStyle: "italic", lineHeight: 1.3, marginTop: 9 }}>Celebrating Educators<br />Who Shape Generations</div>
        {rule}
        <div style={{ fontFamily: display, fontSize: uv ? 19 : 21, lineHeight: 1.15, ...(uv ? ink(NAVY) : { color: "rgba(255,252,246,.95)" }) }}>{name}</div>
        {title && <div style={{ fontSize: 14.5, marginTop: 6 }}>{title}</div>}
        {/* Former teachers (2026-11-18): school may be "" (no line), or e.g. "Former Teacher" with place "Sainik School Kazhakootam" */}
        {(school || place) && <div style={{ fontSize: 14, lineHeight: 1.35, marginTop: 7 }}>{school}{school && place && <br />}{place}</div>}
        <div style={{ fontSize: 13.5, lineHeight: 1.4, marginTop: 20 }}>in recognition of your<br />leadership and<br />contribution to education</div>
        {rule}
        {!base && <div style={{ fontSize: 14, lineHeight: 1.4, marginBottom: 14 }}>In remembrance of<br />NBN Sir</div>}
        <div style={{ fontSize: 14, letterSpacing: .5 }}>21 November 2026</div>
      </div>
      {/* Base, front edge */}
      <div style={{ position: "absolute", left: px(270), width: px(430) - px(270), top: py(base ? 1208 : 1222), textAlign: "center", ...etch, ...(uv ? { color: "#d9ad4f", textShadow: "none", fontWeight: 600 } : {}), fontSize: 14, letterSpacing: 1, lineHeight: 1.5 }}>
        {base && <>In remembrance of NBN Sir<br /></>}Alumni of Sainik School Kazhakootam
      </div>
    </AbsoluteFill>
  );
};

// ---------- Guest: crystal frame CT-CR-026 ----------
// Product photo crop (orig 1050×650): x 160–580, y 40–580, shown at 3×. Black panel inside the
// silver rule: orig x 220–452, y 144–486.
const G = 3, GX = 160, GY = 52;
const gx = (x: number) => (x - GX) * G, gy = (y: number) => (y - GY) * G;

const silver = "#e9e4da", goldBright = "#e3bd72";

// uv (2026-11-19): UV print on the black panel: gold as printed ink (flat, no shine), white for text.
export const MementoGuest: React.FC<{ name?: string; uv?: boolean }> = ({ name = "Dr B Ashok IAS", uv = false }) => {
  const gold = uv ? "#c99a3c" : goldBright;
  const photo = staticFile("mementos/ct-cr-026-plaque.jpg");
  const rule = (w = 80) => <div style={{ width: w, height: 1.5, background: gold, margin: "0 auto", opacity: .8 }} />;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={photo} style={{ position: "absolute", left: -GX * G, top: -GY * G, width: 1050 * G, height: 650 * G }} />
      <div style={{
        position: "absolute", left: gx(219), top: gy(143), width: gx(453) - gx(219), height: gy(487) - gy(143),
        background: "radial-gradient(ellipse at 50% 35%, #2a1c1f 0%, #1a1214 55%, #120c0e 100%)",
        color: silver, textAlign: "center", fontFamily: text, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "70px 0 52px",
      }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 140, height: 140 }} />
        <div style={{ fontFamily: display, fontSize: 70, color: gold, lineHeight: 1 }}>Guiding Lights</div>
        <div style={{ fontSize: 20, fontStyle: "italic", marginTop: 10 }}>Celebrating Educators Who Shape Generations</div>
        {rule()}
        <div style={{ fontSize: 21, letterSpacing: 1 }}>With gratitude to</div>
        <div style={{ fontFamily: display, fontSize: 50, color: "#fff", marginTop: 12, lineHeight: 1.1 }}>{name}</div>
        <div style={{ fontSize: 21, lineHeight: 1.45, marginTop: 14 }}>for gracing the occasion with your presence<br />and for your valued contribution<br />to this celebration of educators</div>
        {rule()}
        <div style={{ fontSize: 20, lineHeight: 1.45 }}>In remembrance of NBN Sir<br /><span style={{ fontSize: 17, opacity: .85 }}>N Balakrishnan Nair (1929 – 2016)</span></div>
        <div style={{ fontSize: 19, lineHeight: 1.45, marginTop: 0 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram<br />Saturday, 21 November 2026</div>
        <div style={{ fontSize: 17, letterSpacing: 1, opacity: .85 }}>An initiative by alumni of Sainik School Kazhakootam</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Certificate for principals (A4 landscape, 297 × 210 mm at 150 dpi) ----------
// Revised 2026-11-10: everything on one centre line. OBA logo at the top (the issuer); NBN Sir's
// portrait as a medallion between the two signatures, where a seal usually sits, with the remembrance
// line under it. Two backgrounds:
//   school – the main building as a faded, warm band along the foot of the page, fading upwards
//   plain  – cream only (cheapest to print, safe on any printer)
const T = THEMES.cream;

const Corner: React.FC<{ x: "left" | "right"; y: "top" | "bottom" }> = ({ x, y }) => (
  <div style={{ position: "absolute", [x]: 58, [y]: 58, width: 46, height: 46,
    [`border${y === "top" ? "Top" : "Bottom"}`]: `3px solid ${T.rule}`, [`border${x === "left" ? "Left" : "Right"}`]: `3px solid ${T.rule}` }}>
    <div style={{ position: "absolute", [x]: 10, [y]: 10, width: 9, height: 9, background: T.rule, transform: "rotate(45deg)" }} />
  </div>
);

const Ornament: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
    <div style={{ width: w, height: 1.5, background: T.rule }} />
    <div style={{ width: 10, height: 10, background: T.rule, transform: "rotate(45deg)" }} />
    <div style={{ width: w, height: 1.5, background: T.rule }} />
  </div>
);

// Backgrounds (2026-11-10, for professional glossy printing): sky – blue over the whole page, deeper at
// the top; meadow – the same sky above, soft green from the lawn of the photo downwards.
const BG = {
  cream: "#fffcf5",
  sky: "linear-gradient(180deg, #a9cdee 0%, #c3ddf4 28%, #d6e8f7 55%, #cfe3f5 100%)",
  meadow: "linear-gradient(180deg, #a9cdee 0%, #c3ddf4 28%, #d9eaf6 54%, #e4efe6 66%, #cde4c0 76%, #b9d8a6 100%)",
};
type Bg = keyof typeof BG;
// Revision 4 (design review, 2026-11-10): a soft pool of light behind the middle instead of a strong glow
// on each letter (which prints fuzzy); deeper gold for the heading; larger navy name; the felicitation
// details smaller than the recognition line; signature lines in navy. Example name: a real invitee.
const CertificateBase: React.FC<{ school: boolean; bg?: Bg; bare?: boolean; name?: string; school_?: string; place?: string }> = ({ school, bg = "cream", bare = false, name = "Fr. Salvin Augustine", school_ = "Loyola School", place = "Trivandrum" }) => {
  const sky = bg !== "cream";
  const halo = sky ? "0 0 6px rgba(255,255,255,.55)" : "0 0 6px #fffcf5";
  const heading = sky ? "#77510f" : T.accent;
  const sign = (role: string) => (
    <div style={{ width: 470, textAlign: "center" }}>
      <div style={{ height: 1.5, background: T.ink, opacity: .55, marginBottom: 12 }} />
      <div style={{ fontSize: 26 }}>[Name]</div>
      <div style={{ fontSize: 21, opacity: .82, marginTop: 4 }}>{role}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: BG[bg], color: T.ink, fontFamily: text, textAlign: "center" }}>
      <div style={{ position: "absolute", width: 1500, height: 1000, left: 127, top: -380, borderRadius: "50%", background: `radial-gradient(ellipse, ${T.glow} 0%, transparent 62%)` }} />
      {school && (
        <Img src={staticFile("school.jpg")} style={{
          // Behind the middle of the page, clear of the medallion (2026-11-10)
          position: "absolute", left: 47, top: 300, width: 1660, height: 600, objectFit: "cover", objectPosition: "50% 85%",
          opacity: sky ? .3 : .17, filter: sky ? "grayscale(.2) contrast(.95)" : "grayscale(.5) sepia(.5) contrast(.95)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 42%, #000 82%, transparent 100%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 42%, #000 82%, transparent 100%)",
        }} />
      )}
      {/* Soft light behind the text */}
      {sky && <div style={{ position: "absolute", left: 127, top: 330, width: 1500, height: 700, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,.82) 0%, rgba(255,255,255,.62) 42%, rgba(255,255,255,0) 72%)" }} />}
      {sky && <div style={{ position: "absolute", left: 427, top: -40, width: 900, height: 420, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 68%)" }} />}
      <div style={{ position: "absolute", inset: 34, border: `3px solid ${T.rule}` }} />
      <div style={{ position: "absolute", inset: 46, border: `1px solid ${T.rule}` }} />
      <Corner x="left" y="top" /><Corner x="right" y="top" /><Corner x="left" y="bottom" /><Corner x="right" y="bottom" />

      {!bare && <>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 76, textShadow: halo }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 108, height: 108 }} />
        <div style={{ fontFamily: display, fontSize: 80, lineHeight: 1, marginTop: 14 }}>Guiding Lights</div>
        <div style={{ fontSize: 27, fontStyle: "italic", color: T.accent, marginTop: 8 }}>Celebrating Educators Who Shape Generations</div>
        <div style={{ marginTop: 26 }}><Ornament /></div>

        <div style={{ fontFamily: display, fontSize: 50, letterSpacing: 7, marginTop: 30, color: heading }}>CERTIFICATE OF RECOGNITION</div>
        <div style={{ fontSize: 28, marginTop: 26 }}>This certificate is presented to</div>
        <div style={{ fontFamily: display, fontSize: 76, marginTop: 10, lineHeight: 1.1 }}>{name}</div>
        <div style={{ width: 760, height: 1.5, background: T.rule, marginTop: 6 }} />
        <div style={{ fontSize: 28, marginTop: 14 }}>Principal, {school_}, {place}</div>
        <div style={{ fontSize: 29, marginTop: 26 }}>in recognition of exemplary leadership, dedication and invaluable contribution to education.</div>
        <div style={{ fontSize: 23, opacity: .8, marginTop: 16, letterSpacing: .3 }}>Felicitated at Guiding Lights, Cariappa Auditorium, Pangode, Thiruvananthapuram, on Saturday, 21 November 2026.</div>
      </AbsoluteFill>

      {/* Signatures with the NBN Sir medallion between them */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 112, textShadow: halo, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 90 }}>
        {sign("President, SSKZM Old Boys Association")}
        <div style={{ width: 240, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 138, height: 138, borderRadius: "50%", padding: 5, background: `linear-gradient(135deg, #e7c77e, ${T.rule} 50%, #a87b2c)`, boxShadow: "0 4px 14px rgba(80,55,10,.25)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: "3px solid #fffcf5" }}>
              <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
            </div>
          </div>
          <div style={{ fontSize: 20, marginTop: 10, lineHeight: 1.3 }}>In remembrance of<br />NBN Sir</div>
        </div>
        {sign("Convener, Guiding Lights")}
      </div>
      <div style={{ position: "absolute", bottom: 66, left: 0, right: 0, fontSize: 19, color: T.ink, opacity: .8, letterSpacing: 1, textShadow: halo }}>An initiative by alumni of Sainik School Kazhakootam</div>
      </>}
    </AbsoluteFill>
  );
};

// For Canva (2026-11-10): the sky certificate with no text, logo or portrait, and the NBN Sir medallion
// on a transparent background, so the text can be set in Canva.
export const CertificateSkyBackground: React.FC = () => <CertificateBase school bg="sky" bare />;
export const Medallion: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 276, height: 276, borderRadius: "50%", padding: 10, background: `linear-gradient(135deg, #e7c77e, ${T.rule} 50%, #a87b2c)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: "6px solid #fffcf5" }}>
        <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
      </div>
    </div>
  </AbsoluteFill>
);

export const Certificate: React.FC = () => <CertificateBase school />;
export const CertificateSky: React.FC = () => <CertificateBase school bg="sky" />;
export const CertificateMeadow: React.FC = () => <CertificateBase school bg="meadow" />;
export const CertificatePlain: React.FC = () => <CertificateBase school={false} />;

// ---------- Certificate, refined type system (2026-11-10) ----------
// One family (Libre Caslon), two styles: Display for the two names that matter (the event and the
// principal), Text for everything else. Four sizes only; italic only for the tagline; capitals only for
// the heading. Navy for text, one gold (#77510f) for the heading and tagline, light gold for the lines.
// Spacing on a 12 px step. Drawn over the text-free sky background.
// Revision (2026-11-10): larger sizes, body on two lines, less empty space
const TY = { d1: 92, d2: 72, t1: 34, t2: 26 };
const GOLD = "#77510f";

export const CertificateRefined: React.FC<{ name?: string; school_?: string; place?: string }> = ({ name = "Fr. Salvin Augustine", school_ = "Loyola School", place = "Trivandrum" }) => {
  const halo = "0 0 5px rgba(255,255,255,.5)";
  const line = (w: number) => <div style={{ width: w, height: 1.5, background: T.rule }} />;
  const sign = (role: string) => (
    <div style={{ width: 500 }}>
      <div style={{ height: 1.5, background: T.ink, opacity: .5, marginBottom: 12 }} />
      <div style={{ fontSize: TY.t1 }}>[Name]</div>
      <div style={{ fontSize: TY.t2, marginTop: 4, opacity: .85 }}>{role}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <CertificateBase school bg="sky" bare />
      <AbsoluteFill style={{ color: T.ink, fontFamily: text, textAlign: "center", alignItems: "center", paddingTop: 66, textShadow: halo }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 104, height: 104 }} />
        <div style={{ fontFamily: display, fontSize: TY.d2, lineHeight: 1, marginTop: 18 }}>Guiding Lights</div>
        <div style={{ fontSize: TY.t2, fontStyle: "italic", color: GOLD, marginTop: 12 }}>Celebrating Educators Who Shape Generations</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 26 }}>
          {line(110)}<div style={{ width: 9, height: 9, background: T.rule, transform: "rotate(45deg)" }} />{line(110)}
        </div>
        <div style={{ fontSize: TY.t1, letterSpacing: 9, color: GOLD, marginTop: 24 }}>CERTIFICATE OF RECOGNITION</div>
        <div style={{ fontSize: TY.t1, marginTop: 30 }}>This certificate is presented to</div>
        <div style={{ fontFamily: display, fontSize: TY.d1, lineHeight: 1.1, marginTop: 6 }}>{name}</div>
        <div style={{ marginTop: 6 }}>{line(780)}</div>
        <div style={{ fontSize: TY.t1, marginTop: 12 }}>Principal, {school_}, {place}</div>
        <div style={{ fontSize: TY.t1, lineHeight: 1.4, marginTop: 24 }}>in recognition of exemplary leadership, dedication<br />and invaluable contribution to education.</div>
        <div style={{ fontSize: TY.t2, lineHeight: 1.4, marginTop: 14, opacity: .85 }}>Felicitated at Guiding Lights, Cariappa Auditorium, Pangode, Thiruvananthapuram,<br />on Saturday, 21 November 2026.</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 122, color: T.ink, fontFamily: text, textAlign: "center", textShadow: halo, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 60 }}>
        {sign("President, SSKZM Old Boys Association")}
        <div style={{ width: 240, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 124, height: 124, borderRadius: "50%", padding: 5, background: `linear-gradient(135deg, #e7c77e, ${T.rule} 50%, #a87b2c)`, boxShadow: "0 4px 14px rgba(40,60,90,.22)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: "3px solid #fffcf5" }}>
              <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
            </div>
          </div>
          <div style={{ fontSize: TY.t2, marginTop: 12, lineHeight: 1.3 }}>In remembrance of<br />NBN Sir</div>
        </div>
        {sign("Convener, Guiding Lights")}
      </div>
      <div style={{ position: "absolute", bottom: 64, left: 0, right: 0, color: T.ink, fontFamily: text, textAlign: "center", fontSize: TY.t2, opacity: .8, textShadow: halo }}>An initiative by alumni of Sainik School Kazhakootam</div>
    </AbsoluteFill>
  );
};
