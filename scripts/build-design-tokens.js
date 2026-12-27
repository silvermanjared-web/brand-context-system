import fs from "node:fs";

const directory = new URL("../design-system/", import.meta.url);
for (const name of ["tokens", "portfolio"]) {
  const source = new URL(name + ".json", directory);
  const values = JSON.parse(fs.readFileSync(source, "utf8"));
  const lines = [":root {"];
  for (const [group, value] of Object.entries(values)) {
    if (typeof value === "string") {
      lines.push(`  --${group}: ${value};`);
    } else {
      for (const [key, item] of Object.entries(value)) {
        lines.push(`  --${group}-${key}: ${item};`);
      }
    }
  }
  lines.push("}", "");
  fs.writeFileSync(new URL(name + ".css", directory), lines.join("\n"));
  console.log(`Generated ${name}.css`);
}
