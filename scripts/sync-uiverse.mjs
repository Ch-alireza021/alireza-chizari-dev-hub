import { mkdir, readFile, writeFile, rename, access } from "node:fs/promises";
import { entries as parseTar } from "tar";
import { compile } from "tailwindcss";
const theme = await readFile(
  new URL(import.meta.resolve("tailwindcss/theme.css")),
  "utf8",
);
async function previewStyles(code) {
  const classes = Array.from(
    code.matchAll(/\bclass\s*=\s*(["'])(.*?)\1/gs),
    (match) => match[2],
  )
    .join(" ")
    .split(/\s+/);
  const compiler = await compile(
    theme +
      "\n*,::before,::after{box-sizing:border-box;border:0 solid}button,input{font:inherit;background:transparent;color:inherit}button{cursor:pointer}svg{display:block}\n@tailwind utilities;",
  );
  return compiler.build([...new Set(classes)]);
}

const dir = "public/uiverse",
  index = dir + "/index.json";
const api = "https://api.github.com/repos/uiverse-io/galaxy";
async function get(path) {
  const result = await fetch(api + path, {
    signal: AbortSignal.timeout(45000),
  });
  if (!result.ok) throw Error("GitHub " + result.status);
  return result;
}
async function sync() {
  const { sha } = await (await get("/commits/main")).json();
  if (!/^[a-f0-9]{40}$/.test(sha)) throw Error("Invalid revision");
  const cached = JSON.parse(await readFile(index, "utf8").catch(() => "null"));
  if (
    cached?.sha === sha &&
    cached.version === 3 &&
    !process.argv.includes("--force")
  ) {
    await Promise.all(
      [...new Set(cached.items.map((i) => i.batch))].map((n) =>
        access(dir + "/" + sha + "/" + n + ".json"),
      ),
    );
    console.log("Uiverse cache up to date:", cached.items.length);
    return;
  }
  const archive = await get("/tarball/" + sha);
  let license = "";
  const entries = [];
  for await (const entry of parseTar(archive.body)) {
    const path = entry.path.split("/").slice(1).join("/");
    const match = path.match(/^([\w-]+)\/([\w.-]+)_([\w-]+)\.html$/);
    if (entry.type !== "File" || (!match && path !== "LICENSE")) continue;
    const code = (await entry.text()).trim();
    if (!match) {
      license = code;
      continue;
    }
    const [, category, author, slug] = match;
    const tags = code.match(/Tags:\s*([^*\n]+)/i)?.[1]?.trim() ?? "";
    entries.push({
      category,
      author,
      slug,
      tags,
      code,
    });
  }
  if (!license.startsWith("MIT License") || !entries.length)
    throw Error("Unexpected archive");
  const dest = dir + "/" + sha;
  await mkdir(dest, { recursive: true });
  const markup = entries
    .filter((x) => !/<style\b/i.test(x.code))
    .map((x) => x.code)
    .join("\n");
  await writeFile(dest + "/tailwind.css", await previewStyles(markup));
  const items = [];
  for (let start = 0; start < entries.length; start += 48) {
    const batch = start / 48,
      group = entries.slice(start, start + 48);
    await writeFile(
      dest + "/" + batch + ".json",
      JSON.stringify(group.map((x) => x.code)),
    );
    group.forEach(({ category, author, slug, tags }, offset) =>
      items.push({ category, author, slug, tags, batch, offset }),
    );
  }
  await writeFile(
    index + ".tmp",
    JSON.stringify({ version: 3, sha, license, items }),
  );
  await rename(index + ".tmp", index);
  console.log("Synced Uiverse:", items.length, sha);
}
try {
  await sync();
} catch (error) {
  console.error(error.message);
  if (!process.argv.includes("--optional")) process.exitCode = 1;
}
