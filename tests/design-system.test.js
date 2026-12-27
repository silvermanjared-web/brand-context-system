import assert from "node:assert/strict";
import fs from "node:fs";

const tokens = JSON.parse(fs.readFileSync("design-system/tokens.json", "utf8"));
assert.equal(typeof tokens.color.ink, "string");
assert.ok(tokens.color.ink.startsWith("#"));
assert.ok(tokens.space.md.endsWith("px"));

const css = fs.readFileSync("design-system/tokens.css", "utf8");
assert.ok(css.includes("--color-ink"));
assert.ok(css.includes("--space-md"));

console.log("design system unit tests passed");

// The portfolio and Northstar must each work without the other stylesheet.
const read = (path) => fs.readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const portfolio = json("_meta/content-map.json").portfolio;
const context = json(portfolio.context);
const palette = json(portfolio.tokens);
const sample = read(portfolio.example);
const portfolioCSS = read(portfolio.generated_css);
assert.equal(context.design.cover, portfolio.cover);
assert.equal(context.design.example, portfolio.example);
assert.equal(context.design.stylesheet, portfolio.generated_css);
assert.equal(context.design.values, portfolio.tokens);
assert.ok(read(portfolio.cover).includes("Which word would you circle?"));
assert.ok(sample.includes(`href="../${portfolio.generated_css}"`));
assert.ok(!sample.includes("design-system/tokens.css"));
assert.ok(sample.includes(context.sources.case));
assert.ok(sample.includes(context.example.limit));
assert.ok(sample.includes(context.example.question));
assert.ok(sample.replace(/<span class="alternate">.*?<\/span>/, "").replace(/<[^>]*>/g, "").includes(context.example.result));
for (const [key, value] of Object.entries(palette)) {
  assert.ok(portfolioCSS.includes(`--${key}: ${value};`), "Regenerate portfolio CSS for " + key);
}
for (const [group, entries] of Object.entries(tokens)) {
  for (const [key, value] of Object.entries(entries)) {
    assert.ok(css.includes(`--${group}-${key}: ${value};`), "Regenerate Northstar CSS for " + key);
  }
}
function luminance(hex) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = hex.slice(1).match(/../g).map((pair) => {
    const v = parseInt(pair, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}
for (const [ink, paper] of [["espresso","parchment"], ["oxblood","parchment"], ["espresso","sand"], ["amber","espresso"]]) {
  assert.ok(contrast(palette[ink], palette[paper]) >= 4.5, ink + " on " + paper);
}
const source = read("selected-frontend-subfolder/sample-styles.css");
const navy = source.match(/--color-brand-primary:\s*(#[0-9a-f]{6})/i)[1];
const label = source.match(/\.button-primary\s*{[^}]*color:\s*(#[0-9a-f]{6})/i)[1];
const {ink, accent} = tokens.color;
const proof = read("proof-points.md");
for (const ratio of [contrast(label, navy), contrast(label, accent), contrast(ink, accent)]) {
  assert.ok(proof.includes(ratio.toFixed(2) + "∶1"), "Recheck the published comparison " + ratio.toFixed(2));
}
assert.ok(contrast(ink, accent) >= 4.5);
assert.ok(sample.includes(context.design.artist_mark));
assert.ok(read(context.design.artist_mark).includes("Jared Silverman"));
console.log("Portfolio language, generated styles, and contrast examples passed");
