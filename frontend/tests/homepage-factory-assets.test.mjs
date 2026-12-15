import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { factoryChapters } from "../src/app/[locale]/components/factory-story-config.ts";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

async function loadFactoryScene() {
  const bytes = await readFile(resolve(projectRoot, "public/models/nd-system-factory.glb"));
  const arrayBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  return new Promise((resolveScene, reject) => {
    new GLTFLoader().parse(arrayBuffer, "", resolveScene, reject);
  });
}

test("the manifest fallback is present and has a transparent WebP alpha channel", async () => {
  const manifest = JSON.parse(
    await readFile(resolve(projectRoot, "public/models/asset-manifest.json"), "utf8"),
  );
  const fallbackPath = resolve(projectRoot, "public", manifest.fallback.file.replace(/^\//, ""));
  const poster = await readFile(fallbackPath);

  assert.equal(poster.toString("ascii", 0, 4), "RIFF");
  assert.equal(poster.toString("ascii", 8, 12), "WEBP");
  assert.equal(poster.toString("ascii", 12, 16), "VP8X");
  assert.notEqual(poster[20] & 0x10, 0, "fallback poster must preserve its transparent background");
  assert.equal(poster.byteLength, manifest.fallback.fileBytes);
});

test("all chapter camera focus nodes exist in the shipped GLB runtime hierarchy", async () => {
  const gltf = await loadFactoryScene();
  const names = new Set();
  gltf.scene.traverse((object) => names.add(object.name));

  assert.equal(factoryChapters.length, 7);
  assert.equal(new Set(factoryChapters.map((chapter) => chapter.id)).size, 7);

  for (const chapter of factoryChapters) {
    for (const nodeName of chapter.focus) {
      assert.ok(names.has(nodeName), `${chapter.id} camera focus node is missing: ${nodeName}`);
    }
  }
});

test("the hero chapters form a bilingual narrative linked to existing detail sections", () => {
  const expectedAnchors = [
    "gioi-thieu",
    "sfactory",
    "custom-software",
    "traceprint",
    "thiet-bi-co-loi",
    "nd-ai-solutions",
    "doi-tac",
  ];

  assert.deepEqual(factoryChapters.map(({ anchor }) => anchor), expectedAnchors);
  assert.equal(new Set(expectedAnchors).size, factoryChapters.length);

  for (const chapter of factoryChapters) {
    assert.ok(chapter.vi.trim(), `${chapter.id} must have a Vietnamese title`);
    assert.ok(chapter.en.trim(), `${chapter.id} must have an English title`);
    assert.ok(chapter.summaryVi.trim(), `${chapter.id} must have Vietnamese supporting copy`);
    assert.ok(chapter.summaryEn.trim(), `${chapter.id} must have English supporting copy`);
  }
});

test("the active production animation actors are present in the shipped GLB", async () => {
  const gltf = await loadFactoryScene();
  const names = [];
  gltf.scene.traverse((object) => names.push(object.name));

  for (const name of [
    "motion_robot_shoulder",
    "motion_robot_elbow",
    "motion_robot_wrist",
    "motion_agv_root",
    "motion_product_01",
    "motion_product_02",
    "motion_product_03",
  ]) {
    assert.ok(names.includes(name), `animated actor is missing: ${name}`);
  }

  assert.ok(names.filter((name) => name.startsWith("Conveyor_roller")).length >= 2);
  assert.ok(names.some((name) => name.startsWith("Cell_beacon_lens")));
});
