import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";
import { THEMES } from "./Felicitation";

// Square pictures for the WhatsApp group icon and status (2026-11-06). WhatsApp crops a group icon to a
// circle, so all text stays inside the circle. No guest names or photos: the guest list may change.

const Portrait: React.FC<{ size: number; glow: string }> = ({ size, glow }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: "7px solid rgba(201,154,60,.9)", boxShadow: `0 0 90px ${glow}` }}>
    <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
  </div>
);

// Version 1: NBN Sir's portrait on navy
export const GroupPortrait: React.FC = () => {
  const T = THEMES.navy;
  return (
    <AbsoluteFill style={{ background: T.bg, color: T.ink, textAlign: "center", alignItems: "center" }}>
      <div style={{ position: "absolute", width: 1200, height: 1200, left: -60, top: -320, borderRadius: "50%", background: `radial-gradient(circle, ${T.glow} 0%, transparent 58%)` }} />
      <div style={{ marginTop: 140, position: "relative" }}><Portrait size={410} glow={T.glow} /></div>
      <div style={{ fontFamily: text, fontSize: 36, letterSpacing: 1.5, marginTop: 24, position: "relative" }}>In remembrance of NBN Sir</div>
      <div style={{ fontFamily: display, fontSize: 142, lineHeight: 1, marginTop: 12, color: T.ink, filter: T.titleShadow, position: "relative" }}>Guiding Lights</div>
      <div style={{ width: 120, height: 3, background: T.rule, marginTop: 44, position: "relative" }} />
      <div style={{ fontFamily: display, fontSize: 56, color: T.accent, marginTop: 20, position: "relative" }}>21 November 2026</div>
    </AbsoluteFill>
  );
};

// Version 2: the school building on cream
export const GroupSchool: React.FC = () => {
  const T = THEMES.cream;
  return (
    <AbsoluteFill style={{ background: T.bg, color: T.ink, textAlign: "center", alignItems: "center" }}>
      <div style={{ fontFamily: text, fontSize: 36, letterSpacing: 1.5, marginTop: 140 }}>In remembrance of NBN Sir</div>
      <div style={{ fontFamily: display, fontSize: 156, lineHeight: 1, marginTop: 14 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 40, color: T.accent, marginTop: 30 }}>Celebrating Educators Who Shape Generations</div>
      <Img src={staticFile("school.jpg")} style={{ width: 1080, height: 330, objectFit: "cover", objectPosition: "50% 95%", maxWidth: "none", marginTop: 40, borderTop: `4px solid ${T.rule}`, borderBottom: `4px solid ${T.rule}`, filter: "saturate(.85) sepia(.1)" }} />
      <div style={{ fontFamily: display, fontSize: 60, color: T.accent, marginTop: 36 }}>21 November 2026</div>
    </AbsoluteFill>
  );
};

// Header image for the alumni and teachers registration form (Google Forms, 1600×400, 2026-11-12)
export const FormHeader: React.FC<{ bottom?: string }> = ({ bottom = "Saturday, 21 November 2026 · Pangode" }) => {
  const T = THEMES.navy;
  return (
    <AbsoluteFill style={{ background: T.bg, color: T.ink }}>
      <Img src={staticFile("school.jpg")} style={{ position: "absolute", right: 0, top: 0, width: 640, height: 400, objectFit: "cover", objectPosition: "50% 90%", maxWidth: "none", filter: "saturate(.85)" }} />
      <div style={{ position: "absolute", left: 960, top: 0, width: 220, height: 400, background: "linear-gradient(90deg, #0b1830 0%, rgba(11,24,48,.75) 40%, rgba(11,24,48,0) 100%)" }} />
      <div style={{ position: "absolute", left: 64, top: 100, width: 200, height: 200, borderRadius: "50%", background: "#fff", border: "4px solid rgba(201,154,60,.9)", boxShadow: "0 0 34px 8px rgba(255,196,102,.38), 0 0 90px 24px rgba(255,196,102,.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 168, height: 168, objectFit: "contain" }} />
      </div>
      <div style={{ position: "absolute", left: 300, top: 0, height: 400, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: text, fontSize: 28, letterSpacing: 1.5 }}>In remembrance of NBN Sir</div>
        <div style={{ fontFamily: display, fontSize: 96, lineHeight: 1.05, marginTop: 8, filter: T.titleShadow }}>Guiding Lights</div>
        <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 30, color: T.accent, marginTop: 10 }}>Celebrating Educators Who Shape Generations</div>
        <div style={{ width: 90, height: 3, background: T.rule, marginTop: 22 }} />
        <div style={{ fontFamily: text, fontSize: 28, marginTop: 18 }}>{bottom}</div>
      </div>
    </AbsoluteFill>
  );
};
