import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  existsSync,
  readFileSync,
  readdirSync,
  unlinkSync,
} from "node:fs";
import { extname, join, relative, sep } from "node:path";

const catalog = new URL("./r2-screenshots.jsonl", import.meta.url);
const checksums = new Map(
  readFileSync(catalog, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line)),
);
const folders = ["images/games", "images/projects", "images/articles"];
const types = {
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const keyFor = (root, file) => relative(root, file).split(sep).join("/");

function prune() {
  let count = 0;
  let bytes = 0;
  for (const folder of folders) {
    const directory = join("dist", folder);
    if (!existsSync(directory)) continue;
    const entries = readdirSync(directory, {
      recursive: true,
      withFileTypes: true,
    });
    for (const entry of entries.filter((entry) => entry.isFile())) {
      const file = join(entry.parentPath, entry.name);
      const expected = checksums.get(keyFor("dist", file));
      if (!expected) continue;
      const copy = readFileSync(file);
      if (sha256(copy) !== expected) continue;
      unlinkSync(file);
      bytes += copy.length;
      count++;
    }
  }
  console.log(`Serving ${count} screenshots (${bytes} bytes) from R2.`);
}

async function publish(file) {
  const key = keyFor("public", file);
  const type = types[extname(file)];
  if (!type || !folders.some((folder) => key.startsWith(folder + "/"))) {
    throw new Error(
      `Expected artwork under ${folders.map((folder) => "public/" + folder).join(", ")}. Received ${file}`,
    );
  }
  const digest = sha256(readFileSync(file));
  if (checksums.has(key) && checksums.get(key) !== digest) {
    throw new Error(`Use a new filename to publish changed artwork: ${file}`);
  }
  const url = new URL(
    key.split("/").map(encodeURIComponent).join("/"),
    "https://media.nerb.dev/",
  );
  // Use a separate query for the lookup so a cached 404 cannot mask a new upload.
  let response = await fetch(`${url}?lookup=${digest}`);
  if (response.status === 404) {
    await response.body?.cancel();
    execFileSync(
      "npx",
      [
        "--yes",
        "wrangler",
        "r2",
        "object",
        "put",
        `nearbycoder-media/${key}`,
        "--file",
        file,
        "--content-type",
        type,
        "--cache-control",
        "public, max-age=2592000",
        "--remote",
      ],
      { stdio: "inherit" },
    );
    response = await fetch(url);
  }
  if (
    !response.ok ||
    response.headers.get("content-type")?.split(";")[0] !== type ||
    sha256(Buffer.from(await response.arrayBuffer())) !== digest
  ) {
    throw new Error(
      `Could not verify the R2 copy of ${file} (HTTP ${response.status}).`,
    );
  }
  if (!checksums.has(key)) {
    appendFileSync(catalog, JSON.stringify([key, digest]) + "\n");
    checksums.set(key, digest);
  }
}

const [command, ...files] = process.argv.slice(2);
if (command === "prune") {
  prune();
} else if (command === "upload" && files.length) {
  for (const file of files) await publish(file);
} else {
  throw new Error("Expected prune or upload <screenshot files...>.");
}
