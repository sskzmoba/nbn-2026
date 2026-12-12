// Wraps several JPEGs in one PDF, one image per page (page in points, same aspect as each image), no dependencies.
// Usage: node tools/jpgs-to-pdf.js out.pdf pageWidthPt a.jpg b.jpg ...
// pageWidthPt may also be an exact page size, e.g. 595x842 (A4) or 420x595 (A5); the image is fitted to it.
// E.g. a two-sided A5 card as one PDF for email: node tools/jpgs-to-pdf.js card.pdf 420 front.jpg back.jpg
const fs = require("fs");
const [out, wArg, ...inputs] = process.argv.slice(2);
const [pw, fixedH] = String(wArg).includes("x") ? wArg.split("x").map(Number) : [Number(wArg) || 420, 0];
const size = (jpg) => {
  let i = 2;
  while (i < jpg.length) {
    const m = jpg[i + 1], len = jpg.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [jpg.readUInt16BE(i + 7), jpg.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  throw new Error("no JPEG size found");
};
// Objects: 1 catalog, 2 pages, then per page k: page, image, content
const n = inputs.length, objs = [];
const pageId = (k) => 3 + k * 3;
objs.push("<< /Type /Catalog /Pages 2 0 R >>");
objs.push(`<< /Type /Pages /Kids [${inputs.map((_, k) => `${pageId(k)} 0 R`).join(" ")}] /Count ${n} >>`);
inputs.forEach((f) => {
  const jpg = fs.readFileSync(f), [w, h] = size(jpg), ph = fixedH || Math.round((pw * h) / w), id = objs.length + 1;
  const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${id + 1} 0 R >> >> /Contents ${id + 2} 0 R >>`);
  objs.push({ jpg, w, h });
  objs.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
});
const parts = [Buffer.from("%PDF-1.4\n")], offsets = [];
let pos = parts[0].length;
objs.forEach((o, k) => {
  offsets.push(pos);
  const buf = typeof o === "string" ? Buffer.from(`${k + 1} 0 obj\n${o}\nendobj\n`)
    : Buffer.concat([Buffer.from(`${k + 1} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${o.w} /Height ${o.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${o.jpg.length} >>\nstream\n`), o.jpg, Buffer.from("\nendstream\nendobj\n")]);
  parts.push(buf); pos += buf.length;
});
const xref = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("") +
  `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${pos}\n%%EOF\n`;
parts.push(Buffer.from(xref));
fs.writeFileSync(out, Buffer.concat(parts));
console.log(`${out}: ${n} pages, ${pw} pt wide`);
