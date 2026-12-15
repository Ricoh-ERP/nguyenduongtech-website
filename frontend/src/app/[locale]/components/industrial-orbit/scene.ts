import * as T from "three";
import { cinematicChapters } from "../cinematic-story-config";
import { buildPower, flash } from "./power";
import {
  ease,
  siteInterval,
  sites,
  locations,
  resolveStoryState,
} from "./story";
import { vertex, ocean, dotsVertex, dotsFragment } from "./shaders";

const tau = 2 * Math.PI;
function geo([lon, lat]: number[]) {
  const a = (lon * tau) / 360,
    b = (lat * tau) / 360;
  return new T.Vector3(
    Math.cos(a) * Math.cos(b),
    Math.sin(b),
    -Math.sin(a) * Math.cos(b),
  );
}
function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [i, a] of [
    1, 0.98, 0.49, 0.22, 0.13, 0.08, 0.05, 0.025, 0.012, 0,
  ].entries())
    g.addColorStop(i / 9, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(canvas);
}
export function createScene(
  canvas: HTMLCanvasElement,
  fail: () => void,
  ready: () => void,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10000);
  camera.position.z = 5000;
  const root = new T.Group(),
    earth = new T.Group();
  const foreground = new T.Scene(),
    photoRoot = new T.Group();
  foreground.add(photoRoot);
  renderer.autoClear = false;
  // The orthographic camera looks down -Z and the globe stays at world Z=0.
  // Clip raised paths as well as the parts that intersect the sphere.
  renderer.localClippingEnabled = true;
  const horizon = [new T.Plane(new T.Vector3(0, 0, 1), 0)];
  const signalRed = 0xff1634;
  scene.add(root);
  root.add(earth);
  const loader = new T.TextureLoader(),
    glow = glowTexture();
  let disposed = false,
    loaded = false,
    w = 0,
    h = 0,
    p = 0,
    frame = 0;
  function request() {
    if (!disposed && !frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint(p);
      });
  }
  const small = innerWidth < 1100;
  const atlas = loader.load(
    "/hero/earth" + (small ? "-sm" : "") + ".webp",
    () => {
      loaded = true;
      request();
    },
    undefined,
    () => {
      if (!disposed) fail();
    },
  );
  const uniforms = {
    atlas: { value: atlas },
    spread: { value: 0 },
    origin: { value: geo(locations[0]) },
    pixel: { value: 2 },
  };
  earth.add(
    new T.Mesh(
      new T.SphereGeometry(1, 128, 80),
      new T.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: ocean,
      }),
    ),
  );
  const points = [],
    uv = [];
  const count = innerWidth < 701 ? 8000 : small ? 16000 : 32000;
  for (let i = 0; i < count; i++) {
    const u = (i * 0.61803398875) % 1,
      v = Math.acos(1 - (2 * (i + 0.5)) / count) / Math.PI;
    points.push(
      ...geo([u * 360 - 180, v * 180 - 90])
        .multiplyScalar(1.002)
        .toArray(),
    );
    uv.push(u, v);
  }
  const grid = new T.BufferGeometry();
  grid.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  grid.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  earth.add(
    new T.Points(
      grid,
      new T.ShaderMaterial({
        uniforms,
        vertexShader: dotsVertex,
        fragmentShader: dotsFragment,
        transparent: true,
        depthWrite: false,
      }),
    ),
  );
  function line(parent: T.Group, path: T.Vector3[], color: number) {
    const l = new T.Line(
      new T.BufferGeometry().setFromPoints(path),
      new T.LineBasicMaterial({ color, transparent: true, depthWrite: false }),
    );
    parent.add(l);
    return l;
  }
  function sprite(parent: T.Group, color: number) {
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    parent.add(s);
    return s;
  }
  const powerUnit = buildPower(root);
  const pins = sites.map(({ id, time }, i) => {
    const loc = locations[id];
    const label = new T.Sprite(
      new T.SpriteMaterial({
        map: powerUnit.badge,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    );
    label.renderOrder = 21;
    const flare = sprite(root, signalRed);
    flare.material.blending = T.NormalBlending;
    flare.material.depthTest = false;
    flare.renderOrder = 20;
    root.add(label);
    const spot = sprite(earth, signalRed);
    spot.material.blending = T.NormalBlending;
    spot.position.copy(geo(loc)).multiplyScalar(1.012);
    const prev = sites
      .slice(0, i)
      .map((a) => geo(locations[a.id]))
      .sort((a, b) => b.dot(spot.position) - a.dot(spot.position))[0];
    const arc =
      prev &&
      line(
        earth,
        Array.from({ length: 41 }, (_, k) =>
          prev
            .clone()
            .lerp(spot.position, k / 40)
            .normalize()
            .multiplyScalar(1.01 + 0.12 * Math.sin((k * Math.PI) / 40)),
        ),
        signalRed,
      );
    if (arc) arc.material.clippingPlanes = horizon;
    return {
      spot,
      arc,
      label,
      flare,
      time,
    };
  });
  const waves = [0, 1].map(() => {
    const wave = new T.Mesh(
      new T.RingGeometry(0.96, 1, 100),
      new T.MeshBasicMaterial({
        color: signalRed,
        clippingPlanes: horizon,
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    );
    earth.add(wave);
    return wave;
  });
  const path = (a: number) =>
    new T.Vector3(
      1.62 * Math.sin(a),
      -0.56 * Math.cos(a),
      1.45 * Math.cos(a),
    ).applyAxisAngle(new T.Vector3(0, 0, 1), 0.23);
  const rings = [1, 1.045].map((scale) =>
    line(
      root,
      Array.from({ length: 181 }, (_, k) =>
        path((k * tau) / 180).multiplyScalar(scale),
      ),
      0x1499ad,
    ),
  );
  const sources = [
    "/images/cinematic/01-factory-exterior.png",
    ...cinematicChapters.map((c) => c.image),
  ];
  const photos = sources.map(() => {
    const m = new T.Mesh(
      new T.PlaneGeometry(),
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthTest: false,
        depthWrite: false,
      }),
    );
    photoRoot.add(m);
    return m;
  });
  let revealed = false;
  let introHeight = 0;
  const intro = canvas.parentElement!.querySelector("article")!;
  const resize = new ResizeObserver(() => {
    introHeight = intro.offsetHeight;
    request();
  });
  resize.observe(intro);
  function paint(progress: number) {
    p = progress;
    if (disposed || !loaded) return;
    if (w !== canvas.clientWidth || h !== canvas.clientHeight) {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, w < 1100 ? 1.25 : 1.5));
      renderer.setSize(w, h, false);
      Object.assign(camera, {
        left: -w / 2,
        right: w / 2,
        top: h / 2,
        bottom: -h / 2,
      });
      camera.updateProjectionMatrix();
    }
    const portrait = w < 900;
    const state = resolveStoryState(progress, portrait);
    const { spread, power, photo, orbit, outro } = state;
    const show = ease((photo - 0.268) / 0.09);
    const introSpace = Math.max(90, h - introHeight - 102);
    const space =
      introSpace + (h * 0.55 - introSpace) * ease((photo - 0.398) / 0.05);
    const r =
      Math.min(
        w * (portrait ? 0.32 : 0.213),
        portrait ? space * 0.407 : h * 0.384,
      ) *
      (1 - 0.13 * power - 0.35 * show + 0.12 * outro);
    root.scale.setScalar(r);
    root.position.set(
      portrait ? 0 : w * (0.23 + 0.018 * power - 0.006 * show - 0.016 * outro),
      portrait
        ? h * 0.5 -
          space * (0.5 + 0.052 * power - 0.103 * show) -
          (introHeight + h * 0.05) * (1 - 0.25 * show)
        : h * (0.02 - 0.045 * power + 0.107 * show),
      0,
    );
    earth.rotation.set(
      0.28,
      -Math.PI / 2 - (106 * tau) / 360 + state.bearing,
      0,
      "XYZ",
    );
    uniforms.spread.value = spread;
    uniforms.pixel.value = Math.max(1.3, r * 0.006) * renderer.getPixelRatio();
    const occupied: T.Vector3[] = [];
    const labelSize = Math.min(portrait ? 32 : 46, r * 0.34) / r;
    const pinSize = Math.min(portrait ? 16 : 23, r * 0.145) / r;
    for (const { spot, arc, time, label, flare } of pins) {
      const age = spread - time;
      const at = spot.position.clone().applyQuaternion(earth.quaternion);
      const visibility = ease(at.z / 0.15);
      if (arc) {
        const fraction = ease((age + siteInterval) / siteInterval);
        arc.visible = fraction > 0 && visibility > 0;
        arc.geometry.setDrawRange(0, Math.round(fraction * 40) + 1);
        arc.material.opacity = visibility * (0.95 - 0.5 * show);
      }
      const a = ease(age / 0.011);
      spot.visible = a > 0 && visibility > 0;
      spot.material.opacity = visibility;
      spot.scale.setScalar(a * 0.17);
      flare.visible = label.visible = false;
      if (!spot.visible) continue;
      const { pulse, settle } = flash(age);
      const front = ease(at.z / 0.4);
      const settledSize = pinSize * (0.72 + 0.28 * front);
      const settledOpacity = visibility * (0.32 + 0.66 * front);
      label.visible = true;
      label.renderOrder = pulse ? 21 : 16 + at.z;
      label.position.copy(at);
      label.material.opacity = a * settledOpacity;
      label.scale.setScalar(settledSize);
      if (!pulse) continue;
      flare.position.copy(at);
      flare.visible = true;
      flare.scale.setScalar(labelSize * (1.25 + 0.62 * ease(age / 0.06)));
      flare.material.opacity = visibility * pulse;
      // A cluster can have three simultaneous badges. Keep the flare at
      // the precise coordinate and use an adjacent free side for each badge.
      const offset = labelSize * 0.59;
      for (const [dx, dy] of [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        label.position.set(at.x + dx * offset, at.y + dy * offset, at.z);
        if (
          !occupied.some(
            (v) =>
              Math.abs(v.x - label.position.x) < labelSize * 0.91 &&
              Math.abs(v.y - label.position.y) < labelSize * 0.91,
          )
        )
          break;
      }
      occupied.push(label.position);
      // Settle back onto the geographic anchor as the red flash subsides.
      label.position.lerp(at, settle);
      label.material.opacity = visibility * pulse + settle * settledOpacity;
      label.scale.setScalar(
        T.MathUtils.lerp(labelSize * (0.8 + 0.2 * pulse), settledSize, settle),
      );
    }
    const center = geo(locations[0]);
    waves.forEach((wave, i) => {
      const u = ease((state.impact - 0.22 * i) / 0.78);
      wave.visible = u > 0 && u < 1;
      wave.position.copy(center).multiplyScalar(Math.cos(u) * 1.009);
      wave.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), center);
      wave.scale.setScalar(Math.sin(u));
      wave.material.opacity = (1 - u) * 0.86;
    });
    powerUnit.update(state, r, portrait, center.applyEuler(earth.rotation));
    photoRoot.position.copy(root.position);
    photoRoot.scale.copy(root.scale);
    rings.forEach((l, i) => {
      l.material.opacity = (i ? 0.22 : 0.58) * (0.28 + 0.72 * spread);
    });
    photos.forEach((m, i) => {
      const d = i - 1 - orbit,
        dist = Math.abs(d);
      const mat = m.material;
      m.renderOrder = 10 - dist;
      if (dist > 1.55 || p < 0.31) {
        if (mat.map) {
          mat.map.dispose();
          mat.map = null;
        }
        m.visible = false;
        return;
      }
      if (!mat.map) {
        const url =
          "/_next/image?url=" +
          encodeURIComponent(sources[i]) +
          "&w=" +
          (small ? 828 : 1200) +
          "&q=75";
        const texture = loader.load(url, request, undefined, () => {
          if (!disposed && mat.map === texture) fail();
        });
        mat.map = texture;
        mat.map.colorSpace = T.SRGBColorSpace;
        mat.needsUpdate = true;
      }
      const focus = 1 - ease(dist);
      mat.opacity =
        ease((photo - 0.269) / 0.034) *
        (1 - ease((dist - 1.04) / 0.44)) *
        (0.86 + 0.14 * focus) *
        (1 - outro * 0.53);
      m.visible = mat.opacity > 0 && !!mat.map.image;
      const angle = d * 2.26;
      m.position.copy(path(angle));
      m.position.x -= 0.135 * focus;
      m.position.y -= 0.09 * focus;
      m.rotation.set(
        0.07 * (1 - focus),
        -Math.sin(angle) * 0.68,
        0.11 * (1 - focus),
      );
      const width =
        (0.68 +
          focus *
            (Math.min(
              w * (portrait ? 0.86 : 0.445),
              portrait ? space * 1.31 : h * 1.02,
            ) /
              r -
              0.68)) *
        (1 - outro * 0.62);
      m.scale.set(width, (width * 9) / 16, 1);
    });
    renderer.clear();
    renderer.render(scene, camera);
    if (photos.some((m) => m.visible)) {
      renderer.clearDepth();
      renderer.render(foreground, camera);
    }
    if (!revealed) {
      revealed = true;
      ready();
    }
  }
  return {
    paint,
    dispose() {
      resize.disconnect();
      disposed = true;
      cancelAnimationFrame(frame);
      powerUnit.dispose();
      for (const layer of [scene, foreground])
        layer.traverse((o) => {
          if (
            o instanceof T.Mesh ||
            o instanceof T.Line ||
            o instanceof T.Points ||
            o instanceof T.Sprite
          ) {
            o.geometry.dispose();
            o.material.dispose();
          }
        });
      photos.forEach((m) => m.material.map?.dispose());
      atlas.dispose();
      glow.dispose();
      renderer.dispose();
    },
  };
}
