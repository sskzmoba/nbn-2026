import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { loadFont as loadDeva } from "@remotion/google-fonts/TiroDevanagariSanskrit";
import { C, FPS, s, clamp, ease, fade, wipe, display, text } from "./GuidingLights";

// 30.5 s widescreen (1920 × 1080) invocation for the auditorium screen (20 Nov 2026):
// the prayer film's chant and timings, laid out for 16:9, ending on the Guiding Lights title with a fade to black.
const deva = loadDeva().fontFamily;
export const INVOCATION_FRAMES = Math.round(30.5 * FPS);

const LINES = [
  { at: 1.1, deva: "असतो मा सद्गमय ।", iast: "asato mā sad gamaya", en: "Lead me from the unreal to the real" },
  { at: 7.35, deva: "तमसो मा ज्योतिर्गमय ।", iast: "tamaso mā jyotir gamaya", en: "Lead me from darkness to light", lit: true },
  { at: 13.85, deva: "मृत्योर्मा अमृतं गमय ॥", iast: "mṛtyor mā amṛtaṃ gamaya", en: "Lead me from death to immortality" },
];

const Prayer: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = fade(frame, 0, 20.4, 0.01, 1.0);
  const glow = interpolate(frame, [0, s(19)], [0.25, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ opacity: scene, alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: 2000, height: 2000, left: -40, top: -460, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,196,102,.28) 0%, rgba(255,170,60,.09) 26%, transparent 55%)", transform: `scale(${glow})`, opacity: glow }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 34, textAlign: "center" }}>
        {LINES.map((l, i) => {
          const o = interpolate(frame, [s(l.at - 0.2), s(l.at + 0.7)], [0, 1], clamp);
          const y = interpolate(frame, [s(l.at - 0.2), s(l.at + 0.9)], [20, 0], { ...clamp, easing: Easing.out(Easing.quad) });
          const next = LINES[i + 1];
          const dim = next && !l.lit ? interpolate(frame, [s(next.at), s(next.at + 1)], [1, 0.55], clamp) : 1;
          const shine = l.lit ? interpolate(frame, [s(l.at), s(l.at + 2.5)], [0, 1], clamp) : 0;
          return (
            <div key={l.iast} style={{ opacity: o * dim, transform: `translateY(${y}px)` }}>
              <div style={{ fontFamily: deva, fontSize: 86, lineHeight: 1.35, color: l.lit ? C.gold : C.cream, textShadow: l.lit ? `0 0 ${46 * shine}px rgba(255,190,90,${0.75 * shine})` : "none" }}>{l.deva}</div>
              <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 38, color: C.cream, opacity: 0.85 }}>{l.iast}</div>
              <div style={{ fontFamily: text, fontSize: 32, letterSpacing: 1, color: C.muted, marginTop: 4 }}>{l.en}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Portrait on the left, words on the right
const Remembrance: React.FC = () => {
  const frame = useCurrentFrame();
  const o = fade(frame, 19.8, 25.9, 1.4, 0.8);
  const zoom = interpolate(frame, [s(19.8), s(25.9)], [1, 1.07], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 110 }}>
      <div style={{ position: "absolute", width: 1500, height: 1500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,196,102,.24) 0%, transparent 55%)", left: -60, top: -210 }} />
      <div style={{ position: "relative", width: 560, height: 560, borderRadius: "50%", overflow: "hidden", border: `6px solid rgba(255,211,138,.75)`, boxShadow: "0 0 120px rgba(255,190,90,.35)", flexShrink: 0 }}>
        <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)", transform: `scale(${zoom})` }} />
      </div>
      <div style={{ position: "relative", color: C.cream }}>
        <div style={{ fontFamily: text, fontSize: 44, letterSpacing: 4 }}>In remembrance of</div>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 132, color: C.gold, letterSpacing: 2, margin: "6px 0 10px" }}>NBN Sir</div>
        <div style={{ fontFamily: text, fontSize: 40, color: C.muted, letterSpacing: 2 }}>Sainik School Kazhakootam</div>
      </div>
    </AbsoluteFill>
  );
};

// School building across the full width, slow pan
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [s(25.3), s(26.6)], [0, 1], clamp);
  const x = interpolate(frame, [s(25.3), s(30.5)], [-40, -300], clamp);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Img src={staticFile("school.jpg")} style={{ position: "absolute", height: 1080, width: 2266, left: x, top: 0, maxWidth: "none" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,24,48,.90) 0%, rgba(11,24,48,.72) 45%, rgba(11,24,48,.70) 70%, rgba(5,7,13,.92) 100%)" }} />
    </AbsoluteFill>
  );
};

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [s(25.6), s(26.8)], [0, 1], clamp);
  const sweep = interpolate(frame, [s(25.8), s(28.2)], [-60, 160], clamp);
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", marginTop: -40 }}>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 200, lineHeight: 1, backgroundImage: `linear-gradient(100deg, ${C.cream} ${sweep - 30}%, #fff6dc ${sweep - 8}%, ${C.gold} ${sweep}%, #fff6dc ${sweep + 8}%, ${C.cream} ${sweep + 30}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 30px rgba(255,200,110,.35))" }}>
          Guiding Lights
        </div>
        <div style={{ fontFamily: text, fontWeight: 400, fontSize: 54, color: C.gold, marginTop: 30 }}>
          <div style={wipe(frame, 26.9, 1.6)}>Celebrating Educators Who Shape Generations</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Fade everything to black over the last 1.5 s
const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [s(29.0), s(30.5)], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000", opacity: o }} />;
};

export const InvocationWide: React.FC = () => (
  <AbsoluteFill style={{ background: C.night }}>
    <Audio src={staticFile("soundtrack.wav")} volume={(f) => interpolate(f, [s(28.5), s(30.5)], [1, 0], clamp)} />
    <Prayer />
    <Remembrance />
    <Backdrop />
    <Title />
    <Outro />
  </AbsoluteFill>
);
