import sharp from "sharp";
import { readdirSync, mkdirSync, existsSync, statSync } from "node:fs";

const directory = "public/images";
mkdirSync(`${directory}/optimized`, { recursive: true });

const pending = readdirSync(directory)
  .filter((file) => /\.(png|jpg|jpeg)$/i.test(file))
  .map((file) => ({
    source: `${directory}/${file}`,
    output: `${directory}/optimized/${file.replace(/\.[^.]+$/, "")}.webp`,
  }))
  .filter(
    ({ source, output }) =>
      !(existsSync(output) && statSync(output).mtimeMs >= statSync(source).mtimeMs),
  );

// Process images in small parallel batches without saturating memory.
const CONCURRENCY = 4;
for (let i = 0; i < pending.length; i += CONCURRENCY) {
  await Promise.all(
    pending.slice(i, i + CONCURRENCY).map(({ source, output }) =>
      sharp(source)
        .resize({ width: 1000, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(output),
    ),
  );
}

const portrait = `${directory}/portrait.webp`;
const portraitSource = `${directory}/0289d46e-a3de-4f6f-b593-d81393ec931e.png`;
if (!existsSync(portrait) && existsSync(portraitSource)) {
  await sharp(portraitSource)
    .resize(200, 200, { fit: "cover" })
    .webp({ quality: 85 })
    .toFile(portrait);
}
