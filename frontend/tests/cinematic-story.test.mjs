import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const configPath = resolve(
  projectRoot,
  "src/app/[locale]/components/cinematic-story-config.ts",
);
const chapterPath = resolve(
  projectRoot,
  "src/app/[locale]/components/factory-story-config.ts",
);
const expectedImages = [
  "/images/cinematic/Master Image.png",
  "/images/cinematic/03-manufacturing.png",
  "/images/cinematic/02-factory-interior.png",
  "/images/cinematic/05-print-station.png",
  "/images/cinematic/04-warehouse.png",
  "/images/cinematic/06-control-center.png",
  "/images/cinematic/07-connected-ecosystem.png",
];

test("the cinematic story preserves the seven existing chapter identities and anchors", () => {
  return Promise.all([
    readFile(configPath, "utf8"),
    readFile(chapterPath, "utf8"),
  ]).then(([configSource, chapterSource]) => {
    const ids = [...chapterSource.matchAll(/id:\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    const anchors = [...chapterSource.matchAll(/anchor:\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    const images = [...configSource.matchAll(/image:\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );

    assert.deepEqual(ids, [
      "overview",
      "operations",
      "workflow",
      "traceability",
      "connected",
      "intelligence",
      "partners",
    ]);
    assert.deepEqual(anchors, [
      "gioi-thieu",
      "sfactory",
      "custom-software",
      "traceprint",
      "thiet-bi-co-loi",
      "nd-ai-solutions",
      "doi-tac",
    ]);
    assert.deepEqual(images, expectedImages);
    assert.ok(!images.some((image) => image.includes("01-factory-exterior")));
  });
});

test("all mapped source photos exist and are full-resolution PNG images", async () => {
  for (const image of expectedImages) {
    const filePath = resolve(projectRoot, "public", image.replace(/^\//, ""));
    const [metadata, bytes] = await Promise.all([
      stat(filePath),
      readFile(filePath),
    ]);
    assert.ok(
      metadata.size > 1_500_000,
      image + " must retain the supplied high-resolution source",
    );
    assert.equal(
      bytes.toString("hex", 0, 8),
      "89504e470d0a1a0a",
      image + " must be a PNG",
    );
    assert.ok(
      bytes.readUInt32BE(16) >= 1600,
      image + " must retain wide-screen source resolution",
    );
    assert.ok(
      bytes.readUInt32BE(20) >= 900,
      image + " must retain wide-screen source resolution",
    );
  }
});

test("every chapter defines restrained camera motion and a responsive crop", () => {
  return readFile(configPath, "utf8").then((source) => {
    const positions = [...source.matchAll(/objectPosition:\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    const origins = [...source.matchAll(/origin:\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    const starts = [...source.matchAll(/scaleFrom:\s*([0-9.]+)/g)].map(
      (match) => Number(match[1]),
    );
    const ends = [...source.matchAll(/scaleTo:\s*([0-9.]+)/g)].map((match) =>
      Number(match[1]),
    );
    const offsets = [...source.matchAll(/(?:x|y):\s*(-?[0-9.]+)/g)].map(
      (match) => Number(match[1]),
    );

    assert.equal(positions.length, 14);
    assert.equal(origins.length, 7);
    assert.equal(starts.length, 7);
    assert.equal(ends.length, 7);
    positions.forEach((position) => assert.match(position, /^\d+% \d+%$/));
    origins.forEach((origin) => assert.match(origin, /^\d+% \d+%$/));
    starts.forEach((start) => assert.ok(start >= 1 && start <= 1.05));
    ends.forEach((end, index) => assert.ok(end > starts[index] && end <= 1.12));
    offsets.forEach((offset) =>
      assert.ok(Number.isFinite(offset) && Math.abs(offset) <= 1),
    );
  });
});

test("the mounted homepage uses the orbit story while the Blender scene remains recoverable", async () => {
  const [page, cinematic, legacy] = await Promise.all([
    readFile(resolve(projectRoot, "src/app/[locale]/page.tsx"), "utf8"),
    readFile(
      resolve(
        projectRoot,
        "src/app/[locale]/components/CinematicFactoryExperience.tsx",
      ),
      "utf8",
    ),
    readFile(
      resolve(
        projectRoot,
        "src/app/[locale]/components/HomepageFactoryExperience.tsx",
      ),
      "utf8",
    ),
  ]);

  assert.match(page, /<IndustrialOrbitExperience/);
  assert.doesNotMatch(page, /<CinematicFactoryExperience/);
  assert.doesNotMatch(page, /<HomepageFactoryExperience/);
  assert.match(cinematic, /gsap\.timeline/);
  assert.match(cinematic, /ScrollTrigger/);
  assert.match(cinematic, /data-cinematic-word-reveal/);
  assert.match(cinematic, /prefers-reduced-motion/);
  assert.doesNotMatch(cinematic, /@react-three|from ["']three["']|<Canvas/);
  assert.match(legacy, /<Canvas/);
  assert.match(legacy, /nd-system-factory\.glb/);
});

import {
  stops,
  sites,
  resolveStoryState,
  locations,
  photoStop,
} from "../src/app/[locale]/components/industrial-orbit/story.ts";
test("48 AI sites only activate on the visible hemisphere after Vietnam", () => {
  assert.equal(locations.length, 48);
  assert.equal(new Set(sites.map((s) => s.id)).size, 48);
  assert.equal(sites[0].id, 0);
  for (const { time, lon, lat } of sites) {
    const { bearing } = resolveStoryState(
      photoStop(0.268) * (0.32 + 0.615 * (time + 0.013)),
    );
    const phi = (lat * Math.PI) / 180;
    const z =
      Math.cos(phi) *
        Math.cos(((lon - 106) * Math.PI) / 180 + bearing) *
        Math.cos(0.28) +
      Math.sin(phi) * Math.sin(0.28);
    assert.ok(z > 0.12);
  }
});
for (const narrow of [false, true])
  test(
    "reversible AI prologue and original orbital spacing " +
      (narrow ? "mobile" : "desktop"),
    () => {
      const frames = Array.from({ length: 1001 }, (_, i) =>
        resolveStoryState(i / 1000, narrow),
      );
      for (let i = 1000; i >= 0; i--) {
        const state = resolveStoryState(i / 1000, narrow);
        assert.deepEqual(state, frames[i]);
        assert.ok(Object.values(state).every(Number.isFinite));
        if (i) assert.ok(Math.abs(state.orbit - frames[i - 1].orbit) < 0.04);
        if (state.beam < 1) assert.equal(state.spread, 0);
        if (state.photo >= 0.268) {
          assert.equal(state.rotation, 2 * Math.PI);
          assert.equal(state.power, 0);
          assert.equal(state.spread, 1);
        }
      }
      stops.forEach((t, i) => {
        const p = photoStop(t, narrow);
        assert.equal(resolveStoryState(p, narrow).chapter, i);
        if (i)
          assert.ok(
            Math.abs(
              (p - photoStop(stops[i - 1], narrow)) * (narrow ? 5.5 : 8) -
                (t - stops[i - 1]) * (narrow ? 4 : 6),
            ) < 1e-6,
          );
      });
    },
  );
