import * as T from "three";
import { clamp, ease, type resolveStoryState } from "./story";

// The main processor and its local markers share a silhouette and lettering.
// Generate once at high resolution so scroll never repaints the textures.
function silicon(mini = false) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = mini ? 128 : 768;
  const c = canvas.getContext("2d")!;
  c.scale(canvas.width / 256, canvas.width / 256);
  function box(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function steel(...colors: string[]) {
    const g = c.createLinearGradient(35, 0, 206, 256);
    colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
    return g;
  }
  const metal = steel("#071d38", "#708fa1", "#102b48", "#061329", "#8da9be");
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(128, 128);
    c.rotate((i * Math.PI) / 2);
    c.translate(-128, -128);
    const count = mini ? 4 : 14;
    for (let j = 0; j < count; j++) {
      const x = 42 + ((j + 0.5) * 172) / count;
      box(
        x - (mini ? 10 : 3),
        4,
        mini ? 20 : 6,
        32,
        2,
        mini ? "#84112c" : "#102c49",
      );
      if (!mini) box(x - 2, 7, 2, 19, 1, "#89b2c7");
    }
    c.restore();
  }
  box(22, 22, 212, 212, 18, mini ? "#fff" : metal);
  box(28, 28, 200, 200, 14, mini ? "#c60930" : "#071b30");
  if (!mini) {
    for (let i = 0; i < 4; i++) {
      c.save();
      c.translate(128, 128);
      c.rotate((i * Math.PI) / 2);
      c.translate(-128, -128);
      for (let j = 0; j < 12; j++) {
        const x = 51 + j * 14,
          y = 128 + (x - 128) * 0.73;
        c.strokeStyle = j % 3 === 0 ? "#36e4cd" : "#487d9b";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(x, 33);
        c.lineTo(x, 38);
        c.lineTo(y, 49);
        c.lineTo(y, 61);
        c.stroke();
        box(x - 1.5, 31, 3, 4, 1, "#98efeb");
      }
      box(33, 33, 8, 8, 4, "#96adc4");
      c.restore();
    }
    box(
      51,
      51,
      154,
      154,
      11,
      steel("#92ecea", "#2b5176", "#7797a8", "#06465e"),
    );
    box(
      55,
      55,
      146,
      146,
      10,
      steel("#124561", "#061530", "#071c38", "#006576"),
    );
    box(61, 61, 134, 134, 8, "#061731");
    box(62, 62, 132, 132, 7, steel("#244962", "#0c223c", "#071627", "#123454"));
  }
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#fff";
  c.font = mini ? "900 132px Arial, sans-serif" : "900 94px Arial, sans-serif";
  c.fillText("AI", 128, 135);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
export function buildPower(root: T.Group) {
  const face = silicon(),
    badge = silicon(true);
  const unit = new T.Group();
  root.add(unit);
  const base = new T.Mesh(
    new T.BoxGeometry(0.79, 0.79, 0.085),
    new T.MeshBasicMaterial({ color: 0x041227 }),
  );
  base.position.z = -0.05;
  const plate = new T.Mesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: face, transparent: true, alphaTest: 0.2 }),
  );
  unit.add(base, plate);
  const contact = new T.Vector3(0.34, -0.34, 0.02);
  const stud = new T.Mesh(
    new T.RingGeometry(0.017, 0.039, 24),
    new T.MeshBasicMaterial({ color: 0x51fbee }),
  );
  stud.position.copy(contact);
  unit.add(stud);
  const tracks = [0, 1, 2, 3].map((i) => {
    const bar = new T.Mesh(
      new T.PlaneGeometry(0.44, 0.014),
      new T.MeshBasicMaterial({ color: 0x5bffe4 }),
    );
    bar.rotation.z = (i * Math.PI) / 2;
    bar.position.set(
      -Math.sin(bar.rotation.z) * 0.275,
      Math.cos(bar.rotation.z) * 0.275,
      0.005,
    );
    unit.add(bar);
    return bar;
  });
  const beams = [0x073663, 0x00a499, 0x7dffee].map((color, i) => {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(),
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    );
    mesh.renderOrder = 10 + i;
    root.add(mesh);
    return mesh;
  });
  const packet = new T.Mesh(
    new T.CircleGeometry(1, 24),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  packet.renderOrder = 14;
  root.add(packet);
  function update(
    s: ReturnType<typeof resolveStoryState>,
    radius: number,
    portrait: boolean,
    target: T.Vector3,
  ) {
    const { power, charge, beam, intensity } = s;
    unit.visible = power > 0;
    const size = portrait
      ? Math.max(70, Math.min(96, radius * 0.82))
      : Math.max(125, Math.min(170, radius * 0.54));
    unit.scale.setScalar((size / radius) * power);
    unit.position.set(portrait ? -1.03 : -0.81, portrait ? 0.84 : 0.91, 1.65);
    unit.rotation.set(0.19, -0.22, -0.12 - (1 - power) * 0.22);
    tracks.forEach((b, i) => {
      b.scale.x = clamp(charge * 1.45 - i * 0.15);
      b.visible = b.scale.x > 0;
    });
    unit.updateMatrix();
    const start = contact.clone().applyMatrix4(unit.matrix);
    const end = start.clone().lerp(target, beam);
    const dir = end.clone().sub(start);
    const length = Math.hypot(dir.x, dir.y);
    const thickness = (portrait ? 7 : 14) / radius;
    beams.forEach((m, i) => {
      m.visible = beam * intensity > 0;
      m.position.copy(start).lerp(end, 0.5);
      m.scale.set(length, thickness * [1, 0.45, 0.18][i], 1);
      m.rotation.z = Math.atan2(dir.y, dir.x);
      m.material.opacity = intensity;
    });
    packet.visible = beam * intensity > 0;
    packet.position.copy(start).lerp(end, 0.97);
    packet.scale.setScalar(0.38 * thickness * intensity);
  }
  return {
    badge,
    update,
    dispose() {
      badge.dispose();
      face.dispose();
    },
  };
}

export function flash(age: number) {
  const settle = ease((age - 0.023) / 0.037);
  return { pulse: ease(age / 0.009) * (1 - settle), settle };
}
