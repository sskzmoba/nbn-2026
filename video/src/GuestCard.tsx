import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";

// Printed invitation card for the Chief Guest and Guests of Honour (2026-11-15), handed over with the
// signed letter. DL shape (99 × 210 mm), printed on both sides:
//   front – the invitation in navy and gold on ivory (plain typographic, see GuestCardFront)
//   back  – the programme on ivory, the guest's own session marked in gold
// One palette only: navy, gold, ivory. No guest photos, no school photo.

const NAVY = "#0f2547", GOLD = "#c99a3c", GOLD_LIGHT = "#e8c376", GOLD_DARK = "#8a6116", IVORY = "#fbf7ee", WHITE = "#fdf8ec";

type Key = "keynote" | "panel" | "fireside";
type Props = { name: string; title: string; role: string[]; mine: Key };

// [time, session, speakers, key]
const PROGRAMME: [string, string, string | null, Key | null][] = [
  ["10:00 AM", "Arrival and registration", null, null],
  ["10:30 AM", "Welcome and tribute to NBN Sir", "Capt(IN) KM Breeze Antony, President, SSKZM OBA", null],
  ["10:45 AM", "Special Address: Inspiring the Next Generation to Serve", "Col Sidharth Karanbir Gurung, Deputy Commander, 91 Infantry Brigade", null],
  ["11:00 AM", "Fireside Chat: The Teachers and Experiences That Shape Us", "Smt Amala Akkineni, with Kamal Krishnan PS", "fireside"],
  ["11:30 AM", "Tea break", null, null],
  ["11:45 AM", "Panel Discussion: When Answers Are Everywhere, What Should Schools Teach?", "Dr K Vasuki IAS, Prof Dr Jancy James, Dr TR John and R Abhilash", "panel"],
  ["12:45 PM", "Keynote Address: Leading Schools That Shape Generations", "Dr B Ashok IAS", "keynote"],
  ["1:15 PM", "Felicitation of school principals", null, null],
  ["1:45 PM", "Vote of thanks and group photographs", "Lt Col Arun Sathyan", null],
  ["2:00 PM", "Lunch", null, null],
];

const rule = (w: number, c = GOLD) => <div style={{ width: w, height: 2, background: c }} />;

const Logo: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: IVORY, border: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Img src={staticFile("oba-logo.png")} style={{ width: size - 14, height: size - 14 }} />
  </div>
);

// Front (final, 2026-11-15): plain typographic card on ivory, matching the back. Chosen over the Gemini
// lighthouse versions after a design review: classic and formal for senior officials, prints sharply, no AI art.
// The lighthouse art is kept for mood pieces (WhatsApp, stage, website): _source/artwork/card-bg-gemini-*.webp.
export const GuestCardFront: React.FC<Props> = ({ name, title, role }) => (
  <AbsoluteFill style={{ background: IVORY, color: NAVY, textAlign: "center" }}>
    {/* Fine double gold border */}
    <div style={{ position: "absolute", inset: 34, border: `3px solid ${GOLD}`, borderRadius: 4 }} />
    <div style={{ position: "absolute", inset: 48, border: `1px solid ${GOLD}`, borderRadius: 2 }} />

    <AbsoluteFill style={{ alignItems: "center", padding: "190px 90px 0" }}>
      <Img src={staticFile("oba-logo.png")} style={{ width: 140, height: 140 }} />
      <div style={{ fontFamily: text, fontSize: 32, lineHeight: 1.5, marginTop: 52 }}>The Sainik School Kazhakootam<br />Old Boys Association</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 32, color: GOLD_DARK, marginTop: 8 }}>cordially invites</div>

      <div style={{ fontFamily: display, fontSize: 76, color: GOLD_DARK, lineHeight: 1.1, marginTop: 84 }}>{name}</div>
      <div style={{ fontFamily: text, fontSize: 32, marginTop: 36 }}>to grace</div>

      <div style={{ fontFamily: display, fontSize: 124, lineHeight: 1, marginTop: 52 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 33, color: GOLD_DARK, marginTop: 20 }}>Celebrating Educators Who Shape Generations</div>
      <div style={{ fontFamily: text, fontSize: 27, marginTop: 14 }}>In remembrance of NBN Sir</div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 96 }}>
        {rule(70)}<div style={{ width: 10, height: 10, background: GOLD, transform: "rotate(45deg)" }} />{rule(70)}
      </div>

      <div style={{ fontFamily: display, fontSize: 56, color: GOLD_DARK, lineHeight: 1.1, marginTop: 92 }}>as {title}</div>
      <div style={{ fontFamily: text, fontSize: 33, lineHeight: 1.5, marginTop: 18 }}>{role.map(r => <div key={r}>{r}</div>)}</div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 96 }}>
        {rule(70)}<div style={{ width: 10, height: 10, background: GOLD, transform: "rotate(45deg)" }} />{rule(70)}
      </div>

      <div style={{ fontFamily: display, fontSize: 54, lineHeight: 1.1, marginTop: 92 }}>Saturday, 21 November 2026</div>
      <div style={{ fontFamily: text, fontSize: 33, marginTop: 16 }}>10:00 AM – 3:00 PM</div>
      <div style={{ fontFamily: text, fontSize: 33, marginTop: 6 }}>Cariappa Auditorium, Pangode,<br />Thiruvananthapuram</div>
    </AbsoluteFill>

    <div style={{ position: "absolute", left: 0, right: 0, bottom: 130, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {rule(200)}
      <div style={{ fontFamily: text, fontSize: 27, color: GOLD_DARK, marginTop: 30 }}>An initiative by alumni of</div>
      <div style={{ fontFamily: display, fontSize: 44, lineHeight: 1.15, marginTop: 4 }}>Sainik School Kazhakootam</div>
    </div>
  </AbsoluteFill>
);

export const GuestCardBack: React.FC<Props> = ({ mine }) => (
  <AbsoluteFill style={{ background: IVORY, color: NAVY, textAlign: "center" }}>
    <div style={{ position: "absolute", top: 30, left: 30, right: 30, bottom: 30, border: `2px solid ${GOLD}`, borderRadius: 14 }} />

    <AbsoluteFill style={{ alignItems: "center", padding: "96px 70px 0" }}>
      <div style={{ fontFamily: display, fontSize: 84, lineHeight: 1 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 30, color: GOLD_DARK, marginTop: 14 }}>Celebrating Educators Who Shape Generations</div>
      <div style={{ marginTop: 30 }}>{rule(120)}</div>
      <div style={{ fontFamily: text, fontSize: 28, letterSpacing: 6, color: GOLD_DARK, marginTop: 30 }}>PROGRAMME</div>
      <div style={{ fontFamily: text, fontSize: 28, marginTop: 12 }}>Saturday, 21 November 2026</div>

      <div style={{ width: 920, marginTop: 34, borderTop: `2px solid ${GOLD}`, textAlign: "left" }}>
        {PROGRAMME.map(([time, session, who, key]) => {
          const me = key === mine;
          return (
            <div key={time} style={{ display: "flex", gap: 24, padding: "24px 16px", borderBottom: "1px solid rgba(201,154,60,.5)", background: me ? "rgba(201,154,60,.18)" : "transparent" }}>
              <div style={{ width: 170, flexShrink: 0, fontFamily: text, fontSize: 30, fontWeight: 700, color: me ? GOLD_DARK : NAVY, paddingTop: 1 }}>{time}</div>
              <div>
                <div style={{ fontFamily: text, fontSize: 31, lineHeight: 1.3, fontWeight: me ? 700 : 400 }}>{session}</div>
                {who && <div style={{ fontFamily: text, fontSize: 27, lineHeight: 1.3, color: "#5b6475", marginTop: 4 }}>{who}</div>}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ fontFamily: text, fontSize: 28, marginTop: 34 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>
      {/* One contact for guests (printed only; never on the website) */}
      <div style={{ fontFamily: text, fontSize: 25, marginTop: 14, color: "#5b6475" }}>Enquiries: Kamal Krishnan PS, Coordinator, SSKZM OBA</div>
    </AbsoluteFill>

    {/* Footer: NBN Sir (left) and the OBA (right), so guests who never knew him see who he was */}
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 84, display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderTop: `2px solid ${GOLD}`, paddingTop: 34 }}>
      <div style={{ width: 430, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 124, height: 124, borderRadius: "50%", overflow: "hidden", border: `3px solid ${GOLD}` }}>
          <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
        </div>
        <div style={{ fontFamily: text, fontSize: 25, marginTop: 14, color: GOLD_DARK }}>In remembrance of</div>
        <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.15 }}>NBN Sir</div>
        <div style={{ fontFamily: text, fontSize: 25, marginTop: 4 }}>1929 – 2016</div>
      </div>
      <div style={{ width: 430, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Logo size={124} />
        <div style={{ fontFamily: text, fontSize: 25, marginTop: 14, color: GOLD_DARK }}>An initiative by alumni of</div>
        <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.15 }}>Sainik School</div>
        <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.15 }}>Kazhakootam</div>
      </div>
    </div>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------------------------------------
// A5 version (148 x 210 mm, 1080 x 1533), two-sided, same design (user, 2026-11-16: invite cards are A5).
// Used for Col Abhishek Vohra (Special Guest), the teachers of Sainik School Kazhakootam (Special Invitees)
// and Dr K Vasuki IAS. `name` may hold "\n" for two lines; `verb` is "to grace" (default) or "to".
type KeyA5 = Key | "felicitation";
// plain: title shown without "as" (honourees, 2026-11-19). verb may hold "\n" for separate lines.
type PropsA5 = { name: string; verb?: string; title: string; role: string[]; mine?: KeyA5 | null; plain?: boolean };

// Revised 2026-11-18. "who" may hold "\n" for separate lines.
const PROGRAMME_A5: [string, string, string | null, KeyA5 | null][] = [
  ["10:00 AM", "Registration, tea and networking", null, null],
  ["10:30 AM", "Inaugural session", "Welcome and tribute to NBN Sir: Capt(IN) KM Breeze Antony\nSpecial Address: Col Sidharth Karanbir Gurung", null],
  ["11:00 AM", "Panel Discussion: When Answers Are Everywhere, What Should Schools Teach?", "Dr K Vasuki IAS, Prof Dr Jancy James, Dr TR John and Shri R Abhilash\nModerated by Kamal Krishnan PS", "panel"],
  ["12:00 PM", "Fireside Chat: The Teachers and Experiences That Shape Us", "Smt Amala Akkineni\nIn conversation with Kamal Krishnan PS", "fireside"],
  ["12:30 PM", "Keynote Address: Leading Schools That Shape Generations", "Dr B Ashok IAS, Chief Guest", "keynote"],
  ["1:00 PM", "Felicitation of school principals", "Group photographs\nVote of thanks: Lt Col Arun Sathyan", "felicitation"],
  ["2:00 PM", "Lunch and networking", null, null],
];

const Diamond: React.FC<{ mt: number }> = ({ mt }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: mt }}>
    {rule(64)}<div style={{ width: 9, height: 9, background: GOLD, transform: "rotate(45deg)" }} />{rule(64)}
  </div>
);

export const GuestCardFrontA5: React.FC<PropsA5> = ({ name, verb = "to grace", title, role, plain = false }) => (
  <AbsoluteFill style={{ background: IVORY, color: NAVY, textAlign: "center" }}>
    <div style={{ position: "absolute", inset: 28, border: `3px solid ${GOLD}`, borderRadius: 4 }} />
    <div style={{ position: "absolute", inset: 40, border: `1px solid ${GOLD}`, borderRadius: 2 }} />

    <AbsoluteFill style={{ alignItems: "center", padding: "92px 90px 0" }}>
      <Img src={staticFile("oba-logo.png")} style={{ width: 108, height: 108 }} />
      <div style={{ fontFamily: text, fontSize: 29, lineHeight: 1.45, marginTop: 30 }}>The Sainik School Kazhakootam Old Boys Association</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 29, color: GOLD_DARK, marginTop: 4 }}>cordially invites</div>

      <div style={{ fontFamily: display, fontSize: name.includes("\n") ? 58 : 68, color: GOLD_DARK, lineHeight: 1.12, marginTop: 40 }}>
        {name.split("\n").map(l => <div key={l}>{l}</div>)}
      </div>
      <div style={{ fontFamily: text, fontSize: 29, lineHeight: 1.45, marginTop: 22 }}>{verb.split("\n").map(v => <div key={v}>{v}</div>)}</div>

      <div style={{ fontFamily: display, fontSize: 108, lineHeight: 1, marginTop: 26 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 30, color: GOLD_DARK, marginTop: 16 }}>Celebrating Educators Who Shape Generations</div>
      <div style={{ fontFamily: text, fontSize: 25, marginTop: 10 }}>In remembrance of NBN Sir</div>

      <Diamond mt={44} />
      <div style={{ fontFamily: display, fontSize: 50, color: GOLD_DARK, lineHeight: 1.1, marginTop: 38 }}>{plain ? title : `as ${title}`}</div>
      <div style={{ fontFamily: text, fontSize: 29, lineHeight: 1.45, marginTop: 12 }}>{role.map(r => <div key={r}>{r}</div>)}</div>
      <Diamond mt={44} />

      <div style={{ fontFamily: display, fontSize: 48, lineHeight: 1.1, marginTop: 38 }}>Saturday, 21 November 2026</div>
      <div style={{ fontFamily: text, fontSize: 29, marginTop: 12 }}>10:00 AM – 3:00 PM</div>
      <div style={{ fontFamily: text, fontSize: 29, marginTop: 4 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>
    </AbsoluteFill>

    <div style={{ position: "absolute", left: 0, right: 0, bottom: 74, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {rule(180)}
      <div style={{ fontFamily: text, fontSize: 24, color: GOLD_DARK, marginTop: 18 }}>An initiative by alumni of</div>
      <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.15, marginTop: 2 }}>Sainik School Kazhakootam</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 23, color: GOLD_DARK, marginTop: 8 }}>Supported by the 1991 Batch</div>
    </div>
  </AbsoluteFill>
);

export const GuestCardBackA5: React.FC<PropsA5> = ({ mine }) => (
  <AbsoluteFill style={{ background: IVORY, color: NAVY, textAlign: "center" }}>
    <div style={{ position: "absolute", inset: 28, border: `2px solid ${GOLD}`, borderRadius: 12 }} />

    <AbsoluteFill style={{ alignItems: "center", padding: "72px 60px 0" }}>
      <div style={{ fontFamily: display, fontSize: 66, lineHeight: 1 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 25, color: GOLD_DARK, marginTop: 10 }}>Celebrating Educators Who Shape Generations</div>
      <div style={{ fontFamily: text, fontSize: 23, letterSpacing: 5, color: GOLD_DARK, marginTop: 18 }}>PROGRAMME · SATURDAY, 21 NOVEMBER 2026</div>

      <div style={{ width: 960, marginTop: 24, borderTop: `2px solid ${GOLD}`, textAlign: "left" }}>
        {PROGRAMME_A5.map(([time, session, who, key]) => {
          const me = !!mine && key === mine;
          return (
            <div key={time} style={{ display: "flex", gap: 20, padding: "16px 14px", borderBottom: "1px solid rgba(201,154,60,.5)", background: me ? "rgba(201,154,60,.18)" : "transparent" }}>
              <div style={{ width: 138, flexShrink: 0, fontFamily: text, fontSize: 25, fontWeight: 700, color: me ? GOLD_DARK : NAVY, paddingTop: 1 }}>{time}</div>
              <div>
                <div style={{ fontFamily: text, fontSize: 27, lineHeight: 1.28, fontWeight: me ? 700 : 400 }}>{session}</div>
                {who && who.split("\n").map(w => <div key={w} style={{ fontFamily: text, fontSize: 22, lineHeight: 1.28, color: "#5b6475", marginTop: 3 }}>{w}</div>)}
              </div>
            </div>
          );
        })}
        {/* MC: plain line under the speakers column, like "Vote of thanks" (user, 2026-11-18) */}
        <div style={{ fontFamily: text, fontSize: 22, lineHeight: 1.28, color: "#5b6475", padding: "12px 0 0 172px" }}>Master of Ceremonies: Col Pramod M</div>
      </div>

      <div style={{ fontFamily: text, fontSize: 24, marginTop: 18 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>
      {/* One contact (printed only; never on the website) */}
      <div style={{ fontFamily: text, fontSize: 22, marginTop: 6, color: "#5b6475" }}>Enquiries: Kamal Krishnan PS, Coordinator, SSKZM OBA</div>
    </AbsoluteFill>

    {/* Footer: NBN Sir and the OBA side by side, each a small emblem with lines beside it */}
    <div style={{ position: "absolute", left: 80, right: 90, bottom: 60, display: "flex", justifyContent: "space-between", borderTop: `2px solid ${GOLD}`, paddingTop: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, textAlign: "left" }}>
        <div style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden", border: `3px solid ${GOLD}`, flexShrink: 0 }}>
          <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
        </div>
        <div>
          <div style={{ fontFamily: text, fontSize: 21, color: GOLD_DARK }}>In remembrance of</div>
          <div style={{ fontFamily: display, fontSize: 32, lineHeight: 1.1 }}>NBN Sir</div>
          <div style={{ fontFamily: text, fontSize: 21 }}>1929 – 2016</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, textAlign: "left" }}>
        <Logo size={88} />
        <div>
          <div style={{ fontFamily: text, fontSize: 21, color: GOLD_DARK }}>An initiative by alumni of</div>
          <div style={{ fontFamily: display, fontSize: 32, lineHeight: 1.1 }}>Sainik School</div>
          <div style={{ fontFamily: display, fontSize: 32, lineHeight: 1.1 }}>Kazhakootam</div>
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------------------------------------
// Notepad cover for the principals (A5, spiral-bound; user, 2026-11-20). Same look as the A5 card front.
// The spiral edge was not specified, so everything stays 14 mm (102 px) inside the trim on all four sides,
// clear of the punched holes on any edge. bleed adds 3 mm (22 px) on every side for the print file.
export const NotepadCoverA5: React.FC<{ bleed?: boolean; navy?: boolean }> = ({ bleed = false, navy = false }) => {
  const B = bleed ? 22 : 0, M = 102 + B;
  // navy: navy ground, ivory type, light gold accents, logo on an ivory disc
  const BG = navy ? NAVY : IVORY, FG = navy ? WHITE : NAVY, ACC = navy ? GOLD_LIGHT : GOLD_DARK;
  return (
    <AbsoluteFill style={{ background: BG, color: FG, textAlign: "center" }}>
      <div style={{ position: "absolute", inset: M, border: `3px solid ${GOLD}`, borderRadius: 4 }} />
      <div style={{ position: "absolute", inset: M + 12, border: `1px solid ${GOLD}`, borderRadius: 2 }} />

      <div style={{ position: "absolute", left: M, right: M, top: M + 70, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {navy ? <Logo size={132} /> : <Img src={staticFile("oba-logo.png")} style={{ width: 116, height: 116 }} />}
        <div style={{ fontFamily: text, fontSize: 25, lineHeight: 1.4, marginTop: 22 }}>The Sainik School Kazhakootam<br />Old Boys Association</div>
        <Diamond mt={50} />
        <div style={{ fontFamily: display, fontSize: 104, lineHeight: 1, marginTop: 48 }}>Guiding Lights</div>
        <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 28, color: ACC, marginTop: 18 }}>Celebrating Educators Who Shape Generations</div>
        <div style={{ width: 170, height: 170, borderRadius: "50%", overflow: "hidden", border: `3px solid ${GOLD}`, marginTop: 60 }}>
          <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
        </div>
        <div style={{ fontFamily: text, fontSize: 23, color: ACC, marginTop: 16 }}>In remembrance of</div>
        <div style={{ fontFamily: display, fontSize: 40, lineHeight: 1.1 }}>NBN Sir</div>
        <div style={{ fontFamily: text, fontSize: 23 }}>1929 – 2016</div>
        <Diamond mt={50} />
        <div style={{ fontFamily: display, fontSize: 44, lineHeight: 1.1, marginTop: 44 }}>Saturday, 21 November 2026</div>
        <div style={{ fontFamily: text, fontSize: 26, marginTop: 10 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>
      </div>

      <div style={{ position: "absolute", left: M, right: M, bottom: M + 50, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {rule(160)}
        <div style={{ fontFamily: text, fontSize: 22, color: ACC, marginTop: 16 }}>An initiative by alumni of</div>
        <div style={{ fontFamily: display, fontSize: 34, lineHeight: 1.15, marginTop: 2 }}>Sainik School Kazhakootam</div>
        <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 21, color: ACC, marginTop: 6 }}>Supported by the 1991 Batch</div>
      </div>
    </AbsoluteFill>
  );
};

// Back cover of the notepad (user, 2026-11-20): the programme, felicitation row marked. Spiral on the top edge;
// the same 14 mm safe margin as the front on every side. Reads upright when the pad is turned over side to side.
export const NotepadBackA5: React.FC<{ bleed?: boolean; navy?: boolean }> = ({ bleed = false, navy = true }) => {
  const B = bleed ? 22 : 0, M = 102 + B;
  const BG = navy ? NAVY : IVORY, FG = navy ? WHITE : NAVY, ACC = navy ? GOLD_LIGHT : GOLD_DARK;
  const SUB = navy ? "#c6d0e2" : "#5b6475", LINE = navy ? "rgba(232,195,118,.4)" : "rgba(201,154,60,.5)";
  const HI = navy ? "rgba(232,195,118,.16)" : "rgba(201,154,60,.18)";
  return (
    <AbsoluteFill style={{ background: BG, color: FG, textAlign: "center" }}>
      <div style={{ position: "absolute", inset: M, border: `3px solid ${GOLD}`, borderRadius: 4 }} />
      <div style={{ position: "absolute", inset: M + 12, border: `1px solid ${GOLD}`, borderRadius: 2 }} />

      <div style={{ position: "absolute", left: M + 26, right: M + 26, top: M + 58, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontFamily: display, fontSize: 70, lineHeight: 1 }}>Guiding Lights</div>
        <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 25, color: ACC, marginTop: 12 }}>Celebrating Educators Who Shape Generations</div>
        <div style={{ fontFamily: text, fontSize: 22, letterSpacing: 5, color: ACC, marginTop: 30 }}>PROGRAMME</div>
        <div style={{ fontFamily: text, fontSize: 24, marginTop: 6 }}>Saturday, 21 November 2026 · Cariappa Auditorium, Pangode</div>

        <div style={{ width: "100%", marginTop: 22, borderTop: `2px solid ${GOLD}`, textAlign: "left" }}>
          {PROGRAMME_A5.map(([time, session, who, key]) => {
            const me = key === "felicitation";
            return (
              <div key={time} style={{ display: "flex", gap: 18, padding: "12px 10px", borderBottom: `1px solid ${LINE}`, background: me ? HI : "transparent" }}>
                <div style={{ width: 118, flexShrink: 0, fontFamily: text, fontSize: 24, fontWeight: 700, color: ACC, paddingTop: 1 }}>{time}</div>
                <div>
                  <div style={{ fontFamily: text, fontSize: 26, lineHeight: 1.26, fontWeight: me ? 700 : 400 }}>{session}</div>
                  {who && who.split("\n").map(w => <div key={w} style={{ fontFamily: text, fontSize: 22, lineHeight: 1.28, color: SUB, marginTop: 3 }}>{w}</div>)}
                </div>
              </div>
            );
          })}
          <div style={{ fontFamily: text, fontSize: 22, lineHeight: 1.28, color: SUB, padding: "12px 0 0 148px" }}>Master of Ceremonies: Col Pramod M</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: M, right: M, bottom: M + 40, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {rule(160)}
        <div style={{ fontFamily: text, fontSize: 22, color: ACC, marginTop: 14 }}>An initiative by alumni of Sainik School Kazhakootam</div>
      </div>
    </AbsoluteFill>
  );
};

// Live stream banner (user, 2026-11-20): the programme in landscape, 1920 x 1080, navy. Left: identity, date, venue;
// right: the programme. Everything inside the 90% title-safe area.
export const LiveProgrammeWide: React.FC = () => {
  const SUB = "#c6d0e2", LINE = "rgba(232,195,118,.35)";
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 28% 40%, #1a3a6e 0%, " + NAVY + " 60%, #0a1a35 100%)", color: WHITE, fontFamily: text }}>
      <div style={{ position: "absolute", inset: 40, border: `3px solid ${GOLD}`, borderRadius: 4 }} />
      <div style={{ position: "absolute", inset: 52, border: `1px solid ${GOLD}`, borderRadius: 2 }} />

      {/* Left: identity */}
      <div style={{ position: "absolute", left: 110, top: 0, bottom: 0, width: 620, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <Logo size={150} />
        <div style={{ fontSize: 26, lineHeight: 1.4, marginTop: 24 }}>The Sainik School Kazhakootam<br />Old Boys Association</div>
        <div style={{ fontFamily: display, fontSize: 104, lineHeight: 1, marginTop: 34 }}>Guiding Lights</div>
        <div style={{ fontStyle: "italic", fontSize: 30, color: GOLD_LIGHT, marginTop: 16 }}>Celebrating Educators<br />Who Shape Generations</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 34 }}>
          <div style={{ width: 92, height: 92, borderRadius: "50%", overflow: "hidden", border: `3px solid ${GOLD}`, flexShrink: 0 }}>
            <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 22, color: GOLD_LIGHT }}>In remembrance of</div>
            <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.1 }}>NBN Sir</div>
            <div style={{ fontSize: 22 }}>1929 – 2016</div>
          </div>
        </div>
        <div style={{ width: 160, height: 2, background: GOLD, marginTop: 34 }} />
        <div style={{ fontFamily: display, fontSize: 42, lineHeight: 1.1, marginTop: 28 }}>Saturday, 21 November 2026</div>
        <div style={{ fontSize: 26, marginTop: 10 }}>Cariappa Auditorium, Pangode, Thiruvananthapuram</div>
        <div style={{ fontSize: 22, color: GOLD_LIGHT, marginTop: 22 }}>An initiative by alumni of Sainik School Kazhakootam</div>
        <div style={{ fontStyle: "italic", fontSize: 20, color: SUB, marginTop: 6 }}>Supported by the 1991 Batch</div>
      </div>

      {/* Divider */}
      <div style={{ position: "absolute", left: 780, top: 150, bottom: 150, width: 2, background: "linear-gradient(180deg, rgba(201,154,60,0), " + GOLD + " 20%, " + GOLD + " 80%, rgba(201,154,60,0))" }} />

      {/* Right: programme */}
      <div style={{ position: "absolute", left: 840, right: 120, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 23, letterSpacing: 8, color: GOLD_LIGHT }}>PROGRAMME</div>
        <div style={{ marginTop: 12, borderTop: `2px solid ${GOLD}` }}>
          {PROGRAMME_A5.map(([time, session, who]) => (
            <div key={time} style={{ display: "flex", gap: 26, padding: "9px 6px", borderBottom: `1px solid ${LINE}` }}>
              <div style={{ width: 140, flexShrink: 0, fontSize: 26, fontWeight: 700, color: GOLD_LIGHT, paddingTop: 2 }}>{time}</div>
              <div>
                <div style={{ fontSize: 28, lineHeight: 1.22, textWrap: "balance" } as React.CSSProperties}>{session}</div>
                {who && who.split("\n").map(w => <div key={w} style={{ fontSize: 21, lineHeight: 1.28, color: SUB, marginTop: 2 }}>{w}</div>)}
              </div>
            </div>
          ))}
          <div style={{ fontSize: 21, color: SUB, padding: "10px 0 0 172px" }}>Master of Ceremonies: Col Pramod M</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
