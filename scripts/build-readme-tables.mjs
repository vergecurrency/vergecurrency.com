import fs from "node:fs";

const markdown = fs.readFileSync("README.md", "utf8");
const names = ["commands", "content", "project-map"];
const tables = [...markdown.matchAll(/(?:^\|.+\|\r?\n){3,}/gm)].map((match) =>
  match[0]
    .trim()
    .split(/\r?\n/)
    .map((line) =>
      line
        .split("|")
        .slice(1, -1)
        .map((cell) =>
          cell
            .trim()
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .replace(/`/g, ""),
        ),
    )
    .filter((_, index) => index !== 1),
);
if (tables.length !== names.length)
  throw new Error("README tables do not match expected sections.");
const xmlEscape = (text) =>
  text.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character],
  );
function wrap(value, limit) {
  const lines = [];
  let line = "";
  for (const word of value
    .split(/\s+/)
    .flatMap((word) =>
      word.length > limit
        ? word.match(new RegExp(`.{1,${limit}}`, "g"))
        : [word],
    )) {
    if (line.length + word.length + 1 > limit) {
      lines.push(line);
      line = "";
    }
    line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}
const text = (lines, x, y, color, mono = false, size = 19, lineHeight = 28) =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="${mono ? "Consolas,monospace" : "Arial,sans-serif"}" font-size="${size}">${lines.map((line, i) => `<tspan x="${x}" dy="${i ? lineHeight : 0}">${xmlEscape(line)}</tspan>`).join("")}</text>`;
for (const [index, rows] of tables.entries()) {
  for (const mobile of [false, true]) {
    const width = mobile ? 600 : 1120;
    const lineHeight = mobile ? 40 : 28;
    const header = rows[0];
    let y = mobile ? 24 : 72;
    const body = mobile
      ? []
      : [
          text([header[0].toUpperCase()], 30, 43, "#ef95ce"),
          text([header[1].toUpperCase()], 380, 43, "#ef95ce"),
        ];
    for (const [rowIndex, row] of rows.slice(1).entries()) {
      const first = wrap(row[0], mobile ? 28 : 26);
      const second = wrap(row[1], mobile ? 34 : 62);
      const height = mobile
        ? 48 + (first.length + second.length) * lineHeight
        : 32 + Math.max(first.length, second.length) * 28;
      body.push(
        `<rect x="1" y="${y}" width="${width - 2}" height="${height}" fill="${rowIndex % 2 ? "#101215" : "#171a1f"}"/>`,
      );
      body.push(
        text(
          first,
          30,
          y + (mobile ? 36 : 30),
          "#57e2e5",
          true,
          mobile ? 30 : 19,
          lineHeight,
        ),
      );
      body.push(
        text(
          second,
          mobile ? 30 : 380,
          mobile ? y + 48 + first.length * lineHeight : y + 30,
          "#edf1f5",
          false,
          mobile ? 30 : 19,
          lineHeight,
        ),
      );
      y += height;
      body.push(`<path d="M1 ${y}H${width - 1}" stroke="#363e48"/>`);
    }
    const height = y + 18;
    const description = rows
      .slice(1)
      .map((row) => row.join(": "))
      .join(". ");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description"><title id="title">${xmlEscape(names[index])}</title><desc id="description">${xmlEscape(description)}</desc><rect width="${width}" height="${height}" rx="6" fill="#101215"/>${body.join("")}<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="6" fill="none" stroke="#363e48"/></svg>\n`;
    fs.writeFileSync(
      `.github/assets/readme/table-${names[index]}${mobile ? "-mobile" : ""}.svg`,
      svg,
    );
  }
}
console.log(
  "Updated all README table artwork from the copyable source tables.",
);
