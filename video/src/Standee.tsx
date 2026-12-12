import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { display, text } from "./GuidingLights";

// Standees for the venue (2026-11-18): 4 ft wide × 8 ft tall, star flex. Same plain ivory style as the guest cards.
//   StandeeTitle     – "Guiding Lights" large, date, venue, guests by name (no programme). For the approach roads.
//   StandeeProgramme – the programme with speakers. Near the auditorium entrance.
// Scale: 1 px = 1/25 inch at --scale=1. The canvas includes a 1-inch bleed (25 px) on every side, so the trimmed
// standee is 1200 × 2400 px (48 × 96 in). Text stays at least 3 in (75 px) inside the trim and clear of the
// bottom 12 in (school photo only there). Print file: --scale=4 (100 dpi at full size, 5000 × 9800 px).
// No guest photos (user, 2026-11-18).

const NAVY = "#0f2547", GOLD = "#b8862c", GOLD_DARK = "#7a5410", IVORY = "#fbf7ee", GREY = "#4f586a";
const BLEED = 25, W = 1200 + 2 * BLEED, H = 2400 + 2 * BLEED, PHOTO = 270;
export const STANDEE_W = W, STANDEE_H = H;

// Colours per version. Navy (for sunlit roadsides, 2026-11-18): cream text, pale gold accents, since printed
// gold on navy turns mustard.
type Theme = { bg: string; fg: string; line: string; accent: string; sub: string };
const IVORY_T: Theme = { bg: IVORY, fg: NAVY, line: GOLD, accent: GOLD_DARK, sub: GREY };
const NAVY_T: Theme = { bg: NAVY, fg: "#fbf3e0", line: "#d4aa5c", accent: "#e6c886", sub: "#c9cfdb" };

const rule = (w: number, c = GOLD, h = 3) => <div style={{ width: w, height: h, background: c }} />;

// Page, double gold frame, school building along the foot
const Frame: React.FC<{ children: React.ReactNode; t?: Theme; photo?: number }> = ({ children, t = IVORY_T, photo = PHOTO }) => (
  <AbsoluteFill style={{ background: t.bg, color: t.fg, textAlign: "center" }}>
    <Img src={staticFile("school.jpg")} style={{ position: "absolute", left: 0, bottom: 0, width: W, height: photo, objectFit: "cover",
      objectPosition: photo > PHOTO ? "50% 70%" : "50% 100%", maxWidth: "none", filter: "saturate(0.85) sepia(0.08)",
      WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 45%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 45%)" }} />
    <div style={{ position: "absolute", inset: BLEED + 45, border: `9px solid ${t.line}`, borderRadius: 8 }} />
    <div style={{ position: "absolute", inset: BLEED + 70, border: `3px solid ${t.line}`, borderRadius: 4 }} />
    <AbsoluteFill style={{ alignItems: "center", padding: `${BLEED + 120}px 110px 0` }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

const Medallion: React.FC<{ size: number; t?: Theme }> = ({ size, t = IVORY_T }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `9px solid ${t.line}`, boxShadow: `0 0 0 5px ${t.bg}, 0 0 0 8px ${t.line}` }}>
    <Img src={staticFile("nbn-sir.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", filter: "grayscale(1)" }} />
  </div>
);

const Credit: React.FC<{ mt: number; t: Theme }> = ({ mt, t }) => (
  <>
    <div style={{ fontFamily: text, fontSize: 34, color: t.accent, marginTop: mt }}>An initiative by alumni of</div>
    <div style={{ fontFamily: display, fontSize: 58, lineHeight: 1.15, marginTop: 2 }}>Sainik School Kazhakootam</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 36, color: t.accent, marginTop: 8 }}>Supported by the 1991 Batch</div>
  </>
);

// Guests in order (user, 19 Nov): Dr Vasuki before Smt Amala Akkineni; Special Guests Col Sidharth Karanbir Gurung
// (Special Address) before Col Abhishek Vohra (Principal, Sainik School Kazhakootam).
const GUESTS: [string, string[]][] = [
  ["CHIEF GUEST", ["Dr B Ashok IAS"]],
  ["GUESTS OF HONOUR", ["Dr K Vasuki IAS", "Smt Amala Akkineni · Prof Dr Jancy James"]],
  ["DISTINGUISHED PANELLISTS", ["Dr TR John · Shri R Abhilash"]],
  ["SPECIAL GUESTS", ["Col Sidharth Karanbir Gurung · Col Abhishek Vohra"]],
];

const Title: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 150, height: 150 }} />
    <Credit mt={18} t={t} />

    <div style={{ marginTop: 42 }}><Medallion size={200} t={t} /></div>
    <div style={{ fontFamily: text, fontSize: 34, color: t.accent, marginTop: 26 }}>In remembrance of</div>
    <div style={{ fontFamily: display, fontSize: 60, lineHeight: 1.1 }}>NBN Sir</div>
    <div style={{ fontFamily: text, fontSize: 30, marginTop: 4 }}>Shri N Balakrishnan Nair, 1929 – 2016</div>

    <div style={{ fontFamily: display, fontSize: 182, lineHeight: 0.95, marginTop: 30 }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 48, lineHeight: 1.25, color: t.accent, marginTop: 18 }}>Celebrating Educators<br />Who Shape Generations</div>

    <div style={{ fontFamily: display, fontSize: 68, lineHeight: 1.1, marginTop: 42 }}>Saturday, 21 November 2026</div>
    <div style={{ fontFamily: text, fontSize: 42, marginTop: 12 }}>10:00 AM – 3:00 PM</div>
    <div style={{ fontFamily: text, fontSize: 42, marginTop: 4 }}>Cariappa Auditorium, Pangode</div>

    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 34, color: t.sub, marginTop: 38 }}>In the distinguished presence of</div>
    {GUESTS.map(([label, lines], i) => (
      <React.Fragment key={label}>
        <div style={{ fontFamily: text, fontSize: 25, letterSpacing: 6, color: t.accent, marginTop: i ? 14 : 18 }}>{label}</div>
        {lines.map(l => <div key={l} style={{ fontFamily: display, fontSize: 41, lineHeight: 1.22, marginTop: 2 }}>{l}</div>)}
      </React.Fragment>
    ))}
  </Frame>
);

export const StandeeTitle: React.FC = () => <Title t={IVORY_T} />;
export const StandeeTitleNavy: React.FC = () => <Title t={NAVY_T} />;

// [time, session, theme (italic) or null, speakers (one per line), highlighted]
const PROGRAMME: [string, string, string | null, string[], boolean][] = [
  ["10:00 AM", "Registration, tea and networking", null, [], false],
  ["10:30 AM", "Inaugural session", null, ["Welcome and tribute to NBN Sir", "Capt(IN) KM Breeze Antony, President, SSKZM OBA", "Special Address: Col Sidharth Karanbir Gurung"], false],
  ["11:00 AM", "Panel Discussion", "When Answers Are Everywhere, What Should Schools Teach?",
    ["Dr K Vasuki IAS, Prof Dr Jancy James", "Dr TR John and Shri R Abhilash", "Moderated by Kamal Krishnan PS"], false],
  ["12:00 PM", "Fireside Chat", "The Teachers and Experiences That Shape Us", ["Smt Amala Akkineni", "In conversation with Kamal Krishnan PS"], false],
  ["12:30 PM", "Keynote Address", "Leading Schools That Shape Generations", ["Dr B Ashok IAS, Chief Guest"], false],
  ["1:00 PM", "Felicitation of school principals", null, ["By the Chief Guest and Guests of Honour", "Group photographs", "Vote of thanks: Lt Col Arun Sathyan"], true],
  ["2:00 PM", "Lunch and networking", null, [], false],
];

const Programme: React.FC<{ t: Theme }> = ({ t }) => {
  const rowLine = t === NAVY_T ? "rgba(212,170,92,0.38)" : "#e3d3ad";
  const speaker = { fontFamily: text, fontSize: 28, lineHeight: 1.3, color: t.sub, marginTop: 5 };
  return (
    <Frame t={t}>
      <Img src={staticFile("oba-logo.png")} style={{ width: 120, height: 120 }} />
      <div style={{ fontFamily: display, fontSize: 150, lineHeight: 1, marginTop: 22 }}>Guiding Lights</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 40, color: t.accent, marginTop: 18 }}>Celebrating Educators Who Shape Generations</div>
      <div style={{ fontFamily: text, fontSize: 32, marginTop: 10 }}>In remembrance of NBN Sir</div>
      <div style={{ fontFamily: text, fontSize: 44, letterSpacing: 12, color: t.accent, marginTop: 46 }}>PROGRAMME</div>
      <div style={{ fontFamily: text, fontSize: 32, marginTop: 8 }}>Saturday, 21 November 2026 · Cariappa Auditorium, Pangode</div>

      <div style={{ width: 980, marginTop: 30, textAlign: "left", borderTop: `3px solid ${t.line}` }}>
        {PROGRAMME.map(([time, session, theme, who, key]) => (
          <div key={time} style={{ display: "flex", padding: "19px 0", borderBottom: `2px solid ${rowLine}` }}>
            <div style={{ width: 195, flexShrink: 0, fontFamily: text, fontSize: 36, fontWeight: 700, color: key ? t.accent : t.fg, paddingTop: 1 }}>{time}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: text, fontSize: 38, lineHeight: 1.2, fontWeight: key ? 700 : 400, color: key ? t.accent : t.fg }}>{session}</div>
              {theme && <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 27, lineHeight: 1.25, color: t.accent, marginTop: 4 }}>{theme}</div>}
              {who.map(w => <div key={w} style={speaker}>{w}</div>)}
            </div>
          </div>
        ))}
        {/* MC: one plain line like "Vote of thanks", under the speakers' column (user, 2026-11-18) */}
        <div style={{ ...speaker, marginTop: 18, paddingLeft: 195 }}>Master of Ceremonies: Col Pramod M</div>
      </div>

      <div style={{ fontFamily: text, fontSize: 28, color: t.accent, marginTop: 40 }}>An initiative by alumni of Sainik School Kazhakootam</div>
      <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 28, color: t.accent, marginTop: 4 }}>Supported by the 1991 Batch</div>
    </Frame>
  );
};

export const StandeeProgramme: React.FC = () => <Programme t={IVORY_T} />;
export const StandeeProgrammeNavy: React.FC = () => <Programme t={NAVY_T} />;

// ---------- Gate standee (2026-11-18): navy, at the front gate of the station ----------
// Says at a glance: this is the event, you are in the right place, keep your ID ready. Guests with photos (the
// website crops, which the guests agreed to), no Special Guests (user). Only "Cariappa Auditorium" (people are
// already at Pangode) and the start time.
const GATE_GUESTS: [string, string, string][] = [
  ["ashok", "Dr B Ashok IAS", "Chief Guest"],
  ["vasuki", "Dr K Vasuki IAS", "Guest of Honour"],
  ["amala", "Smt Amala Akkineni", "Guest of Honour"],
  ["jancy", "Prof Dr Jancy James", "Guest of Honour"],
  ["trjohn", "Dr TR John", "Distinguished Panellist"],
  ["abhilash", "Shri R Abhilash", "Distinguished Panellist"],
];

const Gate: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 130, height: 130 }} />
    <div style={{ fontFamily: text, fontSize: 32, color: t.accent, marginTop: 14 }}>An initiative by alumni of Sainik School Kazhakootam</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 32, color: t.accent, marginTop: 4 }}>Supported by the 1991 Batch</div>

    <div style={{ fontFamily: text, fontSize: 52, letterSpacing: 22, marginTop: 38, paddingLeft: 22 }}>WELCOME</div>
    <div style={{ fontFamily: display, fontSize: 224, lineHeight: 0.92, marginTop: 16, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 50, lineHeight: 1.25, marginTop: 20 }}>Celebrating Educators<br />Who Shape Generations</div>
    <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 24 }}>
      <Medallion size={120} t={t} />
      <div style={{ fontFamily: text, fontSize: 38, textAlign: "left", lineHeight: 1.2 }}>In remembrance of<br /><span style={{ fontFamily: display, fontSize: 50 }}>NBN Sir</span></div>
    </div>

    <div style={{ fontFamily: display, fontSize: 66, lineHeight: 1.1, marginTop: 32 }}>Saturday, 21 November 2026</div>
    <div style={{ fontFamily: display, fontSize: 66, lineHeight: 1.1, marginTop: 6 }}>10:00 AM · Cariappa Auditorium</div>

    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", width: 1030, marginTop: 34, rowGap: 26 }}>
      {GATE_GUESTS.map(([img, name, role]) => (
        <div key={img} style={{ width: 343, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 192, height: 192, borderRadius: "50%", overflow: "hidden", border: `6px solid ${t.line}` }}>
            <Img src={staticFile(`speakers/web/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ fontFamily: display, fontSize: 37, lineHeight: 1.15, marginTop: 12 }}>{name}</div>
          <div style={{ fontFamily: text, fontSize: 20, letterSpacing: 1, color: t.accent, marginTop: 4, whiteSpace: "nowrap" }}>{role.toUpperCase()}</div>
        </div>
      ))}
    </div>

    <div style={{ fontFamily: text, fontSize: 36, marginTop: 34, padding: "14px 40px", border: `3px solid ${t.line}`, borderRadius: 8 }}>
      Invitees: please keep your photo ID ready
    </div>
  </Frame>
);

export const StandeeGateNavy: React.FC = () => <Gate t={NAVY_T} />;

// ---------- Photo standees inside the auditorium (2026-11-18): a pair, navy ----------
// Left "Guiding Lights", right "In remembrance of NBN Sir". Same frame and palette so they read as a pair. All text
// in the top half: people standing in front hide the bottom 3 ft, which is the school building only. No guest
// names or programme (photos last for years).
const BIG_PHOTO = 1000;

const PhotoTitle: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t} photo={BIG_PHOTO}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 150, height: 150 }} />
    <div style={{ fontFamily: text, fontSize: 34, color: t.accent, marginTop: 16 }}>An initiative by alumni of</div>
    <div style={{ fontFamily: display, fontSize: 56, lineHeight: 1.15, marginTop: 2 }}>Sainik School Kazhakootam</div>
    <div style={{ fontFamily: display, fontSize: 260, lineHeight: 0.9, marginTop: 56, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 56, lineHeight: 1.25, marginTop: 30 }}>Celebrating Educators<br />Who Shape Generations</div>
    <div style={{ fontFamily: text, fontSize: 40, marginTop: 34, color: t.sub }}>In remembrance of NBN Sir</div>
    <div style={{ fontFamily: display, fontSize: 60, marginTop: 14 }}>21 November 2026</div>
  </Frame>
);

const PhotoNbn: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t} photo={BIG_PHOTO}>
    <div style={{ fontFamily: text, fontSize: 48, color: t.accent, marginTop: 10 }}>In remembrance of</div>
    <div style={{ marginTop: 30 }}><Medallion size={440} t={t} /></div>
    <div style={{ fontFamily: display, fontSize: 130, lineHeight: 1, marginTop: 40 }}>NBN Sir</div>
    <div style={{ fontFamily: text, fontSize: 44, marginTop: 14 }}>Shri N Balakrishnan Nair · 1929 – 2016</div>
    <div style={{ fontFamily: text, fontSize: 36, color: t.sub, marginTop: 10 }}>Sainik School Kazhakootam, 1962 – 1989</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 50, lineHeight: 1.3, marginTop: 44 }}>For 27 years, and long after,<br />he taught us far more than science.</div>
    <div style={{ fontFamily: text, fontSize: 38, letterSpacing: 2, color: t.accent, marginTop: 30 }}>Curiosity · Confidence · Humility · Compassion</div>
    <div style={{ fontFamily: display, fontSize: 44, color: t.accent, marginTop: 40 }}>Guiding Lights · 21 November 2026</div>
  </Frame>
);

export const StandeePhotoTitleNavy: React.FC = () => <PhotoTitle t={NAVY_T} />;
export const StandeePhotoNbnNavy: React.FC = () => <PhotoNbn t={NAVY_T} />;

// ---------- Road entrance (2026-11-19): the photo-title standee, larger for reading from a distance ----------
// Bigger logo and title, 1991 Batch credit under the alumni line. Navy, 4 × 8 ft, same frame.
const Road: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t} photo={900}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 230, height: 230, marginTop: -10 }} />
    <div style={{ fontFamily: text, fontSize: 38, color: t.accent, marginTop: 18 }}>An initiative by alumni of</div>
    <div style={{ fontFamily: display, fontSize: 64, lineHeight: 1.15, marginTop: 2 }}>Sainik School Kazhakootam</div>
    <div style={{ fontFamily: display, fontSize: 330, lineHeight: 0.88, marginTop: 50, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 62, lineHeight: 1.22, marginTop: 50 }}>Celebrating Educators<br />Who Shape Generations</div>
    <div style={{ fontFamily: display, fontSize: 76, marginTop: 34 }}>Saturday, 21 November 2026</div>
    <div style={{ fontFamily: text, fontSize: 46, marginTop: 6 }}>Cariappa Auditorium, Pangode</div>
    <div style={{ fontFamily: text, fontSize: 44, marginTop: 28, color: t.sub }}>In remembrance of NBN Sir</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 42, color: t.accent, marginTop: 12 }}>Supported by the 1991 Batch</div>
  </Frame>
);
export const StandeeRoadNavy: React.FC = () => <Road t={NAVY_T} />;

// ---------- Direction standee (2026-11-19): at the circle where vehicles turn left ----------
// Same look as the road-entrance standee, but read in two seconds from a moving vehicle: title, a large gold arrow,
// "Turn left", the venue. Tagline, remembrance and credit lines dropped; the school band kept short.
const Arrow: React.FC<{ color: string; width: number; dir?: "left" | "right" }> = ({ color, width, dir = "left" }) => (
  <svg viewBox="0 0 1000 520" width={width} height={width * 0.52} style={{ transform: dir === "right" ? "scaleX(-1)" : undefined }}>
    <polygon points="0,260 400,0 400,160 1000,160 1000,360 400,360 400,520" fill={color} />
  </svg>
);

const Direction: React.FC<{ t: Theme; dir?: "left" | "right" }> = ({ t, dir = "left" }) => (
  <Frame t={t} photo={620}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 200, height: 200, marginTop: -10 }} />
    <div style={{ fontFamily: display, fontSize: 300, lineHeight: 0.88, marginTop: 40, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: display, fontSize: 80, marginTop: 40 }}>Cariappa Auditorium</div>
    <div style={{ marginTop: 70 }}><Arrow color={t.accent} width={900} dir={dir} /></div>
    <div style={{ fontFamily: display, fontSize: 150, lineHeight: 1, marginTop: 40, letterSpacing: 4 }}>{dir === "left" ? "Turn Left" : "Turn Right"}</div>
    <div style={{ fontFamily: text, fontSize: 52, marginTop: 30, color: t.sub }}>Saturday, 21 November 2026</div>
  </Frame>
);
export const StandeeDirectionLeftNavy: React.FC = () => <Direction t={NAVY_T} />;

// ---------- Welcome gate pair (2026-11-19): two standees either side of the gate, navy ----------
// Same top (logo, credit, spaced-capital heading), same frame and short school band, so they read as a pair.
// Left: WELCOME, title, date, six guests, a line for everyone not pictured. Right: IN REMEMBRANCE OF, NBN Sir.
const PairTop: React.FC<{ t: Theme; heading: string; spacing: number }> = ({ t, heading, spacing }) => (
  <>
    <Img src={staticFile("oba-logo.png")} style={{ width: 190, height: 190, marginTop: -10 }} />
    <div style={{ fontFamily: text, fontSize: 34, color: t.accent, marginTop: 14 }}>An initiative by alumni of Sainik School Kazhakootam</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 34, color: t.accent, marginTop: 4 }}>Supported by the 1991 Batch</div>
    <div style={{ fontFamily: text, fontSize: 54, letterSpacing: spacing, marginTop: 40, paddingLeft: spacing }}>{heading}</div>
  </>
);

const Welcome: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t}>
    <PairTop t={t} heading="WELCOME" spacing={22} />
    <div style={{ fontFamily: display, fontSize: 216, lineHeight: 0.92, marginTop: 14, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 50, lineHeight: 1.25, marginTop: 20 }}>Celebrating Educators<br />Who Shape Generations</div>
    <div style={{ fontFamily: display, fontSize: 66, lineHeight: 1.1, marginTop: 28 }}>Saturday, 21 November 2026</div>
    <div style={{ fontFamily: display, fontSize: 66, lineHeight: 1.1, marginTop: 6 }}>10:00 AM · Cariappa Auditorium</div>
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", width: 1040, marginTop: 32, rowGap: 24 }}>
      {GATE_GUESTS.map(([img, name, role]) => (
        <div key={img} style={{ width: 346, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 210, height: 210, borderRadius: "50%", overflow: "hidden", border: `6px solid ${t.line}` }}>
            <Img src={staticFile(`speakers/web/${img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ fontFamily: display, fontSize: 38, lineHeight: 1.15, marginTop: 12 }}>{name}</div>
          <div style={{ fontFamily: text, fontSize: 21, letterSpacing: 0.3, color: t.accent, marginTop: 4, whiteSpace: "nowrap" }}>{role.toUpperCase()}</div>
        </div>
      ))}
    </div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 40, lineHeight: 1.3, color: t.accent, marginTop: 28, whiteSpace: "nowrap" }}>
      and the Principals and Educators we honour today,<br />with all our Guests and Invitees
    </div>
  </Frame>
);

const WelcomeNbn: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t}>
    <PairTop t={t} heading="IN REMEMBRANCE OF" spacing={12} />
    <div style={{ marginTop: 44 }}><Medallion size={600} t={t} /></div>
    <div style={{ fontFamily: display, fontSize: 170, lineHeight: 1, marginTop: 44 }}>NBN Sir</div>
    <div style={{ fontFamily: text, fontSize: 48, marginTop: 16 }}>Shri N Balakrishnan Nair · 1929 – 2016</div>
    <div style={{ fontFamily: text, fontSize: 40, color: t.sub, marginTop: 8 }}>Sainik School Kazhakootam, 1962 – 1989</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 56, lineHeight: 1.3, marginTop: 50 }}>For 27 years, and long after,<br />he taught us far more than science.</div>
    <div style={{ fontFamily: text, fontSize: 38, letterSpacing: 1.5, color: t.accent, marginTop: 34 }}>Curiosity · Confidence · Humility · Compassion</div>
    <div style={{ fontFamily: display, fontSize: 96, lineHeight: 1, color: t.accent, marginTop: 80 }}>Guiding Lights</div>
    <div style={{ fontFamily: display, fontSize: 60, lineHeight: 1.1, marginTop: 16 }}>Saturday, 21 November 2026</div>
  </Frame>
);

export const StandeeWelcomeNavy: React.FC = () => <Welcome t={NAVY_T} />;
export const StandeeWelcomeNbnNavy: React.FC = () => <WelcomeNbn t={NAVY_T} />;

// ---------- Photo pair inside the auditorium (2026-11-19) ----------
// Right: StandeeWelcomeNbnNavy (same file as the gate). Left: the title standee without the NBN Sir block (it is on the
// right), same top as the gate pair with no heading, gold title, guests by name (no photos: guests are in the photos).
const PhotoPairTitle: React.FC<{ t: Theme }> = ({ t }) => (
  <Frame t={t}>
    <Img src={staticFile("oba-logo.png")} style={{ width: 190, height: 190, marginTop: -10 }} />
    <div style={{ fontFamily: text, fontSize: 34, color: t.accent, marginTop: 14 }}>An initiative by alumni of Sainik School Kazhakootam</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 34, color: t.accent, marginTop: 4 }}>Supported by the 1991 Batch</div>
    <div style={{ fontFamily: display, fontSize: 270, lineHeight: 0.9, marginTop: 60, color: t.accent }}>Guiding<br />Lights</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 56, lineHeight: 1.25, marginTop: 30 }}>Celebrating Educators<br />Who Shape Generations</div>
    <div style={{ fontFamily: display, fontSize: 72, lineHeight: 1.1, marginTop: 48 }}>Saturday, 21 November 2026</div>
    <div style={{ fontFamily: text, fontSize: 44, marginTop: 12 }}>10:00 AM – 3:00 PM</div>
    <div style={{ fontFamily: text, fontSize: 44, marginTop: 4 }}>Cariappa Auditorium, Pangode</div>
    <div style={{ fontFamily: text, fontStyle: "italic", fontSize: 40, color: t.sub, marginTop: 52 }}>In the distinguished presence of</div>
    {GUESTS.map(([label, lines], i) => (
      <React.Fragment key={label}>
        <div style={{ fontFamily: text, fontSize: 28, letterSpacing: 6, color: t.accent, marginTop: i ? 22 : 24 }}>{label}</div>
        {lines.map(l => <div key={l} style={{ fontFamily: display, fontSize: 45, lineHeight: 1.22, marginTop: 4, whiteSpace: "nowrap" }}>{l}</div>)}
      </React.Fragment>
    ))}
  </Frame>
);
export const StandeePhotoPairTitleNavy: React.FC = () => <PhotoPairTitle t={NAVY_T} />;
