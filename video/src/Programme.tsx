import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";
import { THEMES } from "./Felicitation";

// Programme chart for guests and speakers (2:3, same look as the felicitation card).
// No speaker names until each one has confirmed. Navy for WhatsApp, cream for the PDF / print.

const SIZE = { title: 96, date: 54, body: 32, small: 27 };

// [time, session, details]
// Revised 2026-11-18: panel 11:00, fireside 12:00, keynote 12:30, felicitation block 1:00 – 2:00; tea at registration
const ROWS: [string, string, string[]][] = [
  ["10:00 AM", "Registration, tea and networking", []],
  ["10:30 AM", "Inaugural session", ["Welcome and tribute to NBN Sir", "Special Address: Inspiring the Next Generation to Serve"]],
  ["11:00 AM", "Panel discussion", ["When Answers Are Everywhere, What Should Schools Teach?"]],
  ["12:00 PM", "Fireside chat", ["The Teachers and Experiences That Shape Us"]],
  ["12:30 PM", "Keynote address", ["Leading Schools That Shape Generations"]],
  ["1:00 PM", "Felicitation of educators", ["Group photographs", "Vote of thanks"]],
  ["2:00 PM", "Lunch and networking", []],
];

// Same programme with who speaks (user, 2026-11-19). A detail starting with "@" is a speaker line (upright, not italic).
const ROWS_SPEAKERS: [string, string, string[]][] = [
  ["10:00 AM", "Registration, tea and networking", []],
  ["10:30 AM", "Inaugural session", ["Welcome and tribute to NBN Sir", "@Capt(IN) KM Breeze Antony, President, SSKZM OBA",
    "Special Address: Inspiring the Next Generation to Serve", "@Col Sidharth Karanbir Gurung"]],
  ["11:00 AM", "Panel discussion", ["When Answers Are Everywhere, What Should Schools Teach?",
    "@Dr K Vasuki IAS, Prof Dr Jancy James,", "@Dr TR John and Shri R Abhilash", "@Moderated by Kamal Krishnan PS"]],
  ["12:00 PM", "Fireside chat", ["The Teachers and Experiences That Shape Us", "@Smt Amala Akkineni", "@In conversation with Kamal Krishnan PS"]],
  ["12:30 PM", "Keynote address", ["Leading Schools That Shape Generations", "@Dr B Ashok IAS, Chief Guest"]],
  ["1:00 PM", "Felicitation of educators", ["Group photographs", "Vote of thanks", "@Lt Col Arun Sathyan"]],
  ["2:00 PM", "Lunch and networking", []],
];

const FOOT = 230;

const Card: React.FC<{ theme: keyof typeof THEMES; speakers?: boolean }> = ({ theme, speakers = false }) => {
  const rows = speakers ? ROWS_SPEAKERS : ROWS;
  const T = THEMES[theme];
  const rule = (my: number) => <div style={{ width: 90, height: 2, background: T.rule, margin: `${my}px auto` }} />;
  return (
    <AbsoluteFill style={{ background: T.bg, color: T.ink, textAlign: "center" }}>
      {/* School photo above the footer strip, as on the felicitation card */}
      <Img src={staticFile("school.jpg")} style={{ position: "absolute", left: 0, bottom: FOOT, width: 1080, height: 246, objectFit: "cover", objectPosition: "50% 100%", maxWidth: "none", opacity: T.photo, WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 22%)" }} />
      {/* Warm light behind the portrait */}
      <div style={{ position: "absolute", width: 1100, height: 1100, left: -10, top: -400, borderRadius: "50%", background: `radial-gradient(circle, ${T.glow} 0%, transparent 55%)` }} />

      <AbsoluteFill style={{ alignItems: "center", padding: "32px 30px 0" }}>
        <div style={{ width: 120, height: 120, borderRadius: "50%", overflow: "hidden", border: "4px solid rgba(201,154,60,.85)", boxShadow: `0 0 60px ${T.glow}` }}>
          <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
        </div>
        <div style={{ fontFamily: text, fontSize: SIZE.small, letterSpacing: 1.5, marginTop: 10 }}>In remembrance of NBN Sir</div>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: SIZE.title, lineHeight: 1, marginTop: 12, filter: T.titleShadow }}>Guiding Lights</div>
        <div style={{ fontFamily: text, fontSize: SIZE.body, color: T.accent, marginTop: 12 }}>Celebrating Educators Who Shape Generations</div>

        <div style={{ fontFamily: display, fontWeight: 400, fontSize: SIZE.date, color: T.accent, marginTop: 20 }}>Saturday, 21 November 2026</div>
        <div style={{ fontFamily: text, fontSize: SIZE.body, marginTop: 4 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>

        {rule(24)}
        <div style={{ fontFamily: text, fontWeight: 700, fontSize: SIZE.small, letterSpacing: 6, color: T.muted }}>PROGRAMME</div>
        <div style={{ height: 22 }} />

        {/* Time | session, with a thin gold timeline and a dot at each time; the felicitation,
            the heart of the day, has its title in gold */}
        <div style={{ display: "grid", gridTemplateColumns: "196px auto", columnGap: 0, textAlign: "left", width: "fit-content", margin: "0 auto" }}>
          {rows.map(([time, session, details], i) => (
            <React.Fragment key={time}>
              <div style={{ fontFamily: text, fontSize: SIZE.body, color: T.accent, textAlign: "right", lineHeight: 1.3, paddingRight: 26, whiteSpace: "nowrap" }}>{time}</div>
              <div style={{ position: "relative", lineHeight: 1.3, paddingLeft: 26, paddingBottom: i < rows.length - 1 ? 12 : 0, borderLeft: `2px solid ${T.rule}` }}>
                <div style={{ position: "absolute", left: -8, top: 14, width: 14, height: 14, borderRadius: "50%", background: T.rule }} />
                <div style={{ fontFamily: text, fontSize: SIZE.body, color: session.startsWith("Felicitation") ? T.accent : T.ink }}>{session}</div>
                {details.map((d) => d.startsWith("@")
                  ? <div key={d} style={{ fontFamily: text, fontSize: SIZE.small, color: T.ink, marginTop: 1 }}>{d.slice(1)}</div>
                  : <div key={d} style={{ fontFamily: text, fontStyle: "italic", fontSize: SIZE.small, color: T.muted, marginTop: 2 }}>{d}</div>)}
              </div>
            </React.Fragment>
          ))}
          {/* MC: a plain detail line under the last row, styled like "Vote of thanks" (user, 2026-11-18) */}
          <div />
          <div style={{ fontFamily: text, fontStyle: "italic", fontSize: SIZE.small, color: T.muted, lineHeight: 1.3, paddingLeft: 28, marginTop: 14 }}>Master of Ceremonies: Col Pramod M</div>
        </div>
      </AbsoluteFill>

      {/* Footer strip: logo above the initiative line, centred */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: FOOT, background: T.foot, borderTop: `2px solid ${T.rule}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile("oba-logo.png")} style={{ width: 78, height: 78 }} />
        <div style={{ fontFamily: text, fontSize: 24, color: T.muted, marginTop: 6 }}>An initiative by alumni of</div>
        <div style={{ fontFamily: display, fontWeight: 400, fontSize: 38, marginTop: 2 }}>Sainik School Kazhakootam</div>
        <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 24, color: T.accent, marginTop: 6 }}>Supported by the 1991 Batch</div>
      </div>
    </AbsoluteFill>
  );
};

export const Programme: React.FC = () => <Card theme="navy" />;
export const ProgrammeCream: React.FC = () => <Card theme="cream" />;
export const ProgrammeSpeakers: React.FC = () => <Card theme="navy" speakers />;
export const ProgrammeSpeakersCream: React.FC = () => <Card theme="cream" speakers />;
