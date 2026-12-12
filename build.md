> Follows the master rules in D:\claudecode\CLAUDE.md.

# NBN-2026 — "Guiding Lights" microsite

## Goal
A promo microsite for **Guiding Lights — Celebrating Educators Who Shape Generations**,
an initiative by alumni of Sainik School Kazhakootam (SSKZM Old Boys Association, OBA),
in remembrance of N. B. N. Sir, a former master. It brings together school principals,
teachers and distinguished speakers for conversations on education and a felicitation
of educators. It honours NBN Sir's legacy of making science accessible, nurturing
curiosity and teaching with humility and compassion.

## Programme facts (from flyer + programme card + WhatsApp concept note, 2026-10-25)
- **Date:** Saturday, 21 November 2026, 10:00 AM – 3:00 PM (programme begins 10:30 AM)
- **Venue:** Cariappa Auditorium, Pangode, Thiruvananthapuram. (It is inside the
  Pangode military station, but public text says only "Cariappa Auditorium, Pangode"
  — user's wish, 2026-10-25.)
- **Schedule** (revised 2026-11-13: tea moved to mid-morning, felicitation 15 min shorter):
  - 10:00–10:30 Arrival, registration, meet & greet
  - 10:30–11:00 Inaugural session: 10:30 welcome and tribute to N. B. N. Sir;
    10:45 Special Address, "Inspiring the Next Generation to Serve" (encouraging young
    people to join the Armed Forces)
  - 11:00–11:30 Fireside Chat: "The Teachers and Experiences That Shape Us"
  - 11:30–11:45 Tea break
  - 11:45–12:45 Panel: "When Answers Are Everywhere, What Should Schools Teach?"
  - 12:45–1:15 Keynote: "Leading Schools That Shape Generations"
  - 1:15–1:45 Felicitation ceremony
  - 1:45–2:00 Vote of thanks and group photographs
  - 2:00–3:00 Lunch and networking
- Concept text (name, tagline, session descriptions) is in the WhatsApp note; use it
  as the site's "About" copy.
- **Attendance: by invitation only** (no public registration form).
- **N. B. N. Sir:** N. Balakrishnan Nair (1929–2016). Served Sainik School Kazhakootam
  from 1962 until his retirement in 1989.

## Live addresses (2026-10-25)
- Repo: https://github.com/sskzmoba/nbn-2026 (public). GitHub Pages serves **only
  `docs/`** from `main`, so build.md, `video/` and `_source/` are never on the website
  (build.md and `video/` are still readable in the public repo).
- **Review copy: https://nbn.sskzmoba.org/v1/**, shared with the organising group.
- https://nbn.sskzmoba.org/ shows a "website coming soon" holding page (`docs/index.html`).
- DNS: CNAME `nbn` → `sskzmoba.github.io` in ResellerClub (record id 169586966, TTL
  38400; in this panel the TTL applies to all CNAMEs, so leave it as is). Added 2026-10-25.
- **To go live** (only with the user's go-ahead): copy `docs/v1/*` to `docs/`
  (replacing the holding page), change `og:url`/`og:image` in index.html from `/v1/`
  to `/`, remove `noindex` if indexing is agreed, commit and push. Keep `/v1/` or
  delete it.
- Rollback: `git revert` the commit and push; Pages redeploys within a minute or two.
- HTTPS: certificate issued 2026-10-25, "Enforce HTTPS" on. Lesson: add the DNS record
  *before* attaching the custom domain on GitHub, or the first check fails and the
  certificate waits (fixed with "Check again" in repo Settings → Pages).
- Local preview: `node tools/serve.js` (no dependencies) serves `docs/` on port 5181; open
  http://localhost:5181/. `.claude/launch.json` (not in the repo) runs the same command. Moved into
  the project on 10 Nov 2026; before that it lived in a temporary folder.

## Folder layout
- `_source/` — untouched originals. **Not published**: keep out of the public repo
  via `.gitignore`, and keep a backup copy in the OBA Google Drive.
  - `artwork/poster-v1.jpeg` (1122×1402), `artwork/programme-card-v1.jpeg` (1024×1536)
  - `photos/nbn-sir-portrait.png` (1095×1437, B&W studio portrait)
  - `photos/school-main-building-hires.jpg` (8980×4280, 22 MB; real photo of the main
    building; used with SSKZM OBA permission, credited "SSKZM OBA")
  - `logos/sainik-school-crest.jpeg`: the **school's crest** ("Ministry of Defence"
    ring). **Not used**: it suggests an official school event.
  - `logos/oba-crest.jpeg`: OBA logo. The site and video use the identical transparent
    PNG copied from the Adventures repo (`img/oba-logo.png`).
  - `audio/asatoma-2.mp3` (21 s, single voice on F♯): **the chant used**. Recorded for
    SSKZM OBA; credited "SSKZM OBA" (singer's name can be added later). The three
    lines run 0.3–18.5 s; the closing "Om" (18.7 s on) is cut.
  - `audio/pixabay-pavamana-mantra-kalsstockmedia.mp3`: Pixabay Content Licence,
    AI-generated, 1:11. Downloaded 2026-10-25 as a fallback; **not used**.
  - `audio/segments.html`: listening page used to pick chant parts.
- Site in `docs/v1/` (same file layout as Adventures): `index.html`, `styles.css`,
  `app.js`, `guiding-lights.ics`, `img/` (web-sized images, each < 250 KB; `og.jpg` =
  link preview), `audio/chant.mp3` (website chant), `film/guiding-lights.mp4` (not linked from the page since 2026-10-25; kept as a download
  link for organisers: https://nbn.sskzmoba.org/v1/film/guiding-lights.mp4).
  `docs/index.html` = holding page, `docs/CNAME` = nbn.sskzmoba.org.
- Fonts (chosen 2026-10-25 from a side-by-side comparison of 4 options): **Libre
  Caslon Display** (titles) + **Libre Caslon Text** (everything else), Tiro Devanagari
  Sanskrit for the prayer. Same fonts in the video.
- `video/`: Remotion project for the WhatsApp film (see "Video" below).

## Video: WhatsApp Status film (built 2026-10-25)
- 45 s, 1080×1920, 30 fps, H.264. Remotion 4.0.538 (same as Adventures; free for
  non-profits). Source: `video/src/GuidingLights.tsx`.
- Storyboard: the prayer lines (each appears as it is sung) → N. B. N. Sir portrait
  → "GUIDING LIGHTS" title over the school photo (bell) → five sessions → date, time and
  venue → OBA logo, "An initiative by alumni of Sainik School Kazhakootam",
  nbn.sskzmoba.org (bell).
- Soundtrack: `video/audio/make-soundtrack.js` trims the chant, adds a reverb, and
  synthesises a tanpura drone tuned to the chant's F♯ and two soft bells. Only the
  chant is a third-party recording.
- Re-render after a text change (in `video/`):
  1. Decode the chant once:
     `node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe -i ../_source/audio/asatoma-2.mp3 -c:a pcm_s16le -ar 44100 -ac 2 audio/chant-source.wav`
  2. `node audio/make-soundtrack.js audio/chant-source.wav`
  3. `npm run render`, then `npm run render:og`
  4. Copy `out/guiding-lights.mp4` to `../docs/v1/film/` and `out/og.jpg` to
     `../docs/v1/img/`.
  The website chant plays at **normal speed** (user's decision, 2026-10-25, after
  trying 1.2× and 1.25×). Step 2 above also writes `audio/chant-web.wav`; convert it with
  `ffmpeg -i audio/chant-web.wav -c:a libmp3lame -b:a 128k ../docs/v1/audio/chant.mp3`.
  A sped-up version is possible without changing pitch: `ffmpeg -af atempo=1.2` on
  `chant-source.wav`, then `node audio/make-soundtrack.js <that file> 1.2` (writes only
  `chant-web.wav`). If the speed changes, update `LINES_CHANT` and `CHANT_END` in
  `docs/v1/app.js` to the new times at which each line is sung.
- The date card says "BY INVITATION". The closing card shows nbn.sskzmoba.org: the
  bare address shows the holding page until the site goes live, so share the video
  publicly only after launch (or with the /v1/ link during review).
- `npm run studio` opens a live preview for editing text and timings.

## Video B: "Teacher's story" (draft for team review, 2026-10-26)
A second 45 s version without the Sanskrit prayer, to compare with the team. Not on the
website. Source `video/src/TeachersStory.tsx` (composition `TeachersStory`); from 25.3 s it
reuses the title, sessions, date and closing scenes of the first film.
- Story text: "1962." / "A young science master walks into a classroom, right here at
  Pangode." (the school began at Pangode) / "For 27 years, and long after, he taught us far more than
  science." / "Curiosity. Confidence. Humility. Compassion." / portrait "N. B. N.
  Sir, 1929 – 2016" / "Every one of us has had a teacher like him." / GUIDING LIGHTS.
- Music (user's choice, 2026-10-26): "Kaleidoscope Of Life (Sentimental Piano)" by
  AlexGrohl, Pixabay Content Licence (free, no credit required; not AI-generated).
  `_source/audio/kaleidoscope-of-life-alexgrohl.mp3` (3.7 MB, 1:57). The track is quiet until
  43.03 s, then lifts into a full, intense section (to 85 s). The excerpt starts at 35.13 s,
  so the lift lands at 7.9 s with "For 27 years, and long after…": quiet under "1962." and
  the young master, full from his influence onwards, fading over the closing card. E♭ major;
  two soft synthesised bells on G5 (opening chime, title).
- Effects (2026-10-26): story lines appear word by word at reading pace ("Every one of us…"
  line by line); "N. B. N. Sir", "1929 – 2016" and the tagline are "written" left to right
  (`wipe()` in GuidingLights.tsx); BY INVITATION appears last on the date card; the school
  photo pans about 1.6× faster. Closing card: smaller "An initiative by alumni of", "Sainik
  School Kazhakootam" on one line. The title, date and closing scenes are shared with the
  prayer film, so it picks these up when it is next rendered.
- First draft used "Inspiring Moment" by leberch (`_source/audio/inspiring-moment-leberch.mp3`,
  4.1 MB); the script still supports it (`... inspiring`).
- Rebuild (in `video/`): decode the MP3 to `audio/kaleidoscope-source.wav` (ffmpeg, as for
  the chant), `node audio/make-story-soundtrack.js audio/kaleidoscope-source.wav kaleidoscope`,
  then `npx remotion render src/index.ts TeachersStory out/guiding-lights-teachers-story.mp4 --codec=h264 --crf=20`.

## Felicitation card for honourees (v2, 2026-10-27)
The user's `banner-2.jpeg` (kept as `_source/artwork/felicitation-card-v1.jpeg`) had an
AI-garbled OBA logo, an AI-generated school building, an AI-retouched portrait, "Pangode
Military Station" and "An initiative by alumni" (missing "of"). Rebuilt as
`video/src/Felicitation.tsx` (composition `Felicitation`, 1080×1620, the same 2:3 shape) with
the real portrait, school photo and OBA logo, in the website's navy / gold / cream and Libre
Caslon. Venue "Cariappa Auditorium, Pangode, Thiruvananthapuram"; "Saturday" added.
- Wording (suggested to the committee, 2026-10-27): **no heading** (the "Guiding Lights" title is
  just above; "With Gratitude" read like a thank-you note), body "Guiding Lights brings together school leaders, teachers and distinguished speakers for
  conversations on education. We would be honoured to felicitate you on this occasion, in
  recognition of your leadership, dedication and contribution to education." (The first sentence
  says what the event is; added 2026-10-27.) The organisers
  are the honoured ones, and nothing sounds like a contest result. The committee's original wording
  ("Congratulations", "You have been chosen among a select group …") is kept as an option.
- Layout (2026-10-27): the school photo is a narrow band (building and clock tower only) below the
  text, with nothing over it; the OBA logo and "An initiative by alumni of Sainik School
  Kazhakootam" are centred in a footer strip under the photo.
- Four versions in `video/out/` (2160×3240 JPEG): `felicitation-navy.jpg` (WhatsApp),
  `felicitation-cream.jpg` (printing), and `…-original-text.jpg` of each. Compositions
  `Felicitation`, `FelicitationCream`, `FelicitationOriginal`, `FelicitationOriginalCream`;
  render with `npx remotion still src/index.ts <id> out/<name>.jpg --image-format=jpeg
  --jpeg-quality=92 --scale=2`.

## Programme chart for guests and speakers (2026-10-29)
To send to the chief guest, guest of honour and panellists. Same look as the felicitation card
(`video/src/Programme.tsx`, compositions `Programme` (navy, WhatsApp) and `ProgrammeCream`, 1080×1620).
Timings and session titles from the programme card; start times only; no speaker names until
each one has confirmed.
- Outputs in `video/out/`: `programme-navy.jpg`, `programme-cream.jpg` (2160×3240) and
  `guiding-lights-programme.pdf` (cream, 420×630 pt page, for email). PDF made with
  `node tools/jpg-to-pdf.js out/programme-cream.jpg out/guiding-lights-programme.pdf` (no dependencies).
- Speakers proposed (WhatsApp, 2026-10-29; to be confirmed by the coordinator, designations
  not on the chart): Chief Guest Dr B. Ashok IAS (Principal Secretary, Higher Education, since
  June 2026), keynote; Guest of Honour Amala Akkineni, fireside chat; panel: G. Vijayaraghavan
  (founder CEO, Technopark), Dr K. Vasuki IAS (current post to be confirmed) and two Sainik
  School alumni. Open: who gives the Special Address; whether the chief guest attends the
  inauguration (lamp lighting) and presents the felicitations.

## Invitation to principals with guests (2026-10-29)
Replaces the group's "Congratulations" sample (AI logo, "Pangode Military Station", "alumni"
without "of"). Sent to principals when inviting them, to show the standing of the event.
`video/src/Speakers.tsx`, compositions `Speakers` (navy, WhatsApp) and `SpeakersCream`, 1080×2060
(tall, fills a phone screen). Outputs `video/out/speakers-navy.jpg`, `speakers-cream.jpg` (2160×4120).
- Text: felicitation wording in one sentence, "In the distinguished presence of", four guests
  (2 × 2, photo, name, part in programme, two lines of post and two of achievement), date,
  time, venue, reply line, OBA footer. Smallest text 27 px (same as the other cards).
- Guests (user, 2026-10-29): Dr B. Ashok IAS (Chief Guest), Amala Akkineni (Guest of Honour),
  G. Vijaya Raghavan (his own spelling; founder CEO Technopark; founder director of NISH, not
  now; founder and hon. director CADRRE), Dr K. Vasuki IAS (Secretary to the Governor of
  Keralam; former Secretary, General Education; doctor; author of *The School of Life*, DC
  Books 2025; no TEDx talk found). Alumni panellists to be added later.
- **Bigger-picture version (preferred, 2026-10-29):** composition `SpeakersLargeCream`,
  cream only, output `video/out/speakers-large-cream.jpg`. Large square photos (430 px, rounded
  corners, gold border) as in the group's sample; under each: name, part, two short lines (Ashok:
  Principal Secretary, Higher Education / Government of Keralam; Amala: Director, Annapurna College
  of Film and Media; Vijaya Raghavan: Founder CEO, Technopark / Founder, CADRRE (autism centre);
  Vasuki: Secretary to the Governor of Keralam / Doctor, administrator and author). Crops `*-l.jpg`
  from `Ashok-IAS-2.avif` (1024×575), `amala-portrait.png` (from a Mango Music poster, text and
  logos cropped out; ask her office for a photo before any public use), `GVR-1.jpg`, `Vasuki.jpg`.
- **Sample-wording versions (2026-10-29):** `SpeakersChosenCream` / `SpeakersInvitedCream`, outputs `speakers-chosen-cream.jpg` and `speakers-invited-cream.jpg`. Like the large
  version, plus a "Congratulations" heading and "The felicitation will be held in the august
  presence of"; no Chief Guest / Panellist labels; larger footer (logo 120 px, school name 52 px).
  Chosen: "You have been chosen among a select group of school leaders to be felicitated at Guiding
  Lights, in recognition of …" (the sample's text, its fragment joined into one sentence). Invited:
  "You have been invited to be felicitated at Guiding Lights, among a select group of school
  leaders, in recognition of …".
- All large versions (revised 2026-10-29): 1080×2600. The real school building (`school.jpg`) is a
  band **between the invitation text and the guests**, not near the venue line (Cariappa Auditorium
  is not at the school). No Chief Guest / Guest of Honour / Panellist labels on any large version
  (roles may change). Photos 410 px, names 46 px, lines 28 px; larger footer (logo 120 px, school
  name 52 px) on all. The school crest stays unused (it implies an official school / Ministry of
  Defence event).
- Photos from the user (`_source/photos/speakers/`), square crops in `video/public/speakers/`
  (gitignored: third-party photos stay out of the public repo). Dr Ashok's is a news photo;
  replace with an official one when available. Do not use the watermarked `b-ashok-jpg.webp`.

## Invitation in the organiser's proportions (2026-10-30)
The main organiser asked that the invitation not be overshadowed by the guests: keep the sample's
proportions (text top third, four landscape photos about 29% of the width each, 2 × 2) and the
sample's photos. `video/src/Invitation.tsx`, cream only, outputs in `video/out/` (2160 wide):
- `invite-congratulations-cream.jpg` (composition `InviteCongratsCream`, 1080×2050): the organiser's
  text with "Congratulations", reworded so no one reads it as the only one chosen: "You are one of a
  select group of school leaders chosen to be felicitated at Guiding Lights, in recognition of …".
- `invite-honoured-cream.jpg` (`InviteHonouredCream`, 1080×2000): no heading; "We would be honoured
  and privileged to felicitate you at Guiding Lights, a distinguished gathering of school leaders,
  eminent educators and inspiring speakers, in recognition of your exemplary leadership, unwavering
  dedication and invaluable contribution to education." (user's text, lightly edited).
- Both: "The felicitation will be held in the august presence of"; Vijaya Raghavan "Founder CEO,
  Technopark" (not "First CEO"); Vasuki "Doctor, Administrator and Author" (capitalised in all
  invitation versions). The school building sits at the bottom, below the venue line, with the OBA
  logo over its lower edge (as in the sample, but not behind the venue text).
- Revision (organiser feedback, 2026-10-30): the invitation text sits in a panel (light gold tint,
  gold double border) so it reads first; the "august presence" line is quieter (italic, muted).
  Vasuki's photo zoomed out (full width of the original) so her head matches the others. School
  band at full strength, whole clock tower, gold rules above and below; OBA logo on a white disc
  over the forecourt; footer strip below. Both cards now 1080×2200.
- Revision 2 (2026-10-30): date, time and venue moved **into the invitation panel** (above the
  guests), so the school photo is no longer next to the venue line; reply line after the guests. Logo
  no longer over the photo: school band at full strength, then a footer strip with the logo, "An
  initiative by alumni of", "Sainik School Kazhakootam". Tagline italic gold between short gold lines.
  Version 2 opens with a larger gold line in the title font ("We would be honoured and privileged / to
  felicitate you at Guiding Lights,"), the rest in shorter centred lines. Dr Ashok's post on two lines
  so the rows align; Vijaya Raghavan's white background lightly warmed; Dr Vasuki's photo given room
  above the head (blurred copy of the photo behind). NBN Sir header unchanged.
- Revision 3 (design review, 2026-10-30): six type sizes only (title 92, heading 56, date 44, names 38,
  body 31, small 26); italic only for the tagline; panel border a single thin gold line with a lighter
  shadow; school photo slightly toned (less saturated, a touch warmer) to sit with the cream. Version 2
  drops "unwavering" ("your exemplary leadership, dedication and invaluable contribution to
  education"), with the body in four lines that shorten evenly. Sizes: congratulations 1080×2170,
  honoured 1080×2290. "August presence" line darkened for phones. Title stays "Guiding Lights" in
  upper and lower case (consistent with the site, films and other cards).
- PDFs for email (2026-10-30): `video/out/guiding-lights-invitation-congratulations.pdf` and
  `…-honoured.pdf` (`node tools/jpg-to-pdf.js`). On WhatsApp, send the JPEGs in HD or as a document,
  or the small text goes soft.
- Photos (`public/speakers/*-s.jpg`, 600×464): Dr Ashok from the Manorama photo
  (`_source/photos/speakers/ashok-manorama.png`), cropped so the watermarks fall outside; for this
  private invitation only, not the website (user's decision, 2026-10-30). Amala Akkineni from the
  organiser's 265×375 photo (`amala-sample.png`), cropped down to the necklace and saree (as in the
  sample), shown whole in the middle of the tile with a blurred copy of its leafy background filling
  the sides, plus a light sharpen (SVG filter in the composition). Vasuki from `vasuki-sample.jpg`; Vijaya Raghavan from `GVR-1.jpg`.

## G. Vijaya Raghavan not attending (2026-10-30)
He withdrew; removed everywhere guests are named. Three guests remain: Dr B. Ashok IAS, Amala
Akkineni, Dr K. Vasuki IAS.
- Invitations (`Invitation.tsx`): three guests in one row (columns 320 px, photos unchanged, lines
  rewrapped to fit). Sizes now congratulations 1080×1880, honoured 1080×2000. JPEGs and PDFs remade.
- Website (both `docs/` and `docs/v1/`): his card and `img/guests/gvr.jpg` removed; on screens
  ≥ 720 px the guests sit three in a row, photo above the text; phones unchanged. CSS/JS `?v=8`.
- Website (2026-11-20): **live stream section, hidden** until a link is set. In both `index.html` copies, `<section id="live"
  data-video="" data-mode="live" hidden>` at the top of `<main>`: paste the YouTube link (any form) into `data-video` and the
  section appears with a play button over `img/live-banner.jpg` (the navy programme banner, 1280×720), an "Open in YouTube"
  button, and the first hero button becomes "Watch live". After the event set `data-mode="recording"` ("Watch the recording").
  The video loads only on tap (youtube-nocookie embed), so no data is used until then. CSS `?v=21`, JS `?v=20`. Tested at
  375×812 and desktop with a sample link (play works), then the link removed. The stream needs "Allow embedding" on and is best
  set to Unlisted; check the station allows live streaming.
  Revised (user, 20 Nov): heading is the name alone, "Guiding Lights" (site title font), with a "● LIVE NOW" label above and
  "Streaming from Cariappa Auditorium, Pangode · Saturday, 21 November 2026" below; recording mode keeps the heading and says
  "The recording of the event, …". CSS `?v=22`, JS `?v=21`.
- Website (2026-11-20): Venue section has two map buttons: "Entry gate in Google Maps" (https://maps.app.goo.gl/DbLW2arAfZqq2vEt6, gold) and "Auditorium in Google Maps"; wording avoids "military". CSS `?v=20`, both copies. Checked at 375 px.
- Website (2026-11-06): music credit removed from the footer; the yellow enquiry placeholder is hidden
  (an HTML comment) until a coordinator is chosen. No coordinator number on the site.
- Drive: only the latest invitation files kept; his photo removed. Superseded Speakers cards stay
  on this computer only (not updated).

## Group pictures for WhatsApp (2026-11-06)
Square, 1080×1080, for the group icon or a status; all text stays inside the circle WhatsApp crops an
icon to (checked, also at 96 and 48 px). No guest names or photos, as the list may change.
`video/src/GroupPicture.tsx`, compositions `GroupPortrait` (N. B. N. Sir on navy; best as the icon) and
`GroupSchool` (school building on cream). Outputs `video/out/group-picture-portrait.jpg` and `…-school.jpg`.

## Website update: teacher's story and guests (2026-10-29)
The site follows video B (no chant), user's request 2026-10-29. Changes in `docs/v1/`:
- **Opening:** the story from the film ("1962." → young science master → "For 27 years…" → Curiosity,
  Confidence, Humility, Compassion → portrait "N. B. N. Sir, 1929 – 2016" → "Every one of us has had a
  teacher like him."). Scenes carry the film's timings in `data-at` / `data-to` in index.html;
  app.js plays them at 0.5× film time without sound (about 13 s; 0.35× with reduced motion), or at
  film speed after "Play music". `audio/story.mp3` = the film's soundtrack, first 27.5 s, faded out
  from 25.4 s (made with a small Node fade script, as the bundled ffmpeg has no fade filter; source
  `video/audio/story-web.wav`). Seen-once key is now `gl-story`.
- Removed: the prayer section, `audio/chant.mp3`, the Devanagari font, the chant credit. Footer credit:
  "Music: “Kaleidoscope of Life” by AlexGrohl (Pixabay)".
- **Guests section** ("In the distinguished presence of", after the concept): four guests with photos
  (`img/guests/*.jpg`, 480 px, from the invitation crops) and two lines each, no roles. All four
  confirmed they agree to be named and shown (user, 2026-10-29). Session cards still "to be announced".
- Felicitation: yellow box replaced by "A select group of school leaders will be felicitated …".
- Programme: "Download the programme (PDF)" → `downloads/guiding-lights-programme.pdf`.
- `film/guiding-lights.mp4` now holds the teacher's story film (same address for organisers).
- CSS/JS links `?v=7`. Tested at 375×812 and 1280 wide (story sync with music checked).
- Photo rights: Amala Akkineni's (Mango Music poster) and Dr Ashok's (news photo) are third-party;
  replace with official photos when they arrive.

## Website plan (agreed 2026-10-25; v1 built)
One page that scrolls, in this order:
1. **Opening (about 8 s, skippable):** dark screen. The three lines of the
   Brihadaranyaka Upanishad prayer appear one at a time, in Devanagari with
   transliteration and English beneath (no "Om" at the start, no "shanti" at the end):
   *asato mā sad gamaya / tamaso mā jyotir gamaya / mṛtyor mā amṛtaṃ gamaya*
   ("Lead me from the unreal to the real, from darkness to light, from death to
   immortality"). NBN Sir's portrait then fades in with "In remembrance of N. B. N. Sir".
   "Darkness to light" leads straight into the name **Guiding Lights**.
   - Chant audio plays **only when the visitor taps "Play chant"**. Phones block
     autoplay with sound, and many people will open the link in public.
   - A "Skip intro ›" button. The opening plays once per visit and is cut short for
     visitors who have reduced motion turned on.
   - Timings (set in `docs/v1/app.js`): without sound, the lines appear at 0.2 / 1.2 /
     2.2 s, the portrait at 4.2 s, and the site at 8 s. After "Play chant", the lines
     restart in time with the chant (1.0 / 7.3 / 13.7 s), the portrait follows at
     19.5 s, and the site opens 2.5 s after the chant ends.
   - Audio source to decide: best is a recording by an alumnus, teacher or the
     school, made for this. Never a clip taken from YouTube (copyright).
2. **Guiding Lights hero:** title, tagline, date, time, venue, and the school photo as
   the backdrop. Buttons: Add to calendar (.ics), Directions (map link),
   Register (only if needed), WhatsApp enquiry.
3. **In remembrance of N. B. N. Sir:** portrait, full name, years at the school,
   subject, a short tribute. Optionally 3–5 short memories from alumni (with consent).
4. **The concept:** from the WhatsApp note: what Guiding Lights is, the name, the
   tagline.
5. **Programme:** the timetable as real text (searchable, readable aloud by screen
   readers), not an image.
6. **The conversations:** cards for the Special Address, Fireside Chat, Panel and
   Keynote, each with its theme line. Speaker slots read "To be announced" and are
   filled in as speakers confirm.
7. **Felicitation:** for now, *who* is honoured (categories) and *why*. Names go up
   only after each honouree has agreed (DPDP Act: consent before publishing a name
   or photo). After the event this becomes "Educators honoured", with photos.
8. **Venue and entry:** address, map link, entry rules for the military station
   (ID, guest list). No photos taken inside the military station.
9. **Footer:** organised by alumni of SSKZM (OBA logo), WhatsApp button, share
   button, downloads of the poster and programme card.
After 21 Nov the same page becomes the record of the event: photos, highlight video,
list of honourees.

Cost ₹0 (GitHub Pages). The 13 MB promo film sits in the repo (well under GitHub's
100 MB file limit). Longer event recordings go on YouTube, never in the repo.

### Video ideas (from the poster)
1. **Site opening animation:** built in HTML/CSS, not a video file. Light on mobile
   data, and text stays editable.
2. **Promo film for WhatsApp Status:** done as a 45 s Remotion film (see "Video" above).
3. **"The teacher who shaped me":** 30–60 s phone clips from alumni and speakers about
   NBN Sir or a teacher who mattered. Shared one a day in the run-up. Matches the
   Fireside Chat theme and is the most shareable. Needs each person's consent.
4. **Speaker announcement cards** as each speaker confirms (stills or 10 s clips).
5. **Event day:** record the sessions (check that filming is allowed at the military
   station), then a 2–3 minute highlights film on YouTube, embedded on the site.

### Decisions
- [x] Chant: `asatoma-2.mp3`, recorded for SSKZM OBA; credit "SSKZM OBA" (2026-10-25)
- [x] Logos: OBA logo only (2026-10-25)
- [x] Registration form: not needed, attendance is by invitation (2026-10-25)
- [x] School photo: SSKZM OBA permission; credit "SSKZM OBA" (2026-10-25)
- [x] Address: `nbn.sskzmoba.org`, review copy at `/v1/` (2026-10-25)
- [x] Fonts: Libre Caslon (2026-10-25)
- [x] Removed from the site: the Upanishad reference note under the prayer, and the
      "The name" / "The tagline" headings (2026-10-25)
- [x] Mobile navigation: normal scrolling. No one-screen "pages", snap scrolling or
      per-section chevrons; a slim section menu was offered and not needed for now
      (2026-10-25)
- [x] Search indexing: v1 is `noindex`. Decide at launch (wa.me numbers in links are *(closed 13 Dec 2026: event held 21 Nov)*
      readable by search engines).
- [x] Honourees: name them before the event, or only after? *(closed 13 Dec 2026: event held 21 Nov)*

## Decisions (2026-10-25)
- **Separate project and repo**, not a worktree/subfolder of the Adventures site
  (`sskzmoba/fall-in`, adventures.sskzmoba.org). Reason: GitHub Pages allows one custom
  domain per repo; different audience, tone and lifespan; cleaner handover.
- Repo `sskzmoba/nbn-2026` (public, GitHub Pages, ₹0) and address `nbn.sskzmoba.org`
  (CNAME at ResellerClub, ₹0): both created 2026-10-25, see "Live addresses".
- Same approach as Adventures: plain HTML/CSS/JS, no build step, mobile-first,
  contacts behind WhatsApp buttons, any data collection via Google Forms only.
  Copy (don't share) useful CSS / logo (`img/oba-logo.png`) from the Adventures repo.
- Open question: allow search indexing? (Adventures is `noindex`; this formal,
  public-facing programme probably should be findable.)
- **Deadline:** event is 21 Nov 2026, so the site must be live by about 1 Nov to be
  worth sharing.

## Problems found in the current artwork (2026-10-25)
- OBA logo on the poster is misspelt ("ASSOCIATTION", "SANIK SCHOOL"). It looks
  AI-redrawn. Replace it with the real logo file.
- The school building image looks AI-generated. Confirm it matches the real campus,
  or use a real photo.
- No speaker, panellist or chief-guest names appear anywhere yet.
- Uneven spacing in the time column of the programme card (1:00 / 1:45 / 2:00 rows).
- The "Special Address" (Armed Forces) appears on the poster and programme card but not
  in the concept note. Is it part of the theme or a separate item?

## Inputs still needed from the user
- [x] Existing flyer + programme details (banner-1.jpeg, progamme-1.jpeg, concept note)
- [x] What to change in the banners (the user wants changes; specifics to come) *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Editable source of the artwork (Canva/Photoshop/AI tool?), or else rebuild it *(closed 13 Dec 2026: event held 21 Nov)*
- [x] NBN Sir portrait, school photo, school crest (2026-10-25)
- [x] OBA logo (2026-10-25)
- [x] Speakers: special address, fireside chat, panellists + moderator, keynote *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Who is felicitated (names or categories) and how they are chosen *(closed 13 Dec 2026: event held 21 Nov)*
- [x] About NBN Sir: N. Balakrishnan Nair, 1929–2016, SSKZM 1962–1989 (2026-10-25)
- [x] Attendance: by invitation (2026-10-25)
- [x] WhatsApp contact person(s) for enquiries (placeholder on the site for now) *(closed 13 Dec 2026: event held 21 Nov)*

## Work
- [x] Project folder + build.md + CLAUDE.md created (2026-10-25)
- [x] Flyer, programme card and concept note received (2026-10-25)
- [x] Source files organised into `_source/` (2026-10-25)
- [x] Website plan drafted (2026-10-25)
- [x] Go-ahead on the website plan + WhatsApp video (2026-10-25)
- [x] Site v1 built locally, tested at 375 px and desktop (2026-10-25). Yellow "[...]"
      boxes mark text still to come.
- [x] WhatsApp video v1 + link-preview image rendered (2026-10-25)
- [x] User listens to the video and website chant (mix levels, drone) *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Fonts switched to Libre Caslon in site + video; video re-rendered with
      "By invitation" (2026-10-25)
- [x] Repo created, Pages from `docs/`, DNS CNAME added, HTTPS certificate issued and
      enforced; review copy published at
      https://nbn.sskzmoba.org/v1/ (2026-10-25, user's request)
- [x] Round 2 changes (2026-10-25): website chant 1.2× with faster text, "Enter" →
      "Skip intro", "Military Station" removed from site, calendar file and video
      (video re-rendered); share section trimmed to the WhatsApp button
- [x] "Watch the film" button removed from the site; it repeated the page and cost
      13 MB of mobile data. The film is for WhatsApp sharing only (2026-10-25)
- [x] Mobile first screen fixed (2026-10-25): hero sizes scale with screen height (`svh`),
      buttons side by side; title, date, venue and both buttons fit on phones from
      360×600 up (checked 360×560 to 412×730; also iPhone SE in Safari, 375×548).
      Website chant back to 1.2×.
- [x] Mobile sections tightened (2026-10-25): phone-only rules (< 720 px) in styles.css:
      section padding 64 → 44 px, smaller NBN photo, compact cards, programme as a
      two-column list (time | session). Page at 375×667 went from 6,938 to about 6,000
      px; programme from 1.8 to 1.3 screens. No snap scrolling or forced one-screen
      sections (readability first). Desktop unchanged.
- [x] Website chant back to normal speed (user, 2026-10-25). Short screens (height
      ≤ 640 px, e.g. WhatsApp in-app browser on iPhone) show "Guiding Lights" on one line
      so both buttons fit; checked 360×460 to 412×730. CSS/JS links carry `?v=N`: raise
      it after every CSS/JS edit so phones do not use a cached old file.
- [x] Video B "Teacher's story" (piano, no prayer) rendered for team review (2026-10-26)
- [x] Team picks video B (story); website opening follows it (2026-10-29)
- [x] Organising group reviews /v1/; collect feedback *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Collect remaining inputs above; fill in the yellow boxes *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Revised poster + programme card *(closed 13 Dec 2026: event held 21 Nov)*
- [x] Live at the root address https://nbn.sskzmoba.org/ (user's go-ahead, 2026-10-30): `docs/v1/*`
      copied to `docs/` (except `film/`, which stays at `/v1/film/`), og:url/og:image point to `/`,
      still `noindex`. `/v1/` kept for links already shared. **Edit both copies** (or retire `/v1/`
      later) until then. Tested at 375×812.

## Folder note (8 Nov 2026)

Part of the SSKZM OBA projects under `D:\claudecode\oba\events\`. See `D:\claudecode\PROJECTS.md` for the map and `D:\claudecode\oba\platform` for platform-wide decisions.

## Mementos and certificate (mockups, 2026-11-10)
Vendor's catalogue photos in `_source/artwork/vendor/` (copied to `video/public/mementos/`, gitignored).
`video/src/Mementos.tsx`; outputs in `video/out/`: `mementoprincipal.jpg`, `mementoguest.jpg`, `certificate-sky.jpg`, `certificate-school.jpg`, `certificate-plain.jpg`.
- Principals: crystal CT-CR-015 (handshake, 7 × 3 in, ₹975), engraved **with each principal's name** (user,
  2026-11-10): OBA logo, GUIDING LIGHTS, tagline, name, school, place (e.g. Fr. Salvin Augustine / Loyola School /
  Trivandrum), "in recognition of your leadership and contribution to education", "In remembrance of N. B. N. Sir", 21 November 2026; base "Alumni of Sainik School Kazhakootam".
- Guests: crystal frame CT-CR-026 (10 × 7 in, ₹3,450), black printed panel, one per guest with their name:
  logo, title, tagline, "With gratitude to [name]", "for gracing the occasion with your presence and for
  sharing your vision for the future of education" (revised 2026-11-10, same for every guest), remembrance line with full name and years, venue and date, footer.
- Certificate for each principal (A4 landscape): "Certificate of Recognition", name, Principal, school,
  place, recognition line, venue and date, two OBA signatures (President, Convener; names to come).
  Revised 2026-11-10: all text on one centre line; OBA logo at the top; N. B. N. Sir's portrait as a gold
  medallion between the two signatures (where a seal sits), standing in front of the clock tower; gold corner
  ornaments. Revision 2 (user, 2026-11-10): the school building moved up behind the middle of the page,
  clear of the medallion. Compositions `CertificateSky` (pale morning-sky background with the building
  in near-natural colour; recommended), `Certificate` (cream, building warm-toned) and `CertificatePlain`;
  outputs `certificate-sky.jpg`, `certificate-school.jpg`, `certificate-plain.jpg`.
  Revision 3 (2026-11-10, for professional glossy printing on certificate paper): stronger blue over the
  whole page (`CertificateSky`), and `CertificateMeadow` (same sky above, soft green from the lawn down).
  Print files at 300 dpi (3508×2480): `certificate-sky-print.jpg`, `certificate-meadow-print.jpg`, and A4
  PDFs `certificate-sky-A4.pdf`, `certificate-meadow-A4.pdf` (`--scale=2`, then `jpg-to-pdf.js … 842`).
  Revision 4 (design review, 2026-11-10): soft pool of light behind the middle (and a lighter one behind the
  title) instead of a strong glow on each letter; deeper gold heading (#77510f); name 76 px in navy (example
  Fr. Salvin Augustine, Loyola School, Trivandrum); felicitation details on one smaller, lighter line under
  the recognition line; signature names and roles in navy. For real shiny gold, ask the printer about foil.
- Status: proposed to the user; not yet sent to the vendor.
- Canva kit (2026-11-10, user will also try Canva): `video/out/canva/` holds `certificate-background-A4.jpg`
  (composition `CertificateSkyBackground`: sky, building, light, border; no text; 3508×2480), `nbn-sir-medallion.png`
  (composition `Medallion`, transparent), `oba-logo.png` and `certificate-text.txt` (all the text, colour codes).
- **Refined certificate (preferred, 2026-11-10):** composition `CertificateRefined`, outputs
  `video/out/certificate-refined.jpg` and `certificate-refined-A4.pdf` (300 dpi). Type system: one family
  (Libre Caslon), Display only for "Guiding Lights" (64) and the principal's name (82); Text for everything
  else in two sizes (28, 22); italic only for the tagline; capitals only for the heading (Text 28, spaced);
  one gold #77510f, lines #c99a3c, text navy #0f2547; spacing in 12 px steps. The light behind the text is
  wider and lower, so the felicitation line reads clearly over the building (also in the Canva background).
  Revision (user, 2026-11-10: less empty space, larger text): sizes now 92 / 72 / 34 / 26; recognition line
  and felicitation details each on two lines; the felicitation details stay with the text, not by the footer
  (they would crowd the signatures and split the reason from the occasion).

## Registration form for alumni and former teachers (2026-11-12)
Invitation from the President to all alumni and former teachers to attend as hosts; entry to the military
area needs a list sent in advance, so everyone registers with a photo ID.
- Google Form "Guiding Lights: Registration for Alumni and Former Teachers" in the Drive folder
  NBN-Memorial-2026 (owner: the user's account). Short link https://forms.gle/y1c8Lp6h5Zxb9NJXA. Published to
  anyone with the link on 12 Nov 2026 (user's go-ahead).
  Built with a one-time Apps Script (an untitled project in the user's Apps Script). Questions: name as on ID,
  alumnus / former teacher (branches to roll no. + batch, or subject + years), WhatsApp mobile, photo ID type
  (Aadhaar, PAN, driving licence, voter ID, passport, defence / ex-servicemen card), ID number, vehicle (if
  known), lunch yes/no, consent. Email collected, copy sent to the responder, edits allowed. Header
  `video/out/form-header.jpg` (composition `FormHeader`, 1600×400; OBA logo on a white disc with a gold rim and soft gold glow at
  the left, added 12 Nov), navy theme #0f2547, Libre Caslon Text. Changing the header image resets the theme
  colour, so set navy again afterwards. The organisers later changed the title to "Guiding Lights (NBN Memorial
  2026): …" and the deadline to Tuesday, 17 November.
- Response sheet "Guiding Lights – Alumni and Teachers Registrations" (same folder): tabs Summary (counts,
  alumni by batch), Attendees (no ID numbers), Gate list (name, ID, number, vehicle, for the station), all
  formulas over "Form Responses 1".
- The form and sheet inherit the folder's sharing (about 23 people), so ID numbers are visible to all of them.
  Delete the responses after the event, as the form promises.

## Personal invitation for guests who attend (2026-11-12)
For guests invited to attend without felicitation (first one: Col Sidharth Karanbir Gurung, user's request).
Composition `InviteGuestCream` in `video/src/Invitation.tsx` (1080×1905, same design as the honoured
invitation): "The Sainik School Kazhakootam Old Boys Association cordially invites / [name] / to grace Guiding Lights, a
distinguished gathering of school leaders, eminent educators and inspiring speakers, honouring principals
from across Kerala", date, time and venue, "In the distinguished presence of" the three guests; no reply line (guests have confirmed; Col Gurung is the Station Commander, Pangode).
Output `video/out/invite-guest-gurung.jpg` (2160×3810). For another name:
`npx remotion still src/index.ts InviteGuestCream out/invite-guest-<name>.jpg --props='{"name":"…"}' --image-format=jpeg --jpeg-quality=92 --scale=2`
(a very long name may need a smaller size). Private invitation only (contains Dr Ashok's news photo).

## Invitation letter to principals on OBA letterhead (2026-11-13)
For principals to show their management when asking permission. One A4 page on the OBA letterhead
(header and footer from `OBA_Letterhead (2).docx`, EC-2026-27 folder in OneDrive), Georgia, signed by the
President, Capt (IN) K. M. Breeze Antony, with his signature (`Sign-Collaterals/KMBA-S.jpeg`) and the round OBA
seal (`SOBA-S.jpeg`, low resolution: 255×175) made transparent so the seal overlaps the signature.
- Text: date; "To" + **two lines that change per principal** (name, Principal / school, place); subject
  "Invitation to be felicitated at “Guiding Lights” on Saturday, 21 November 2026"; "Respected Principal,"; who
  OBA is and N. B. N. Sir; the invitation; date, time (felicitation at 1:00 PM, then lunch), venue; the three
  guests; entry by advance list (coordinator will ask for name and photo ID); request to confirm.
- Kit (local only, gitignored, as it holds the signature): `video/out/letters/kit/` (`make-letter.js` and the
  unpacked letterhead with `sign.png`, `seal.png`). New letter:
  `node make-letter.js letterhead ../invitation-letter-<name>.docx "Mr X, Principal" "School, Place" "13 November 2026"`,
  then export the PDF in Word (Save As PDF). Or open any letter's .docx and edit the two lines by hand.
- One command per principal (2026-11-13): `video/out/letters/kit/new-letter.ps1 -Line1 … -Line2 … -Slug …` (makes the
  .docx and the PDF via Word); project skill `.claude/skills/principal-letter` (local). Signature line now
  "Capt(IN) KM Breeze Antony" (no periods; user, 2026-11-13).
- Letters made: Sunil Chacko; 13 Nov (Kamal's confirmed list): Shahna Renjith, Reshma Raffi Mather, Praseetha Sajan,
  Anisha Sen, Biju Baby, Rachel Ignatius, Dr Shaniya John, Dr Shiny Mathew, Anitha Rajesh Kumar, Dr Nirmala A (Founder,
  "Respected Madam,"). 14 Nov (Arun Sathyan): Retna Satheesh, Sindhu S, Dr Shafi Thompson T, Dr Annamma George. 14 Nov (Pradeep): Jayasankar Prasad, R Giri Sankaran Thampi, Jose Mathew, G Sasikumar, Annie Cherian. 14 Nov (Pramod): Fr Dr Salvin Augustine SJ, Fr Jojo Vadakkeparampil CMI (both "Respected Father,"). 16 Nov: Pradeep's list remade with Mr / Ms in line 1, files `invitation-<mr|ms>-<name>.pdf` (Mr Jayasankar Prasad AR, Mr R Giri Sankaran Thampi, Mr Jose Mathew, Mr G Sasikumar, Ms Annie Cherian) plus new Ms Delcy Joseph, Sabarigiri International School, Chempazhanthy (still awaiting her confirmation). `new-letter.ps1` now takes `-Salutation` (default "Respected Principal,").
- **Dr Nirmala A, Shanthiniketan School, Peyadu, is honoured as "Founder", not "Principal"** (no longer the
  principal; user, 2026-11-13): letter (Line 1 "Dr Nirmala A, Founder", salutation "Respected Madam,"), memento,
  certificate and all other material. Added as row 60 (green, confirmed by Kamal) on the SORTED tab, 13 Nov.
- First: `video/out/letters/invitation-letter-sunil-chacko.docx` / `.pdf` (Mr Sunil Chacko, Bharatiya Vidya
  Bhavan, Kodunganoor, Trivandrum), checked: one page.

## Revised programme (2026-11-13)
Tea moved to 11:30–11:45; panel 11:45–12:45; keynote 12:45–1:15; felicitation 1:15–1:45 (was 1:00). Updated in:
- Letter template (`video/out/letters/kit/make-letter.js`): "felicitation at 1:15 PM"; "Enclosure: Programme" under the
  signature; **page 2 = Annexure: Programme** (small OBA logo header, no letterhead footer, typed table in the
  letter's Georgia / navy / gold). Chosen over attaching the flyer: matches the letter, prints in black and white,
  and the organisers' poster has known errors. First: `invitation-letter-sunil-chacko-v2.docx` / `.pdf` (2 pages).
- Programme chart (`Programme.tsx`): tea row added, times changed, cards now 1080×1700; `programme-navy.jpg`,
  `programme-cream.jpg`, `guiding-lights-programme.pdf` (420×661 pt) remade; PDF copied to `docs/downloads/`
  and `docs/v1/downloads/`.
- Website (`docs/` and `docs/v1/` index.html): tea-break row, new times, "Tea and snacks" removed from arrival.
  Tested locally at 375×812 and 1024 wide. Not yet pushed.
- Not changed: the organisers' original poster/programme card (no editable source).

## Speakers on the website (2026-11-14)
Session cards (both `docs/` and `docs/v1/`), "to be announced" replaced:
- Special Address: Col Prashant Sharma, Deputy Station Commander, Pangode ("Military Station" left out, as agreed).
- Fireside Chat: Smt Amala Akkineni, dancer, educator and actor; hosted by Kamal Krishnan P S, alumnus (2204/91), brand
  strategist and Professor of Practice (from his LinkedIn profile).
- Panel: Dr K. Vasuki IAS, Secretary to the Governor, Lok Bhavan, Keralam, and other panellists to be announced.
- Keynote: Dr B. Ashok IAS, Principal Secretary, Higher Education, Government of Keralam.
- Guest list: "Smt Amala Akkineni"; Dr Vasuki's post now "Secretary to the Governor, Lok Bhavan, Keralam".
Checked at 375×812 and 1280 wide. Pushed in 4efddca (with the revised programme of 13 Nov).

## Guest titles, letters and cards (2026-11-15)
- Titles (user, 2026-11-15): **Chief Guest** Dr B. Ashok IAS (keynote; presents the felicitations); **Guests of Honour**
  Smt Amala Akkineni (fireside chat), Dr K. Vasuki IAS and **Prof Dr Jancy James** (panel), all three join in
  felicitating the principals. Proposed **Special Guests**: Col Prashant Sharma (Special Address) and Col Abhishek Vohra,
  Principal, Sainik School Kazhakootam (honoured as a guest, not felicitated with the principals). Two more panellists to come.
- Prof Dr Jancy James (accepted): Founder Vice-Chancellor, Central University of Kerala; first woman Vice-Chancellor of a
  university in Kerala; former VC, Mahatma Gandhi University (source: St Teresa's College profile). Now retired.
- Guest letters: `video/out/letters/kit/new-guest-letter.ps1 -Config guests/<name>.json -Slug guest-<name>` (local kit;
  `make-guest-letter.js`, configs in `kit/guests/`; run with `powershell -ExecutionPolicy Bypass -File …`). Text: "Invitation to
  grace … as <title>", role paragraph per guest, entry via the coordinator; page 2 programme **with speakers' names**.
  Made: `invitation-letter-guest-{ashok,vasuki,amala,jancy}.pdf`. Dr Ashok and Dr Vasuki: printed, handed over in person
  (Manu and Pramod, 16 Nov); Smt Amala Akkineni and Prof Dr Jancy James: by email.
- Printed cards for Dr Ashok and Dr Vasuki (final, 2026-11-15): `video/src/GuestCard.tsx`, compositions `GuestCardFront` and
  `GuestCardBack` (defaults = Dr Ashok; Dr Vasuki via `--props`, see the comment in Root.tsx). DL shape (99 × 210 mm, 1080×2291),
  **two-sided**. Front (final, after a design review; user agreed): **plain typographic card on ivory**, no lighthouse or
  photo: fine double gold border, OBA logo, "The Sainik School Kazhakootam Old Boys Association cordially invites", the guest's
  name in gold, "to grace Guiding Lights", tagline, "In remembrance of N. B. N. Sir", diamond rules, "as <title>" with the role,
  date, time, venue, footer "An initiative by alumni of Sainik School Kazhakootam". Reason: classic and formal for senior
  officials, prints sharply, no AI art, matches the back. The Gemini lighthouse backgrounds (`_source/artwork/card-bg-gemini-
  {a,b,c,d-centre,e-left}.webp`, working copies in `video/public/card-bg*.{png,webp}`) are kept for mood pieces (WhatsApp, stage
  slides, website), not used on the card. Tried and dropped on the way: lighthouse top left (text half in the beam), centre
  spotlight ("a clone in the middle"), translucent navy panel, solid gold panel ("card inside card"). Back: programme with speakers on ivory, the guest's session in gold; footer with N. B. N.
  Sir's medallion ("In remembrance of N. B. N. Sir, 1929 – 2016") beside the OBA logo. One palette (navy, gold, ivory).
  "as Chief Guest" / "as Guest of Honour" (no "the"); "felicitating the principals" (user kept "principals", lowercase).
  Outputs `video/out/guest-card-{ashok,vasuki}-{front,back}.jpg` (2160×4582) and `.pdf` (281×596 pt). Print shop: 300 gsm matte,
  both sides, trimmed to DL. Rejected tries: cream one-sided; navy top with a drawn lighthouse and the school photo; lighthouse
  bottom left with the beam rising (user: guidance going away).
- Prof Dr Jancy James's photo: from her college profile (250 px), enlarged with `PhotoTune` (`video/src/PhotoTune.tsx`); background
  softened (blurred, toned down) behind a cut-out made locally with @imgly/background-removal-node (installed in a temp folder,
  not in the project). Face not altered. `docs/img/guests/jancy.jpg`. Replace if she sends her own photo.
- Website (both copies): fourth guest, Chief Guest / Guest of Honour labels, panel card names her with "two more panellists to be
  announced"; guests 2 × 2 from 720 px, four in a row from 960 px; CSS/JS `?v=9`. Checked at 375×812 and 1280 wide. Pushed live in ebac5a1 (15 Nov), verified.

## Speakers final, name style, contacts (2026-11-15)
- **Name style (user, 2026-11-15): Sainik School / military standard, initials together with no periods**, everywhere:
  Dr B Ashok IAS, Dr K Vasuki IAS, **NBN Sir** (Shri N Balakrishnan Nair), Capt(IN) KM Breeze Antony, Dr TR John, Kamal
  Krishnan PS. Changed in the website (both copies, incl. calendar file, share text, `og.jpg`), all Remotion sources,
  both letter templates, guest configs and the principal-letter skill. Re-rendered: guest cards, programme chart (+ PDF
  on the site), certificate-refined (+ A4 PDF), both mementos, link preview. **Not re-rendered** (already sent or in use;
  sources are updated): the films, invitations, felicitation cards, group pictures, Speakers cards, principal letters already made.
- Special Address: **Col Sidharth Karanbir Gurung, Deputy Commander, 91 Infantry Brigade** (replaces Col Prashant Sharma;
  not "Pangode Station").
- Panel: Dr K Vasuki IAS, Prof Dr Jancy James (Guests of Honour) and two **Distinguished Panellists**: **Dr TR John**, alumnus
  (1371/83), **Chief of Medical Services, Aster Medcity, Kochi** (confirmed by him, CV 15 Nov: MD, DNB Psychiatry; 22 years in
  Armed Forces hospitals); **R Abhilash**, founder of Bloombloom (a collaborative learning and talent ecosystem) and FEST – The
  School of Innovators; co-founder of e-Toilet and SheTaxi (his executive profile, 15 Nov).
- Order for organisers' documents: **Host** Capt(IN) KM Breeze Antony, President, SSKZM OBA (welcome, tribute, presides), listed
  above the guests, never among them, and not in the website's "distinguished presence" list. Then Chief Guest, Guests of
  Honour, Distinguished Panellists, Special Guests (Col Gurung; Col Abhishek Vohra, Principal, Sainik School Kazhakootam,
  Patron, SSKZM OBA).
- Contacts (user, 2026-11-15): **not on the website**. On printed material only: Sqn Ldr Pradeep Kumar (Retd), Lt Col Arun
  Sathyan, Kamal Krishnan PS, Col Pramod M (all four on attendee brochures). Guest cards carry one line: Kamal Krishnan PS,
  Coordinator. Numbers are kept out of this file (public repo).
- Website (both copies, `?v=11`): programme shows who speaks under each session (idea from last year's card); panel card names
  all four; contact buttons removed. Checked locally. Not yet pushed.
- Guest cards (Dr Ashok, Dr Vasuki) re-rendered: fronts with new name style, backs with the new speakers, vote of thanks and the
  coordinator line. Guest letters (all four) remade with the final programme page (Gurung, full panel, Arun Sathyan); Smt
  Amala Akkineni and Prof Dr Jancy James already have the earlier version, nothing resent.
- **Printed-material template:** the plain ivory guest card is the design for brochures for guests and attendees, goodies and
  stationery (user, 2026-11-15).
- Later on 15 Nov (all pushed live, verified): "More guests and speakers will be announced" removed; text block "Distinguished
  Panellists" / "Special Guests" under the four Guests of Honour, with 72 px photos (`img/guests/trjohn.jpg`, `abhilash.jpg`,
  `vohra.jpg`; originals in `_source/photos/speakers/`) and a navy "SKG" monogram for Col Gurung (**his photo is not to be
  published**; no Army or brigade insignia, no tricolour tile). Dr Vasuki's and Dr Ashok's photos re-cropped so all four faces
  match (`?v=2` on those images). CSS/JS `?v=13`. `PhotoTune` takes a `position` prop (used for Dr TR John's tall photo).
- Revised the same day (user: smaller photos looked like lower importance; titles show the order): all eight guests are now
  full guest cards of the same size, in order Chief Guest, Guests of Honour, Distinguished Panellists, Special Guests (two
  rows of four on desktop). Col Gurung's card has the navy "SKG" monogram (`.guest__mono`). The text block is gone. `?v=14`.
- 16 Nov (pushed live, verified): conversation cards list speakers one per line (bold name, post below, upright, under a thin
  rule; `.card__speakers`), short posts only; "In conversation with" / "Moderated by" as small gold labels. **Kamal Krishnan PS
  moderates the panel** (user, 16 Nov), also on the programme line. Guest card backs and guest letters do not yet name the
  moderator. Softened backgrounds (cut-out over a blurred, toned copy) on Col Vohra's, R Abhilash's and Dr Vasuki's site photos;
  R Abhilash's photo replaced with his 400 px version. CSS/JS `?v=15`.
- 16 Nov (pushed live, verified): conversation cards ordered Keynote, Panel Discussion, Fireside Chat, Special Address (user); the programme timetable stays in time order.

## Col Vohra, school teachers, A5 cards (2026-11-16)
- **Invite cards are now A5** (148 × 210 mm, two-sided; user, 16 Nov). Compositions `GuestCardFrontA5` / `GuestCardBackA5`
  in `GuestCard.tsx` (1080×1533; defaults = Col Vohra; `name` may hold "\n", `verb` "to grace" or "to", `mine` may be
  "felicitation"). Back programme now names the panel moderator. Outputs `video/out/a5/card-a5-{vohra,teachers,vasuki}-{front,back}.{jpg,pdf}`
  (2160×3066; PDF page 420 pt wide). Dr Vasuki's card remade at A5; Dr Ashok's stays DL (already printed).
- Col Abhishek Vohra: Special Guest; letter says that as Patron he is one of the hosts, joins the Chief Guest and Guests of
  Honour in felicitating the principals, and the OBA "would also like to honour" him (not "felicitate", which is for the
  principals). Card: "as Special Guest" / "Principal, Sainik School Kazhakootam and Patron, SSKZM OBA, joining the Chief
  Guest in felicitating the principals"; his felicitation slot in gold on the back.
- Teachers of Sainik School Kazhakootam: one common letter "through the Principal", as Special Invitees (same as former
  teachers); not felicitated. Common card "the Teachers of Sainik School Kazhakootam … as Special Invitees". The letter
  (user's text) has no line on the advance entry list.
- Letters via `make-guest-letter.js`, which now takes optional `subject`, `paras`, `time`, `closing`, `signoff`
  (configs `kit/guests/vohra.json`, `teachers.json`); programme page names the moderator. Outputs
  `video/out/letters/invitation-col-abhishek-vohra.pdf` and `invitation-teachers-sainik-school.pdf` (2 pages each).
- Later 16 Nov: Col Vohra's letter says "As the Head of the Institution" (capitals, user's choice). Shri R Abhilash
  (Distinguished Panellist): letter `video/out/letters/invitation-shri-r-abhilash.pdf` (config `kit/guests/abhilash.json`,
  default text plus a role line naming the other panellists) and A5 card `video/out/a5/card-a5-abhilash-{front,back}.pdf`.

## Principals' details form for organisers (2026-11-17)
To collect, per confirmed principal: name with title, designation, school and place, ~100-word bio, profile photo,
school photo, photo ID, vehicle, lunch, up to two companions (name, relationship, ID, lunch), status and notes.
Filled in **by the four organisers** (Kamal Krishnan PS, Lt Col Arun Sathyan, Sqn Ldr Pradeep Kumar (Retd), Col Pramod M),
not by principals (file upload needs a Google sign-in).
- One-time Apps Script `_source/forms/principals-details-form.gs` (gitignored): run `setup()` once at script.google.com.
  It makes a **new private folder** (not NBN-Memorial-2026, which ~23 people can see) with the form and the sheet
  "Guiding Lights – Principals details" (tabs Overview with ✓/missing per item, Gate list, Lunch count, Edit links), and
  a submit trigger that keeps each entry's edit link in "Edit links". Formulas find columns by question title.
- Apps Script cannot add file-upload questions: add "Profile photo" and "School photo" by hand after "Short bio",
  titles exact. Then share the folder with the four organisers only. Delete ID numbers after the event.
- Status: script written 17 Nov; not yet run.

## Programme revised, MC, 1991 Batch (2026-11-18)
- New programme (user, 18 Nov): 10:00 registration, tea and networking (no separate tea break); 10:30 inaugural (welcome,
  Capt(IN) KM Breeze Antony; Special Address, Col Gurung); 11:00–12:00 panel (moderated by Kamal Krishnan PS); 12:00–12:30
  fireside chat; 12:30–1:00 keynote; **1:00–2:00 felicitation, then vote of thanks (Lt Col Arun Sathyan), then group photographs**;
  2:00–3:00 lunch. **Master of Ceremonies: Col Pramod M.** Speakers split one per line where they fit.
- **"Supported by the 1991 Batch"** (they fund more than half the cost): website footer, programme PDF footer, A5 card fronts
  (under the initiative line), letters' programme page. Not on the opening screen (phone fit) or the letterhead.
- Website (both copies, `?v=16`): new timeline, MC and "Revised 18 November 2026" under the heading, footer line. Checked at 375 and
  1280 wide. Pushed in 4a0e6f8, verified live (both copies and the PDF).
- Remade: programme charts (`Programme.tsx`, cream + navy, PDF on the site), A5 cards for Col Vohra and the teachers (`PROGRAMME_A5`
  now takes "\n" in the speakers line), letters for Col Vohra (felicitation at 1:00 PM) and the teachers. `make-guest-letter.js` and
  `make-letter.js` carry the new programme for future letters. Not remade (already sent or printed): principals' letters, Dr Ashok's
  and Dr Vasuki's cards and letters, Smt Amala Akkineni's, Prof Dr Jancy James's and R Abhilash's letters and cards.
- Later 18 Nov (pushed in 180b898, verified live): "Supported by the 1991 Batch" also on the opening screen, under the two buttons
  (`.hero__support`; fits from 360×460 up without moving the buttons; a fixed floating footer was advised against). MC moved from
  under the Programme heading to after the timetable, at the left margin (`.programme__mc`: gold small-caps label, name in bold);
  only "Revised 18 November 2026" stays under the heading. CSS/JS `?v=17`. Cards, programme PDF and letters still show the MC at
  the top of the programme.

## Standees and MC line (2026-11-18)
- **Standees, 4 ft wide × 8 ft tall** (user, 18 Nov; 5 planned): `video/src/Standee.tsx`, compositions `StandeeTitle` /
  `StandeeTitleNavy` (Guiding Lights large, NBN Sir, date, venue, all eight guests by name in website order, no photos) and
  `StandeeProgramme` / `StandeeProgrammeNavy` (programme with speakers). Credit "An initiative by alumni … Supported by the 1991
  Batch" at the top of the title standee. No line-and-diamond dividers (user: looks like AI design). Recommended: navy for the
  roadside title standees (stand out in sun), ivory for the programme (easier to read close up); matte star flex, colour test strip.
- Print files `video/out/standee/print/guiding-lights-standee-{title,programme}-{navy,ivory}-4x8ft.pdf`: 50 × 98 in page
  (1-inch bleed each side), 5000 × 9800 px (100 dpi); `--scale=4`, then `jpgs-to-pdf.js … 3600x7056`.
- **MC as a plain line at the end of the programme**, styled like "Vote of thanks" (user, 18 Nov), not a label or bold name:
  website (`li.mc` in the timeline), standees, programme PDF (chart now 1080×1750), A5 card backs (Col Vohra, teachers), both
  letter templates; Col Vohra's and the teachers' letters remade. No separate host line for Kamal Krishnan PS (already named
  under the panel and fireside chat). Site pushed in 8a9d0a4, verified live.
- WhatsApp share text and link preview carry "supported by the 1991 Batch" (09991ab).

## Former teachers felicitated (2026-11-18)
Seven former teachers of Sainik School Kazhakootam who later headed schools are felicitated with the principals
(names on the Felicitation list tab of the registrations sheet). Memento (user, 18 Nov): name, then "Former Teacher /
Sainik School Kazhakootam" in place of school and place; their later schools are not named. `MementoPrincipal` takes
`school="Former Teacher"`, `place="Sainik School Kazhakootam"` (either may be empty). Mockup `video/out/memento-teacher-line.jpg`.
Certificates for them should read "Former Teacher, Sainik School Kazhakootam" (not yet made).
"In remembrance of NBN Sir" stays on the column for every memento (user, 18 Nov); moving it to the base with the alumni
line was tried (`base` prop, default off) and not chosen: the base is narrow and least read.
- Felicitation list changes (user, 18 Nov): Prem Chandran Nair removed; added Ms Sreekumari R (Principal, MMRHSS, Neeramankara;
  wording to confirm), Capt(IN) Paul Abraham (Retd) (Former Principal, Sainik School Kazhakootam) and **Col Abhishek Vohra**,
  who gets the **principals' memento** ("Principal / Sainik School Kazhakootam"), not a guest memento. Guest mementos: six speakers
  only (`video/out/memento-guests-text.txt`). Former teachers' last title and school to come (will replace "Former Teacher").
- Col Sidharth Karanbir Gurung gets **no memento** (user, 18 Nov): he gives the Special Address and leaves early.
- Memento Excel files for the vendor (18 Nov): `video/out/memento-guests.xlsx` (Template with [GUEST NAME]; tab "Guest names")
  and `video/out/memento-principals.xlsx` (Template with [HEAD NAME], [TITLE], [SCHOOL], [LOCATION]; tab "Heads", 32 rows,
  yellow rows need input). Former SSKZM teachers: TITLE "Former Principal"; Shri K Rajendran: Chief Academic Advisor, MGM
  Central Public School, Akkulam, Tvm. Rebuild: edit `video/out/memento-kit/principals.json`, then
  `powershell -ExecutionPolicy Bypass -File video/out/memento-kit/principals-xlsx.ps1` (Excel COM). The principals' memento now
  has a TITLE line, so the 3D mockup (`MementoPrincipal`) is not updated to match.
- Gate and photo standees (18 Nov, navy, 4 × 8 ft, same print setup): `StandeeGateNavy` (front gate: WELCOME, Guiding Lights,
  date, "10:00 AM · Cariappa Auditorium", six guests with website photos and roles, no Special Guests (user), "Invitees: please
  keep your photo ID ready"); `StandeePhotoTitleNavy` and `StandeePhotoNbnNavy` (a pair inside the auditorium for photographs:
  Guiding Lights / In remembrance of NBN Sir with portrait, years, the film's line and the four virtues; text in the top half,
  school building and sky below, no names or programme). PDFs `video/out/standee/print/guiding-lights-standee-{gate,photo-guiding-lights,photo-nbn-sir}-navy-4x8ft.pdf`.
  Reception keeps the ivory programme standee. Ask the station before placing the gate standee. Guest photos are 480 px (soft up close).
- Revised later 18 Nov (user): the **guest memento goes to all eight guests**, including Col Abhishek Vohra and Col Sidharth
  Karanbir Gurung (this replaces "no memento" for Col Gurung). Col Vohra is **removed from the principals' felicitation list**
  (32 named principals' mementos). Common guest line now "for gracing the occasion with your presence / and for your valued
  contribution / to this celebration of educators" (the "vision for the future of education" line did not fit the two Colonels).
- **UV printing, not engraving** (vendor, 19 Nov). Colour mockups for the vendor: `video/out/memento-uv-principal.jpg`
  (composition `MementoPrincipalUV`: frosted white panel printed on the column face, navy #0f2547 text, deep gold
  #9a6b1c for GUIDING LIGHTS and the rules, OBA logo in full colour, base line in gold; example Fr Dr Salvin Augustine
  SJ / Principal / Loyola School / Sreekariyam, with the TITLE line) and `video/out/memento-uv-guest.jpg`
  (`MementoGuestUV`: black panel, printed gold #c99a3c, white text, full-colour logo). Ask the vendor for white
  underbase, metallic or foil gold (optional) and one sample before the full run.
- **Road-entrance standee** (user, 19 Nov): composition `StandeeRoadNavy` (`Standee.tsx`), based on the photo-title standee
  with the logo 230 px, "Guiding Lights" 330, larger tagline; then (Option A, user 19 Nov) "Saturday, 21 November 2026", "Cariappa Auditorium, Pangode", "In remembrance of NBN Sir", "Supported by the 1991 Batch".
  Print file `video/out/standee/print/guiding-lights-standee-road-entrance-navy-4x8ft.pdf` (same print setup).
- **Welcome gate pair** (user, 19 Nov), navy, 4 × 8 ft, one each side of the gate (WELCOME on the left as people arrive):
  `StandeeWelcomeNavy` (from the gate standee, without the photo ID box and the remembrance line; logo 190, photos 210,
  new line "and the Principals and Educators we honour today, / with all our Guests and Invitees" (capitals, user)) and
  `StandeeWelcomeNbnNavy` (same top with "IN REMEMBRANCE OF" in place of WELCOME, NBN Sir medallion 600, years, the film's
  line, virtues, "Guiding Lights / Saturday, 21 November 2026"; same short school band). PDFs
  `video/out/standee/print/guiding-lights-standee-welcome-{guests,nbn-sir}-navy-4x8ft.pdf`. Put a small "Please keep your
  photo ID ready" notice at the gate or registration desk instead.
- **Photo pair inside the auditorium** (user, 19 Nov; replaces the 18 Nov photo-guiding-lights / photo-nbn-sir pair): right =
  `StandeeWelcomeNbnNavy` (same file as the gate, print twice); left = `StandeePhotoPairTitleNavy` (title standee without the
  NBN Sir block, gate-pair top with no heading, gold "Guiding Lights", date, time, venue, guests by name under their titles).
  PDF `video/out/standee/print/guiding-lights-standee-photo-pair-title-navy-4x8ft.pdf`. Place them either side of the group,
  not behind it. "Shri R Abhilash" corrected in the shared list; title standee PDFs (navy, ivory) remade.

## Badges (mockups, 2026-11-19)
- ID card data: `video/out/idcard-felicitated.xlsx` (tabs Felicitated: S.No, NAME, DESIGNATION, INSTITUTION = school and
  place on one line, NOTE; Card text). Built from `video/out/memento-kit/principals.json` by `video/out/idcard-kit/idcard-xlsx.ps1`.
  Yellow: Ms Sonia R and Ms Sandhya R (no institution), Ms Delcy Joseph (awaiting confirmation).
- Advice agreed: **no badges for the eight guests** (uniform, seniority); one liaison per guest, reserved seat cards.
  HONOUREE badge for the 32; HOST badge with name (and role) for organisers and volunteers; no phone numbers on badges.
- `video/src/Badges.tsx`: `HonoureeCard` (lanyard card, 4 × 6 in: navy band with logo and title, gold HONOUREE ribbon, name,
  designation, institution, date and venue strip) and `HostBadge` (6 cm round button badge: GUIDING LIGHTS / HOST on the rim,
  name in one or two lines, role). Honouree card has a small drawn lighthouse (not AI art) in light gold above the name; ribbon icon and full-height watermark dropped (user, 19 Nov: icon looked like a chess piece). A 6 cm round badge suits hosts only: too small for name + institution, and pins damage
  sarees and cassocks (ask for magnet backs). Samples in `video/out/badges/`.
- Standee guest order (user, 19 Nov): Dr K Vasuki IAS before Smt Amala Akkineni; Special Guests Col Sidharth Karanbir
  Gurung before Col Abhishek Vohra. Both lists in `Standee.tsx` (GUESTS, GATE_GUESTS). Remade: welcome-guests (gate left),
  photo-pair-title (auditorium left), title navy and ivory; final folder updated. The 18 Nov gate standee (not used) shares
  the list but its PDF was not remade.
- **Guest order for all further material** (user, 19 Nov): Dr B Ashok IAS, Dr K Vasuki IAS, Smt Amala Akkineni, Prof Dr
  Jancy James, Dr TR John, Shri R Abhilash, Col Sidharth Karanbir Gurung, Col Abhishek Vohra. Website (both copies) swapped
  Dr Vasuki and Smt Amala Akkineni (Special Guests were already in this order); pushed in 661be8c, verified live. Programme standee PDFs remade
  with "Shri R Abhilash" (standee no longer used). Invitation cards already sent: unchanged.

## Mr K Rakesh, PM SHRI Kendriya Vidyalaya, Pangode (2026-11-19)
Missed earlier; invited on 19 Nov as a **request** (he has not accepted yet). Added to the SORTED tab as row 61, Ser 59,
green (remark "Invited 19 Nov (letter sent as a request)"; contact and assigned organiser still blank).
- Letter `video/out/letters/invitation-letter-mr-k-rakesh.pdf`: subject "Request to accept felicitation …", apology for
  the short notice, no reply deadline, entry line "If you are able to accept …", guests named with titles (Chief Guest,
  three Guests of Honour). Made with `kit/make-letter-request.js` / `new-letter-request.ps1` (copy of the principal
  template with this wording; its programme page also has "Shri R Abhilash" and "Supported by the 1991 Batch").
- A5 card `video/out/a5/invitation-card-rakesh.pdf` (front + back; props `out/a5/rakesh-props.json`). `GuestCardFrontA5`
  now takes `plain` (title without "as") and a multi-line `verb`; A5 programme says "Shri R Abhilash".

## Vote of thanks after group photographs (user, 2026-11-19)
1:00–2:00 PM now reads "Felicitation, group photographs and vote of thanks" with group photographs before the vote of
thanks. Changed in: website (both copies; pushed in 9e991d4, verified live), `Programme.tsx` (charts and the site PDF
remade), `Standee.tsx` (programme standee PDFs remade), `GuestCard.tsx` A5 back, all three letter kits. Remade Mr K Rakesh's
letter and card. Not remade (already sent or printed): other cards and letters.

## Attendee list for the station (2026-11-19)
Word table (A4 landscape) for the station: pass no, name, ID type, full ID number, photo, remarks, "Seen" column. Built from the
WhatsApp export of "NBN GL Materials" (`D:\temp\NBN\pho\FullList`, not copied into the project) and the registration sheet's
Station list. Pass numbers: P (principals/heads), T (former teachers), A (alumni); companions P-01A etc. with "C/o". No guests,
no organisers yet. Shaded rows = details awaited. Companions without a portrait show their ID card image.
- Files (local only, gitignored, hold full Aadhaar numbers): `video/out/gate-list/attendees.json` (data),
  `make-gate-list.ps1` (Word COM build), `guiding-lights-attendee-list.docx` / `.pdf`, `img/`, `src/` (images from the Word files).
- Representatives: Mr Nibu Toms Ninan and Ms Fesna SR for Dr Annamma George; Ms Vidhya Anil for Mr Jayasankar Prasad AR.
- Delete the file, images and the WhatsApp export after the event.

## Direction standee (2026-11-19)
Turn-left standee for the circle where vehicles turn: composition `StandeeDirectionLeftNavy` (`Standee.tsx`; `Direction` also
takes `dir="right"`). Logo, "Guiding Lights", "Cariappa Auditorium", large gold arrow, "Turn Left", date; school band short.
Print file `video/out/standee/print/guiding-lights-standee-direction-turn-left-navy-4x8ft.pdf` (same setup as the other standees),
also in `final-2026-11-19/4-direction-turn-left/`.

## Honouree ID cards (2026-11-19)
Vendor size **55 × 87 mm**. Composition `HonoureeCR` in `video/src/Badges.tsx` (glow-only design, user's choice after several
rounds and an independent review): deep-blue sky with a warm glow behind "Guiding Lights" (the sun), OBA logo, gold HONOUREE
ribbon, name in Libre Caslon Text bold on a flat ivory panel with a gold frame, date and venue in a navy footer. No school
building (the honourees head other schools). 4 mm safe border, 7 mm clear at the top for a slot, 3 mm bleed.
`HonoureeCRPrint` adds bleed and crop marks. Print file `video/out/badges/id-55x87/guiding-lights-honouree-id-cards-55x87.pdf`
(33 cards + 1 blank; pages 73 × 105 mm; Mr K Rakesh added 19 Nov). Names from `video/out/idcard-kit/honourees.json`; Ms Sonia R and Ms Sandhya R as
"Former Teacher / Sainik School Kazhakootam". Rebuild: `sh video/out/badges/id-55x87/print/render-all.sh`, then
`jpgs-to-pdf.js`. We render the names ourselves (no vendor data merge). Earlier drafts (HonoureeID, HonoureeSky,
HonoureeLight) stay in the file, not used.
- 19 Nov: Mr K Rakesh, Principal, PM SHRI Kendriya Vidyalaya, Pangode, is felicitated (33 honourees): added to the memento
  list (`memento-principals.xlsx`, after Mr Jose Mathew) and the ID cards. Ms Sonia R and Ms Sandhya R now "Former Teacher /
  Sainik School Kazhakootam" in the memento list too. Ms Sreekumari R's school "MMRHSS and Sainik School, Neeramankara" is
  correct (user). He is not on the station attendee list (same campus).

## Keychain and host buttons (2026-11-19)
- **Keychain** (round, gift for honourees and guests): compositions `KeychainFront` / `KeychainBack` in `video/src/Badges.tsx`
  (600 × 600, transparent, scales to any size). Front: "Guiding Lights" in the glow, rim "SSKZM OBA" and "21 · 11 · 2026". Back
  (user, 19 Nov): the tagline only, in four lines; no OBA logo or NBN Sir (it is a gift for them). Outputs
  `video/out/keychain/keychain-{front,back}.png`. Size and printing method still to come from the vendor.
- **Host buttons**, 58 mm metal pin-back, gloss: composition `HostButton` (700 × 700 = 70 mm at 10 px/mm; face r 290 = 58 mm,
  blue runs on to 70 mm for the wrap edge; text inside 51 mm). Rim "GUIDING LIGHTS" / "HOST"; name in Libre Caslon Text bold;
  ranks and "(Retd)" smaller; optional role line. Made: Capt(IN) KM Breeze Antony (President, SSKZM OBA), Manu G, Sqn Ldr
  Pradeep Kumar (Retd), Kamal Krishnan PS, Archa G (office staff, no role), and a spare with no name. Lt Col Arun Sathyan and
  Col Pramod M are in uniform, so no badge. Files `video/out/badges/host-58mm/host-*.png` (1400 px); `guides-sample.png` shows
  the face edge (red) and safe area (green). Ask the vendor for their template size: some 58 mm machines cut 68–70 mm.
- Archa G added to the station list as O-01 (Office staff, SSKZM OBA), shaded: **ID type, number and photo awaited** from the user.
- **Alumni buttons** (user, 19 Nov): same 58 mm button, ivory (`HostButton` with `ivory`, `label="ALUMNUS"`), navy name, "<year> Batch"
  under it. Blue stays **HOST** for organisers (we host the guests and principals); ivory **ALUMNUS** for registered alumni. 18 named
  from the station list (alumni group of `out/gate-list/attendees.json`; spouses left out) and 5 plain with the OBA logo (`logo`) for
  surprise arrivals. Files `video/out/badges/host-58mm/alumni/alumnus-*.png`; props in `alumni/props/`. Sreelal VB has no batch yet.
- **Final button wording** (user, 19 Nov): top rim "SAINIK SCHOOL KAZHAKOOTAM" on both (`top` prop; "Guiding Lights" left to the
  standees and stage). Navy bottom rim **ORGANISER**: Capt(IN) KM Breeze Antony (President, SSKZM OBA), Manu G, Sqn Ldr Pradeep
  Kumar (Retd), Kamal Krishnan PS, Archa G ("SSKZM OBA Office"), 1 spare with the logo; files `host-58mm/organiser-*.png`.
  Ivory bottom rim **ALUMNUS**: 17 named (Pradeep Kumar P = Sqn Ldr Pradeep Kumar, so he has only the navy one) + 5 plain;
  `host-58mm/alumni/`. Total 28 buttons.
- **Final buttons (19 Nov):** top rim back to "GUIDING LIGHTS" (the logo already names the OBA and the school), OBA logo 10 mm
  above every name. Navy ORGANISER 5 named + 2 spare; ivory ALUMNUS 17 named (Sreelal VB 1991 Batch) + 5 plain.
- **Print folder:** `video/out/PRINT-2026-11-19/` (local, gitignored) gathers all the files for the printers: standees, honouree ID
  cards, buttons, keychain, memento lists, with `README-for-printer.txt`.
- **ID card name breaks** (user, 19 Nov): names break where we choose ("\n" in the props), never by wrapping. Rule: title and first
  name on line 1, surname with its initials or suffix on line 2 (no initials alone). Split: Ms Anitha / Rajesh Kumar, Ms Reshma /
  Raffi Mather, Mr Jayasankar / Prasad AR, Mr R Giri Sankaran / Thampi (user), Dr Shafi / Thompson T, Dr Rajan / K Varughese,
  Fr Dr Salvin / Augustine SJ, Fr Jojo / Vadakkeparampil CMI, Capt(IN) / Paul Abraham (Retd). The other 24 stay on one line, sized
  to fit. PDF remade and copied to `PRINT-2026-11-19`.
- **Ms Lekshmi Nair, Principal, Doon Public School, Vazhuthacaud** (user, 19 Nov): memento only (principals' memento list, after
  Mr K Rakesh; now 34 heads). Her husband, Col Rajesh Nair, receives it on her behalf. No ID card, no station-list entry (user). `memento-principals.xlsx` rebuilt and copied to `PRINT-2026-11-19`.
- Spares (user, 19 Nov): ID card PDF now 33 named + 3 blank (36 pages); principals' memento list 34 named + 2 spare rows (full
  common text, no name, title, school or place). Both copied to `PRINT-2026-11-19`.
- **Programme PDF on the website is now the navy version** (user, 19 Nov; pushed in 254be50, verified live at `/downloads/` and
  `/v1/downloads/`). Navy PDF also at `video/out/guiding-lights-programme-navy.pdf`.
- **Programme with speakers** (user, 19 Nov): compositions `ProgrammeSpeakers` (navy) / `ProgrammeSpeakersCream` (1080×2110) in
  `Programme.tsx`; speaker lines upright under each italic session line (Breeze Antony, Gurung, the four panellists and the moderator,
  Amala Akkineni with Kamal Krishnan PS, Dr Ashok, Lt Col Arun Sathyan for the vote of thanks). Outputs `video/out/programme-speakers-
  {navy,cream}.jpg` and `guiding-lights-programme-speakers-{navy,cream}.pdf` (420×821 pt); copies in `PRINT-2026-11-19/6-programme/`.
  On the website as the programme PDF since a8a1e24 (navy, user 19 Nov), verified live.
- Station list update (19 Nov evening): Archa G (O-01) Aadhaar and photo added; photos for Aravind Thankappan (A-04) and Syam Jacob
  Samuel (A-17) from `D:\temp\NBN\pho\FullList\Others` (copied to `gate-list/src/others/`); new **T-03A Laksmi PS**, Model Public
  School, Pallippuram, comes with Shri Manoj P (WhatsApp from Col Pramod M, 6:00 pm), photo only, ID awaited. 68 people. Delete
  `D:\temp\NBN` after the event too.
- Station list update (19 Nov, 11 pm, from NBN GL Materials): Ms Anitha Rajesh Kumar (P-02) Aadhaar and photo; Dr Shiny
  Mathew (P-22) photo (ID still awaited); Mr R Giri Sankaran Thampi (P-15) photo and KVS staff card (ask for Aadhaar in case
  the station wants a govt ID); Ms Deepa Thankachan (P-19A) ID image as photo; Ms Delcy Joseph's vehicle KL01 CG 6868 (Innova
  Crysta). Images in `gate-list/src/others/`. 68 people, 10 pages.
- Station list check (20 Nov): export `NBN GL Materials-v2` ends 10:15 pm 19 Nov, nothing new; list kept as is (68 people, 17
  shaded). Final rebuild later on 20 Nov from a fresh export; add photographer Ratheesh as M-01 when his ID comes.
- ID cards, larger text (user, 20 Nov): school line 22 → 27 px (about 7.5 pt at 55 × 87 mm), designation 23 → 26 px. Longest
  cases (two-line name with a three-line school) checked: they fit inside the frame. All 34 re-rendered; PDF (36 pages) and the zip in
  `PRINT-2026-11-19/2-honouree-id-cards-55x87/` replaced.
- **Alphabetical order, titles ignored** (user, 20 Nov): Fr, Dr, Mr, Ms, Shri, Capt(IN) are no longer read as first names, so
  Fr Jojo sorts under J and Fr Dr Salvin under S. Order: 26 principals, then SSKZM: former Principal (Paul Abraham), former
  teachers who went on to head schools (K Rajendran, Manoj P, MG Francis, NG Babu, Rajan K Varughese), former teachers (Sandhya R,
  Sonia R), then Col Abhishek Vohra (Patron OBA) last. Re-sorted: `memento-kit/principals.json` → `memento-principals-sorted.xlsx`
  (copy `PRINT-2026-11-19/5-memento-lists/memento-principals_sorted-2026-11-20.xlsx`, since `_final` was open in Excel);
  `idcard-kit/honourees.json` and the ID card files renumbered 01–33, PDF and zip in `PRINT-2026-11-19/2-…` replaced; station list
  P passes renumbered P-01 … P-24 in the same order (T, A, O groups unchanged). Originals in `video/out/_backup-2026-11-20/`.
- Station list (20 Nov): two registered alumni were missing and are added: A-02 Ajith Kumar Surendran and A-15 Premachandran
  Pillai (alumni renumbered A-01 … A-20). **70 people, 10 pages.** They need ALUMNUS buttons from the plain spares.
- **Felicitation and participants workbook** (20 Nov): `video/out/guiding-lights-felicitation-and-participants.xlsx`, tabs
  *Felicitation order*, *All participants* (lunch Yes / No / To confirm, Veg / Non-veg) and *Meal count* (formulas). 35 felicitated,
  91 rows, lunch 78 yes, 9 to confirm, 4 no. Rebuild: in `video/out/participants-kit/`, `node participants.js` then
  `powershell -ExecutionPolicy Bypass -File participants-xlsx.ps1`. No ID numbers in it.
  Update (20 Nov, ~11:00, user): Col Gurung, Sreelal VB, Deepa Asok Kumar and the SSKZM Vice Principal and Administrative Officer
  are coming: lunch now **83 yes**, 4 to confirm (Kumari Preetha PR; guests' drivers and staff; SSKZM teachers; volunteers), 4 no.
  WhatsApp refresh (20 Nov, ~12:50): no new IDs (NBN GL Materials last message 8:09 am), so the gate list is unchanged. Main group:
  catering fixed at **100 people, 110–120 plates** (user to Arun, 12:15–12:26; Arun going ahead). Manu: Dr Ashok and Dr Vasuki each
  come with a driver, PSO and gunman: 6 rows added, lunch now **89 yes**, 4 to confirm, 4 no (97 rows).
- **Stage slides v9** (20 Nov): 7 session backdrop slides that stay on screen while a session runs (content in the top two-thirds,
  no bios, no times except arrival): 1 Arrival, 8 NBN Sir tribute (Breeze), 12 Special Address (Gurung), 20 Panel, 24 Fireside,
  27 Keynote, 30 Felicitation holding; last slide retitled "Thank you for joining us". 73 slides, new "Arrival" section. Files
  `stage-slides/guiding-lights-stage-slides-v9.pptx` / `.pdf` and a one-page operator cue sheet `…-v9-cue-sheet.docx` / `.pdf`
  (gold rows = backdrops). Kit updated; cue sheet script `cue.ps1` is in the scratch deck folder only.
  Slide 30 (user, 20 Nov 1 pm): "Presented by the Chief Guest, Dr B Ashok IAS, / with the Guests of Honour and Special Guests" (all
  on stage, the Chief Guest hands over each memento); v9 files remade.
  Slide 27 keynote backdrop: photo kept but smaller (1.7 in wide; user, 20 Nov: "keep photos everywhere, don't enlarge low-resolution
  ones"); `oneSpeaker()` takes an optional photo width. v9 remade.
- **Stage slides v10** (20 Nov, v9 was open in PowerPoint): slide 72 is now the **National Anthem lyrics** (Devanagari in Nirmala UI
  above Roman, two columns, plain navy, no flag), replacing "Please rise". **Audio is separate**: the official 52 s recording is played
  by the sound desk, not embedded. Files `stage-slides/guiding-lights-stage-slides-v10.pptx` / `.pdf` and `…-v10-cue-sheet.docx` / `.pdf`
  (one page; made with `cue2doc.ps1` from `out/cue-sheet.html` in the scratch deck folder). Kit `build.js` updated.
  Karaoke-style anthem video: dropped (user, 20 Nov). The auditorium in the station has the official recording, so the plain
  lyrics slide (v10, slide 72) stays and the station plays the audio. Nothing downloaded.
- **Live stream banner** (20 Nov): `LiveProgrammeWide` in `GuestCard.tsx`, 1920×1080 navy, identity on the left (logo, title,
  NBN Sir medallion, date, venue, 1991 Batch), programme with speakers on the right (from `PROGRAMME_A5`). Files
  `video/out/live/live-programme-1920x1080.png` / `.jpg` and `live-programme-3840x2160.png` (4K).
- **Stage slides for the MC** (20 Nov): `video/out/stage-slides/guiding-lights-stage-slides.pptx` (63 slides, 21 MB, 16:9,
  Georgia; PDF copy beside it). Title, the 45 s film (embedded), NBN Sir, programme, guests; then a programme slide with the
  current item highlighted before each part; a slide per guest with a short bio; felicitation dividers and one slide per honouree
  in the order above (portrait, school photo band where sent, short bio, "received on behalf" line); Col Vohra; congratulations,
  vote of thanks, National Anthem, thank you. Speaker notes carry the name to read, school and bio. No photo yet: Biju Baby, Lekshmi
  Nair, Rachel Ignatius, Shaniya John, Sandhya R, Sonia R, Col Gurung, Kamal Krishnan PS (a gold monogram instead). Bios from what
  each person sent in the NBN GL Materials group, or a short line from public records; no school photos taken from the internet.
  Rebuild: `video/out/stage-slides/kit/` (`node build.js`; needs pptxgenjs, `npm install pptxgenjs@3.12.0` in that folder).
- Stage slides v2 (20 Nov, user feedback): "Supported by the 1991 Batch" on the title and thank-you slides; Master of Ceremonies
  (Col Pramod M) in a silver block across the foot of every programme slide; Kamal Krishnan PS photo (`D:\temp\NBN\pho\FullList\
  Others\KamalKrishnan.png`) in a **silver** frame (moderator = silver, guests and honourees = gold), shown apart from the four
  panellists; new fireside-chat slide (Amala Akkineni in conversation with Kamal); sharper Fr Dr Salvin photo
  (`gate-list/src/salvin/salvin-portrait-2.jpg`). Saved as `stage-slides/guiding-lights-stage-slides-v2.pptx` (64 slides; the first
  file was open in PowerPoint). Gate list now has a running **S.No** (1–70) before the pass number.
- Rule (user, 20 Nov): every refresh from the WhatsApp group updates the gate list, the participants workbook and the stage slides
  together.
- WhatsApp Web refresh (20 Nov, ~5 am, via the user's Chrome; the built-in browser is refused by WhatsApp): NBN GL Materials has one
  new item since export v2: Ms Anisha Sen's Aadhaar (P-01), now on the station list (16 rows still shaded, 70 people, 10 pages).
  NBN Memorial Event 2026 (19 Nov afternoon → midnight): "Supported by 1991 Batch" finalised for standees and brochure, not the
  memento (Breeze: a batch matters only internally, not to dignitaries); Ratheesh Photographer contact shared, ID still awaited;
  Arun asks for the final approximate strength for the caterer (workbook: 78 yes + 9 to confirm = 87, plus guests' staff);
  `Dy Cdr.pdf` (Col Gurung, script may change) not opened; online streaming to be checked on 20 Nov. Workbook and slides unchanged.
- Stage slides v3 (20 Nov): "The Organising Team" slide after the vote of thanks: on behalf of SSKZM OBA, led by its President
  Capt(IN) KM Breeze Antony; Sqn Ldr Pradeep Kumar (Retd), Convener; Col Pramod M, Lt Col Arun Sathyan, Kamal Krishnan PS, Manu G,
  Vinod V (rank order; no batch or roll numbers); thanks to the OBA office, volunteers, the school and all alumni; "Supported by the
  1991 Batch" (same wording as standees; on title, team and closing slides only). `stage-slides/guiding-lights-stage-slides-v3.pptx`
  (65 slides) and PDF.
- Stage slides v4 (20 Nov, user's go-ahead): **Invocation** slide right after the title: the prayer film (asato mā sad gamaya…,
  chant recorded for SSKZM OBA) cut to 30.5 s, ending on the "Guiding Lights" title with a 1.5 s fade
  (`video/out/guiding-lights-invocation.mp4`, cut with the full ffmpeg on PATH). It stops before the 25 Oct sessions card, which
  still shows the old order (fireside before panel). The teacher's story film and the NBN Sir slide moved into the welcome and tribute
  (after Breeze Antony's slide), so the two films are not back to back. Both videos start by themselves 0.3 s after their slide
  appears (`kit/autoplay.ps1`, PowerPoint COM, run after `node build.js`). `stage-slides/guiding-lights-stage-slides-v4.pptx`
  (66 slides, 23 MB) and PDF; both films also separately in `stage-slides/films/` for the organisers' USB stick.
  To confirm with the committee and MC: opening with the invocation (not in Col Pramod's script).
- Stage slides v5 (20 Nov): **widescreen invocation** `video/src/InvocationWide.tsx` (composition `InvocationWide`, 1920×1080,
  30.5 s): same chant and line timings as the prayer film, prayer lines centred, NBN Sir's portrait with the words beside it, then
  "Guiding Lights" in one line over the school building, fade to black (sound fades 28.5–30.5 s). Render: `npx remotion render
  src/index.ts InvocationWide out/guiding-lights-invocation-wide.mp4 --codec=h264 --crf=18` (9 MB). Fills slide 2 full-screen and
  starts by itself. `stage-slides/guiding-lights-stage-slides-v5.pptx` (66 slides) and PDF; `stage-slides/films/` holds
  1-invocation (widescreen and 1b vertical) and 2-teachers-story.
- Stage slides v6 (20 Nov): panel slide caption for Dr TR John now "Chief of Medical Services, Aster Medcity" (official spelling
  Medcity). v6 pptx and PDF.
- Stage slides v7 (20 Nov): on the panel slide, an italic line "Alumnus, SSKZM (1983 Batch)" under Dr TR John and "(1991 Batch)"
  under Kamal Krishnan PS (`alum` field in `gridAt`). v7 pptx and PDF.
- ID cards 55 × 87 (20 Nov, 10:20): everything but the name enlarged for reading at a distance: title 26 → 33 px (about 9.4 pt),
  school 27 → 34 px (9.6 pt; 31 px when the name takes two lines and the school is over 50 characters), HONOUREE 25 → 28,
  tagline 17 → 21, footer 16 → 20; school lines balanced (`text-wrap: balance`). All 33 cards checked; PDF (36 pages) and zip
  in `PRINT-2026-11-19/2-honouree-id-cards-55x87/` replaced; old PDF in `_backup-2026-11-20/`.
  Title "Guiding Lights" made legible (20 Nov, 10:30): thin navy outline (`-webkit-text-stroke` 2 px, stroke behind the fill)
  and darker shadow; the sun glow moved up behind the logo and dimmed (cy 150 → 112, opacity 0.8 → 0.6), so the title sits on
  mid-blue. 58 px. All cards, PDF and zip remade.
- **Notepad cover for the principals** (20 Nov): A5, spiral-bound. `NotepadCoverA5` in `GuestCard.tsx` (compositions
  `NotepadCoverA5`, 1080×1533, and `NotepadCoverA5Print`, 1124×1577 with 3 mm bleed). Same look as the A5 card front: ivory,
  double gold border, OBA logo, title, NBN Sir medallion, date and venue, alumni footer. Everything 14 mm inside the trim on all
  sides (spiral edge not yet known). Print file `out/PRINT-2026-11-19/7-notepad-cover-a5/guiding-lights-notepad-cover-a5.pdf`
  (154 × 216 mm page = A5 + 3 mm bleed, no crop marks). **Navy version chosen** (user, 20 Nov): prop `navy`, compositions
  `NotepadCoverA5Navy` / `NotepadCoverA5NavyPrint`, file `…/guiding-lights-notepad-cover-a5-navy.pdf` (ivory one kept as an option).
  **Spiral on the top edge** (user). **Back cover** = programme (`NotepadBackA5`, navy, felicitation row marked; compositions
  `NotepadBackA5Navy` / `NotepadBackA5NavyPrint`), reads upright when the pad is turned over side to side. Final print files in
  `PRINT-2026-11-19/7-notepad-cover-a5/`: `guiding-lights-notepad-a5-navy-front-back.pdf` (2 pages) plus front and back separately,
  rendered at `--scale=3` (3372×4731 px, about 556 dpi, JPEG 96). Ivory front moved to `ivory-option/`. **Final pair** (user, 20 Nov): navy front + ivory back (`NotepadBackA5Ivory` /
  `NotepadBackA5IvoryPrint`), `guiding-lights-notepad-a5-navy-front-ivory-back.pdf`; the navy back is in `navy-back-option/`. Inner pages: plain or
  ruled, the printer's stock.
- **MC honouree list** (20 Nov): `video/out/guiding-lights-mc-honouree-list.docx` and `.pdf` (A4, 3 pages, 35 names in calling
  order, five coloured section bands, "received on behalf" line in bold under the name, orange row = someone else receives it,
  yellow = to confirm). Rebuild in `video/out/participants-kit/`: `node mc-list.js`, then `mc-list.ps1` (Word). Reads `data.json`.
- Gate list (20 Nov, 10:15): Mr Biju Baby (P-05) Aadhaar added (forwarded 8:04 am; photo still awaited); Dr Shaniya John (P-20)
  ID taken from her PDF (front of the card cropped into the photo column). PDFs rendered with `Windows.Data.Pdf` (scratch
  script pdf2png.ps1; copy in `gate-list/src/pdf/`).
- Stage slides v8 (20 Nov): fuller bios on the slides of Dr TR John (from the Aster Medcity profile: psychiatrist, more than two
  decades, adults and children, mood disorders, stress, women's mental health, postgraduate teacher in the Armed Forces and Kerala;
  years of experience differ between listings, so not given exactly) and Kamal Krishnan PS (from his Bizlitfest profile: Times of
  India, Mathrubhumi, Radio Mango, Hutch, created MBIFL, T-Hub mentor, United Way Hyderabad board; to confirm with him).
  `stage-slides/guiding-lights-stage-slides-v8.pptx` and PDF are the latest.
- WhatsApp refresh (20 Nov, ~2:20 pm): the user forwarded the Aadhaar cards of the **2 live-streaming crew** to NBN GL Materials
  (2:13 pm). New gate-list group "Live stream crew (engaged by SSKZM OBA)": **C-01 Mr Akhil BL**, **C-02 Mr Sujith SR** (card
  photos rotated upright, `gate-list/src/wa/akhil-bl.jpg`, `sujith-sr.jpg`). **P-05 Biju Baby** now has his card image (it shows his
  photo; `src/wa/biju-baby.jpg`), so nothing is awaited for him. Gate list: 72 people, 11 pages (backup
  `attendees.before-2026-11-20-1430.json`). Workbook: both crew added under OBA (lunch Yes): 101 rows, lunch 93 yes, 4 to confirm,
  4 no. Stage slides unchanged (no change to honourees or guests). Cariappa auditorium group and Pradeep's chat: nothing for the gate.
  Still awaited for the gate: IDs of Ratheesh (photographer) and of the SSKZM Vice Principal and AO, if they need passes.
  Files renamed **`guiding-lights-attendee-list-v2.docx` / `.pdf`** (user, 20 Nov) so the refreshed list is not confused with the
  one sent earlier; make-gate-list.ps1 now writes the v2 names (raise the number for the next version sent out).
  Mr K Rakesh (KV Pangode, inside the campus) needs no station pass (user, 20 Nov); like Ms Lekshmi Nair, he is on the MC list but
  deliberately not on the gate list.
  Header now ends "· v2, 20 Nov 2026"; pass-number key adds "C = live stream crew".
- Stage slides **v11** (20 Nov, user): "Convener" title removed under Sqn Ldr Pradeep Kumar (Retd) on the Organising Team slide
  (71); he stays on his own line above the rest of the team, as his name is not on the programme. Team line moved up to close the
  gap. Files `stage-slides/guiding-lights-stage-slides-v11.pptx` / `.pdf` / `-v11-cue-sheet.docx` / `.pdf` (v10 was open in
  PowerPoint). 73 slides, otherwise unchanged; `kit/build.js` updated.
  Then (user, same day, v11 overwritten): his name in ivory, 28 pt (was gold, 32 pt), so the slide reads as one team with its first
  name on its own line, not a leader and team.
  Then (user, v11 overwritten again): two equal ivory rows, 25 pt: "Col Pramod M · Sqn Ldr Pradeep Kumar (Retd) · Lt Col Arun
  Sathyan" and "Manu G · Kamal Krishnan PS · Vinod V": the centre column is the place of honour (Pradeep Kumar above Kamal
  Krishnan, the main host; user, 20 Nov).
- Stage slides v11, anthem (user, 20 Nov): slide 72 is back to the plain **"Please rise / National Anthem"** title (no lyrics), as
  the auditorium plays the anthem with the flag on its own system (Arun, WhatsApp 1:55 pm). Presenter note and cue sheet line say:
  MC announces, auditorium AV plays the anthem and flag, then switches back to the deck for the closing slide. **Agree this handover
  with the auditorium AV person before the event.** Lyrics version kept in `stage-slides/kit/build-with-anthem-lyrics.js` (and v10).
  v11 PPTX, PDF and cue sheet remade (73 slides).

## Live link set (20 Nov 2026)
- YouTube live: https://youtube.com/live/3oP4N9b-r1Q (scheduled 21 Nov, 10:00 AM). Pasted into `data-video` in both
  `docs/index.html` and `docs/v1/index.html`. Tested at 375×812: section shows, hero button reads "Watch live",
  the embed plays in the page (YouTube shows "Live in 17 hours", so embedding is allowed). Commit and push only on the
  user's go-ahead. Pushed 20 Nov (commit 9298f33) and checked live at 375 px. After the event: set `data-mode="recording"` in both copies.
- Community WhatsApp message points to https://nbn.sskzmoba.org/#live (send only after the push is live).
- Laptop fit (20 Nov, pushed as 9476230; video min 480 px wide so a phone held sideways still gets a usable player): on screens ≥ 720 px wide the live section (heading, video, YouTube button) now fits
  one screen height: player width = min(880 px, (100svh − 290 px) × 16/9), section padding 36 px. Checked 1366×650, 1536×730,
  1920×950; phones unchanged. CSS `?v=23`, both copies. Community message says the stream starts at 10:30 AM.

## Stage slides v12 (20 Nov 2026)
- Removed the fireside "overview" slide (v11 slide 22: Amala Akkineni and Kamal Krishnan side by side), which repeated
  the Fireside Chat backdrop two slides later; and Ms Sonia R's felicitation slide (user's request). 71 slides.
- In v12: 21 programme (fireside), 22 Amala intro, 23 Fireside Chat backdrop; SSKZM educators 58–64 (Sandhya R last),
  Col Vohra 65, anthem 70. Films autoplay on slides 3 and 9 (checked by the autoplay script).
- Files in `video/out/stage-slides/`: `guiding-lights-stage-slides-v12.pptx`, `.pdf`, `-v12-cue-sheet.docx` and `.pdf`.
  v11 superseded: replace it on the laptop and USB. Build sources: `kit/build.js`, `kit/content.js`; cue sheet
  from `cues.json` by `cue-html.js` (scratchpad).
- Ms Sonia R is still on the gate list, MC list, workbook and memento list: removed from the slides only, pending the
  user's word on whether she is attending.
- **Sonia R removed everywhere (user, 20 Nov).** Backups in `video/out/_backup-2026-11-20/before-sonia/`. Gate list now
  **v3** (71 people, 10 pages; pass T-08 left unused so other passes don't change); MC list saved as
  `guiding-lights-mc-honouree-list-v2.docx/.pdf` (the old file was open in Word; `participants-kit/mc-list-v2.ps1` writes
  the v2 name); workbook 100 participants (lunch 92 yes, 4 to confirm, 4 no); felicitation 34; memento list
  (`memento-principals-sorted.xlsx`) and ID card list (`idcard-felicitated.xlsx`) remade. Her printed ID card and memento
  (if made) are simply not used.

## Google Slides copy of the stage deck (20 Nov 2026)
- Google Slides "Guiding Lights stage slides v12 (without films)" in the user's My Drive (not shared):
  https://docs.google.com/presentation/d/1t8a0EC6WaFlMkAetrbB6TWVmC_S1eB7-hGzgQLnRkS8/edit . 69 slides: the invocation film slide and the
  teacher's-story film slide removed, and the notes and cues that mention them reworded. For reviewing only; the stage runs the v12 PowerPoint.
- Local file `video/out/stage-slides/guiding-lights-stage-slides-v12-no-films.pptx` (5.7 MB). Made with `kit/make-nofilm.js` (writes
  build-nofilm.js from build.js), `node build-nofilm.js`, then `kit/dedupe.js` (drops duplicate images; uploads from here are capped near 7 MB).
- WhatsApp: the full v12 PowerPoint with films (27 MB) is sent as a document.

## Fact: NBN Sir founded the OBA (user, 20 Nov 2026)
- NBN Sir is the **founder of the SSKZM Old Boys Association** (as well as a science master at the school, 1962–1989). Public text may
  call him "our founder" when the OBA is the speaker.

## Thank-you and feedback form (22 Nov 2026)
- Google Form "Guiding Lights: With Gratitude, and Your Reflections", owned by **admin@sskzmoba.org** (user's request). Short link
  https://forms.gle/e61kRWRy4sQZRtUT9 ; edit https://docs.google.com/forms/d/1At7DakKIdD8--81-oywdwT4akc_t0iKA4MRndx8BZuc/edit .
  Published, open to anyone with the link (no sign-in; emails not collected). Checked: loads signed out.
- Made by a one-time Apps Script in the admin account (Untitled project); source kept as `video/out/feedback-form.gs`.
  Editors: sskzmobakazak, vinodvpisces and the volunteers Breeze, Pradeep, Manu, Pramod and Ram (personal Gmail addresses kept off this public repo).
  Arun Sathyan (personal Gmail, kept off this public repo), added as editor 22 Nov; all 8 editors confirmed by script log.
- Sections: About you (optional) · The day (1–5 meaning, moments, "How did we do?" grid) · **One light, two shadows** (one thing to
  keep; two things that fell short, for candid feedback) · Next year and beyond · A reflection to share, with the one required
  question: consent for **Reflections** on nbn.sskzmoba.org (with name / without name / no). Only "Yes" replies may be published.
- Look: header `video/out/form-header-thanks.jpg` (`FormHeader` with `bottom` prop "With gratitude · Your reflections"; image also in
  the NBN-Memorial-2026 Drive folder, shared read-only with admin so the Forms picker could use it), navy #0f2547, Libre Caslon Text.
- Responses: not yet linked to a Sheet (Responses → Link to Sheets when the first replies come in).

## Website after the event (22 Nov 2026)
- Live section switched to `data-mode="recording"` (same YouTube video; hero button "Watch the recording").
- New section "With gratitude / Thank you" (`#reflections`, after the recording) with a "Share your reflections" button to the
  feedback form https://forms.gle/e61kRWRy4sQZRtUT9 . It becomes the Reflections section once consented replies arrive.
- Both copies (`docs/` and `docs/v1/`), CSS `?v=24`. Checked at 375×812 and 1366×650. Commit e3772e3, pushed with the user's
  go-ahead and confirmed live on / and /v1/.

## Event photos and speaker report (22 Nov 2026)
- **Photos:** photographer's gallery (owner ratheeshr.com, view-only, folders 01 and 02): 484 JPEGs, about 12 MB each. Reviewed from
  Drive previews; capture times read from the first 128 KB of each file (camera clock ≈ stream time + 10:01:45). Selected 262
  photos (324 copies) into the admin Drive folder **"Guiding Lights 2026 - Selected Photos"**: 01 Best of (website/media),
  02 Venue, arrivals and lunch, 03 Guests (one folder per guest, incl. Breeze, Kamal, Col Pramod (MC), Arun Sathyan),
  04 Sessions, 05 Felicitation (one folder per principal and former teacher, plus the principals' group photo), 06 Group
  photographs, 07 Audience. Names come from the on-screen slides and the transcript order; folders marked "(check)" need
  an organiser to confirm (Anisha Sen; G Sasikumar vs Army Public School; Sindhu S vs Sreekumari R). Individual audience
  close-ups were left out (teachers' consent). Script: `guiding-lights-copy-photos.gs.txt` in vinodvpisces Drive, run from
  the admin Apps Script project 17uxvM98… (`runCopyPhotos`, `runSharePhotos`).
  Sharing: sskzmobakazak and vinodvpisces as editors; Breeze, Pradeep, Manu, Arun, Pramod, Ram as viewers
  (viewers can download). Per-principal links not yet opened to "anyone with the link".
- **Transcript and report:** YouTube auto-captions of https://www.youtube.com/live/3oP4N9b-r1Q (4:11:45; programme from 48:50).
  `report/guiding-lights-2026-highlights.md` (running order with timestamps, speaker highlights, draft press release,
  WhatsApp/LinkedIn/Instagram text, reel clip list, website highlights text) and `report/guiding-lights-2026-transcript-auto.txt`
  (in the worktree, not committed). Quotes must be checked against the recording and approved by each guest before release.

## Close-out (13 Dec 2026)
The event was held on 21 Nov 2026. All pre-event checklist items above are
closed as overtaken by the event. The site stays live in "recording" mode,
still `noindex` (it links personal wa.me numbers); `/v1/` stays for links
already shared.

Left before the repo is archived (event life-cycle rule, platform 0.1 item 5):
- [ ] Five chat worktrees hold work not on `main`: `admiring-wu-e6735d`
      (report v5 and press release v3, 12 commits, pushed, 4 changed files),
      `guiding-lights-nov-21-0b03f4` (3 commits, not pushed),
      `deputy-commandant-speech-12d725`, `expenses-sheet-org-c73a74`,
      `google-payments-api-key-block-3de3d9` (uncommitted files). VV decides
      per branch: keep (merge) or drop. The repo is **public**: check for
      personal data (transcripts, contacts, expenses) before anything is
      merged; private material belongs in Drive, not here.
- [ ] Then archive `sskzmoba/nbn-2026` (site stays up) and move its chats to
      "OBA · Events (Done)".
