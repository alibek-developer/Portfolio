import * as THREE from "three";
import { FIRST, between, clamp, depth, lights, mix, panelAt, shotAt, shots } from "@/lib/vitrina";
import { drawScreen } from "./screens";

export type ScreenInfo = { slug: string; name: string; color: string };
const WARM = new THREE.Color("#ffc68c");
const TUBE = new THREE.Color("#ffe2bd");
const HALF = 6; // half the shop's width
const POOLS = 12;

function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Fine-grained stone: soft clouds plus grain. */
const stone = (base: number, spread: number) =>
  paint(512, 512, (c) => {
    c.fillStyle = `rgb(${base} ${base} ${base})`;
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * 512, y = Math.random() * 512, r = 40 + Math.random() * 120;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      const v = Math.random() > 0.5 ? 255 : 0;
      g.addColorStop(0, `rgb(${v} ${v} ${v} / ${0.05 * spread})`);
      g.addColorStop(1, `rgb(${v} ${v} ${v} / 0)`);
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 512);
    }
    const d = c.getImageData(0, 0, 512, 512);
    for (let i = 0; i < d.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 16 * spread;
      d.data[i] += n;
      d.data[i + 1] += n;
      d.data[i + 2] += n;
    }
    c.putImageData(d, 0, 0);
  });

const floorShader = {
  vertexShader: `varying vec3 vP; void main(){ vec4 p = modelMatrix * vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
  fragmentShader: `
    uniform sampler2D mirror; uniform vec2 res; uniform vec4 pools[${POOLS}]; uniform vec3 tint[${POOLS}]; uniform vec3 fog; varying vec3 vP;
    float h(vec2 p){ p = fract(p*vec2(123.34,345.45)); p += dot(p,p+34.345); return fract(p.x*p.y); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
    void main(){
      float inside = step(vP.z, .02) * step(abs(vP.x), ${HALF.toFixed(1)});
      float grain = n(vP.xz*42.), cloud = n(vP.xz*.55)*.65 + n(vP.xz*1.7)*.35;
      float wet = mix(smoothstep(.36,.62,cloud), .62, inside);
      vec2 uv = gl_FragCoord.xy / res;
      float dist = length(cameraPosition - vP), spread = mix(mix(.05,.012,wet), .012, inside);
      vec2 wob = (vec2(n(vP.xz*7.), n(vP.xz*7.+9.)) - .5) * mix(.02,.004,inside) + (grain-.5)*.004*(1.-inside);
      vec3 m = vec3(0.);
      for (int i=0;i<7;i++){ float k = (float(i)-3.)/3.; m += texture2D(mirror, uv + wob + vec2(0., k*spread)).rgb; }
      m /= 7.;
      vec3 base = mix(mix(vec3(.030,.033,.042), vec3(.012,.014,.020), wet) * (.7+.6*grain), vec3(.20,.165,.13)*(.86+.2*step(.80,n(vP.xz*26.))), inside);
      float joint = inside * (1. - smoothstep(.0,.018, min(abs(fract(vP.x/1.5+.5)-.5), abs(fract(vP.z/1.5)-.5))));
      base *= 1. - .35*joint;
      vec3 light = vec3(.10,.12,.17)*(1.-inside) + vec3(.012);
      for (int i=0;i<${POOLS};i++){ vec2 d = vP.xz - pools[i].xy; float q = dot(d,d)/(pools[i].z*pools[i].z); light += tint[i]*pools[i].w/(1.+q*q*1.6+q); }
      vec3 v = normalize(cameraPosition - vP);
      float fres = mix(.22, 1., pow(1.-clamp(v.y,0.,1.), 3.));
      vec3 col = base*light + m*fres*mix(mix(.22,.95,wet), .42, inside);
      col = mix(fog, col, exp(-dist*dist*.00055));
      gl_FragColor = vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

function person(mat: THREE.Material, skin: THREE.Material, hair: THREE.Material, hat: boolean) {
  const g = new THREE.Group();
  const coat = new THREE.LatheGeometry([[0, 1.5], [0.07, 1.5], [0.1, 1.46], [0.21, 1.4], [0.235, 1.28], [0.19, 1.02], [0.2, 0.86], [0.255, 0.52], [0.25, 0.5], [0, 0.5]].reverse().map(([x, y]) => new THREE.Vector2(x, y)), 20);
  coat.scale(1, 1, 0.68);
  g.add(new THREE.Mesh(coat, mat));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), skin);
  head.scale.set(0.88, 1.16, 1);
  head.position.y = 1.65;
  const legs = [-1, 1].map((s) => {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.045, 0.56, 10).translate(0, -0.28, 0), mat);
    l.position.set(s * 0.085, 0.56, 0);
    return l;
  });
  g.add(head, ...legs);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.122, 18, 14), hair);
  cap.scale.set(0.95, 1.12, 1);
  cap.position.set(0, 1.675, -0.028);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.15, 0.13, 16), mat);
  collar.position.y = 1.48;
  g.add(cap, collar);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.56, 4, 10), mat);
    arm.position.set(s * 0.235, 1.09, 0.02);
    arm.rotation.z = s * 0.075;
    g.add(arm);
  }
  if (hat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.014, 24), hair), crown = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.125, 0.13, 20), hair);
    brim.position.y = 1.735;
    crown.position.y = 1.8;
    g.add(brim, crown);
  }
  return { g, legs };
}

export class VitrinaScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private root = new THREE.Group();
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 90);
  private mirror = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType });
  private floor: THREE.ShaderMaterial;
  private people: { g: THREE.Group; legs: THREE.Mesh[]; x: number; z: number; v: number; phase: number }[] = [];
  private set: ((t: number, now: number) => void)[] = [];
  private path: ReturnType<typeof shots>;
  private w = 1;
  private h = 1;
  private ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  private slow = 0;
  private frame = 0;
  private sway = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, private items: ScreenInfo[], open: string, font: string) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;
    const night = new THREE.Color("#0d1628");
    this.scene.background = night;
    this.scene.fog = new THREE.FogExp2(night, 0.022);
    this.scene.add(this.root);
    this.path = shots(items.length, false);
    this.floor = new THREE.ShaderMaterial({
      ...floorShader,
      uniforms: {
        mirror: { value: this.mirror.texture }, res: { value: new THREE.Vector2(1, 1) }, fog: { value: night },
        pools: { value: Array.from({ length: POOLS }, () => new THREE.Vector4(0, 0, 1, 0)) }, tint: { value: Array.from({ length: POOLS }, () => WARM.clone()) },
      },
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), this.floor);
    ground.rotation.x = -Math.PI / 2;
    ground.name = "ground";
    this.scene.add(ground);
    this.build(open, font);
  }

  private add(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    this.root.add(m);
    return m;
  }

  private build(open: string, font: string) {
    const n = this.items.length, end = -depth(n), box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    const lam = (color: string, map?: THREE.Texture) => new THREE.MeshLambertMaterial(map ? { color, map } : { color });
    const glow = (color: THREE.ColorRepresentation) => new THREE.MeshBasicMaterial({ color, toneMapped: false });
    const grain = stone(200, 1);
    grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
    const facade = lam("#5d626c", grain), metal = lam("#1b1a19"), dark = lam("#23262d", grain), plaster = lam("#8d7b68", grain), wood = lam("#6e4a30"), ceiling = lam("#2a2521");
    const halo = paint(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgb(255 255 255 / .9)");
      g.addColorStop(0.25, "rgb(255 255 255 / .28)");
      g.addColorStop(1, "rgb(255 255 255 / 0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    });
    const aura = (color: THREE.ColorRepresentation, w: number, h: number, x: number, y: number, z: number) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }));
      m.scale.set(w, h, 1);
      m.position.set(x, y, z);
      this.root.add(m);
      return m.material;
    };
    const pools = this.floor.uniforms.pools.value as THREE.Vector4[], tints = this.floor.uniforms.tint.value as THREE.Color[];
    let used = 0;
    const pool = (x: number, z: number, r: number, color = WARM) => {
      const p = pools[used];
      tints[used++].copy(color);
      p.set(x, z, r, 0);
      return p;
    };
    const lamp = (color: THREE.ColorRepresentation, x: number, y: number, z: number, reach: number) => {
      const l = new THREE.PointLight(color, 0, reach, 1.7);
      l.position.set(x, y, z);
      this.root.add(l);
      return l;
    };
    this.root.add(new THREE.HemisphereLight("#8fb0f0", "#2a2c3a", 1.5));

    // ---- street: our building, its neighbours, a lamp
    const storeys = (cols: number, rows: number, lit: number) =>
      paint(cols * 64, rows * 96, (c) => {
        c.fillStyle = "#3a3f4a";
        c.fillRect(0, 0, cols * 64, rows * 96);
        for (let y = 0; y < rows; y++)
          for (let x = 0; x < cols; x++) {
            const on = (Math.sin(x * 12.9 + y * 78.2 + cols) * 43758.5) % 1;
            c.fillStyle = "#2c3039";
            c.fillRect(x * 64 + 13, y * 96 + 15, 38, 64);
            c.fillStyle = Math.abs(on) < lit ? "#d9a566" : "#11141c";
            c.fillRect(x * 64 + 16, y * 96 + 18, 32, 58);
            c.fillStyle = "#2c3039";
            c.fillRect(x * 64 + 31, y * 96 + 18, 2, 58);
          }
      });
    const tower = (w: number, h: number, x: number, z: number, cols: number, rows: number, lit: number) => {
      const map = storeys(cols, rows, lit);
      this.add(box(w, h, 8), new THREE.MeshLambertMaterial({ color: "#8f96a6", map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.55 }), x, h / 2, z - 4);
    };
    tower(12, 13, -12.4, 0.35, 8, 7, 0.26);
    tower(13, 10, 12.9, -0.3, 9, 5, 0.24);
    tower(16, 19, -28, -1, 10, 10, 0.2);
    tower(16, 16, 29, -2, 10, 8, 0.2);
    const upper = storeys(8, 4, 0.06);
    this.add(box(HALF * 2, 7.4, 7), new THREE.MeshLambertMaterial({ color: "#a3a9b8", map: upper, emissive: "#fff", emissiveMap: upper, emissiveIntensity: 0.5 }), 0, 9.05, -3.5);
    this.add(box(HALF * 2 + 0.3, 0.16, 0.9), facade, 0, 5.36, 0.1);
    this.add(box(HALF * 2, 1.6, 0.5), facade, 0, 4.5, -0.2);
    for (const s of [-1, 1]) {
      this.add(box(0.7, 3.8, 0.5), facade, s * (HALF - 0.35), 1.9, -0.2);
      this.add(box(4.1, 0.34, 0.5), facade, s * 3.25, 0.17, -0.2);
      this.add(box(0.12, 3.7, 0.2), metal, s * 1.16, 1.85, -0.05);
      this.add(box(0.05, 3.36, 0.1), metal, s * 3.25, 2, -0.05);
      const pane = new THREE.MeshBasicMaterial({ color: "#8fb0e0", transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending, depthWrite: false });
      this.add(new THREE.PlaneGeometry(4.1, 3.36), pane, s * 3.25, 2, 0.02);
    }
    this.add(box(HALF * 2 - 1.4, 0.12, 0.2), metal, 0, 3.7, -0.05);
    // the door leaves swing inwards
    for (const s of [-1, 1]) {
      const hinge = new THREE.Group();
      hinge.position.set(s * 1.1, 0, -0.05);
      const leaf = (w: number, h: number, x: number, y: number) => {
        const m = new THREE.Mesh(box(w, h, 0.06), metal);
        m.position.set(-s * x, y, 0);
        hinge.add(m);
      };
      leaf(0.07, 3.5, 0.04, 1.8);
      leaf(0.07, 3.5, 1.04, 1.8);
      leaf(1.05, 0.09, 0.54, 3.55);
      leaf(1.05, 0.2, 0.54, 0.1);
      const pull = new THREE.Mesh(box(0.03, 1.1, 0.05), lam("#c79a5b"));
      pull.position.set(-s * 0.93, 1.4, 0.08);
      hinge.add(pull);
      this.root.add(hinge);
      this.set.push((t) => (hinge.rotation.y = s * -1.45 * between(t, 3.1, 3.55)));
    }
    this.add(new THREE.CylinderGeometry(0.05, 0.08, 5, 10), metal, -7.6, 2.5, 3.4);
    this.add(box(1.1, 0.07, 0.16), metal, -7.1, 5, 3.4);
    this.add(box(0.6, 0.03, 0.14), glow(new THREE.Color("#dfe8ff").multiplyScalar(2.2)), -6.85, 4.95, 3.4);
    lamp("#b9cbff", -6.8, 4.6, 3.4, 22).intensity = 26;
    aura("#a9bdf5", 3.6, 3.6, -6.85, 4.9, 3.4).opacity = 0.55;
    pool(-6.8, 3.6, 3.4, new THREE.Color("#9db4f0")).w = 2.4;

    // ---- the sign: one line of light, then the word in the window
    const bar = this.add(box(1, 0.09, 0.07), glow("#000"), 0, 4.5, 0.12);
    const signLight = lamp(WARM, 0, 4.3, 1.5, 13), signAura = aura(WARM, 15, 2.8, 0, 4.5, 0.4), signPool = pool(0, 1.7, 3.6);
    const word = paint(512, 160, (c) => {
      c.font = `500 104px ${font}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.strokeStyle = c.shadowColor = "#fff";
      c.shadowBlur = 22;
      c.lineWidth = 4;
      c.strokeText(open, 256, 84);
      c.shadowBlur = 8;
      c.strokeText(open, 256, 84);
    });
    const neon = new THREE.MeshBasicMaterial({ map: word, color: "#ffb070", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.add(new THREE.PlaneGeometry(1.5, 0.47), neon, 2.15, 3.05, 0.05);
    this.set.push((t, now) => {
      const l = lights(t, n), flick = l.sign > 0 && l.sign < 1 ? (Math.sin(now * 47) > -0.3 ? 1 : 0.25) : 1, on = l.sign * flick;
      bar.scale.x = Math.max(0.001, 10.4 * l.sign);
      (bar.material as THREE.MeshBasicMaterial).color.copy(TUBE).multiplyScalar(on);
      signLight.intensity = 30 * on;
      signAura.opacity = 0.42 * on;
      signPool.w = 1.5 * on;
      neon.opacity = l.open;
    });

    // ---- the windows: two lit stands with real work on them
    const art = this.items.map((p) => paint(1280, 800, (c) => drawScreen(c, p.slug, p.name, p.color, font)));
    for (const s of [-1, 1]) {
      const map = art[s < 0 ? 1 % Math.max(1, n) : 2 % Math.max(1, n)] as THREE.Texture | undefined;
      this.add(box(1.5, 0.85, 0.8), lam("#b9a88f", grain), s * 3.3, 0.76, -1.5);
      this.add(box(0.7, 0.45, 0.7), lam("#b9a88f", grain), s * 4.75, 0.56, -1.3);
      const g = new THREE.Group();
      g.position.set(s * 3.3, 1.93, -1.5);
      g.rotation.set(-0.06, s * -0.16, 0);
      const face = new THREE.MeshBasicMaterial({ map, color: "#000" });
      const slab = new THREE.Mesh(box(2.1, 1.36, 0.06), metal), pic = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.25), face);
      pic.position.z = 0.035;
      g.add(slab, pic);
      this.root.add(g);
      const l = lamp(WARM, s * 3.3, 3.35, -0.9, 8), a = aura(WARM, 5, 3.6, s * 3.3, 2, -1.7), p = pool(s * 3.2, 1.3, 2.3);
      this.set.push((t) => {
        const on = lights(t, n).windows;
        l.intensity = 17 * on;
        a.opacity = 0.2 * on;
        p.w = 2.1 * on;
        face.color.setScalar(on * 1.05);
      });
    }

    // ---- inside: slatted walls, a dark ceiling with rows of light
    const len = -end;
    grain.repeat.set(2, 2);
    this.add(box(0.2, 3.8, len), plaster, -HALF + 0.1, 1.9, end / 2);
    this.add(box(0.2, 3.8, len), plaster, HALF - 0.1, 1.9, end / 2);
    this.add(box(HALF * 2, 0.2, len), ceiling, 0, 3.82, end / 2 - 0.4);
    this.add(box(HALF * 2, 3.8, 0.3), dark, 0, 1.9, end - 0.15);
    const count = Math.floor((len - 3.4) / 0.24), slats = new THREE.InstancedMesh(box(0.1, 3.7, 0.1), wood, count * 2), m4 = new THREE.Matrix4();
    for (let i = 0; i < count; i++) for (const s of [0, 1]) slats.setMatrixAt(i * 2 + s, m4.makeTranslation(s ? HALF - 0.26 : -HALF + 0.26, 1.85, -3 - i * 0.24));
    slats.frustumCulled = false;
    this.root.add(slats);
    const rows = Math.max(3, Math.round(len / 4.2)), halls = [0, 1, 2].map((i) => lamp(WARM, 0, 3.2, -4 - (i * (len - 8)) / 2, 13));
    const hallPools = halls.map((l) => pool(0, l.position.z, 4.2));
    for (let i = 0; i < rows; i++) {
      const mat = glow("#000");
      for (const x of [-2, 2]) this.add(box(0.05, 0.03, 3.2), mat, x, 3.71, -2.6 - i * 4.2);
      this.set.push((t) => mat.color.copy(TUBE).multiplyScalar(lights(t, n).ceiling(i)));
    }
    this.set.push((t) => {
      // the room dims a little so the screens do the talking
      const dim = 1 - 0.45 * between(t, FIRST - 0.6, FIRST - 0.1);
      halls.forEach((l, i) => {
        const on = lights(t, n).ceiling(i * 2) * dim;
        l.intensity = 20 * on;
        hallPools[i].w = 1.7 * on;
      });
    });

    // ---- one standing screen per project; a single moving light follows the one in view
    const spot = lamp("#ffffff", 0, 2, 0, 7), spotPool = pool(0, 0, 1.7, new THREE.Color("#ffffff"));
    this.items.forEach((p, i) => {
      const at = panelAt(i), g = new THREE.Group(), face = new THREE.MeshBasicMaterial({ map: art[i], color: "#000" });
      g.position.set(at.x, 0, at.z);
      g.rotation.y = at.turn;
      const frame = new THREE.Mesh(box(3.36, 2.16, 0.1), metal), pic = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2), face), foot = new THREE.Mesh(box(2.2, 0.06, 0.7), metal);
      frame.position.y = 1.85;
      pic.position.set(0, 1.85, 0.056);
      foot.position.y = 0.03;
      g.add(frame, pic, foot);
      for (const x of [-0.95, 0.95]) {
        const leg = new THREE.Mesh(box(0.05, 0.8, 0.05), metal);
        leg.position.set(x, 0.4, 0);
        g.add(leg);
      }
      this.root.add(g);
      const a = aura(p.color, 6.4, 4.6, at.x - Math.sin(at.turn) * 0.2, 1.85, at.z - Math.cos(at.turn) * 0.2);
      this.set.push((t) => {
        const on = lights(t, n).panel(i);
        face.color.setScalar(0.03 + on);
        a.opacity = 0.2 * on;
      });
    });
    const hue = new THREE.Color();
    this.set.push((t) => {
      if (!n) return;
      const i = clamp(Math.round(t - FIRST), 0, n - 1), at = panelAt(i), on = lights(t, n).panel(i);
      hue.set(this.items[i].color).lerp(new THREE.Color("#fff"), 0.55);
      spot.position.set(at.x + Math.sin(at.turn) * 1.3, 1.9, at.z + Math.cos(at.turn) * 1.3);
      spot.color.copy(hue);
      spot.intensity = 7 * on;
      spotPool.set(spot.position.x, spot.position.z, 1.7, 1.1 * on);
      tints[pools.indexOf(spotPool)].copy(hue);
    });

    // ---- the end of the room: an empty, lit arch waiting for the next window
    const arch = new THREE.Shape();
    arch.moveTo(-1.55, 0);
    arch.lineTo(-1.55, 1.75);
    arch.absarc(0, 1.75, 1.55, Math.PI, 0, true);
    arch.lineTo(1.55, 0);
    const wash = paint(256, 256, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, "#c98a52");
      g.addColorStop(0.55, "#f3bd83");
      g.addColorStop(1, "#ffe6c4");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    });
    const shape = new THREE.ShapeGeometry(arch, 32), uv = shape.attributes.uv, pos = shape.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + 1.55) / 3.1, pos.getY(i) / 3.3);
    const niche = new THREE.MeshBasicMaterial({ map: wash, color: "#000" });
    this.add(shape, niche, 0, 0.14, end + 0.02);
    this.add(box(3.9, 0.14, 1.1), lam("#b9a88f", grain), 0, 0.07, end + 0.55);
    const nicheLight = lamp(WARM, 0, 1.8, end + 1.6, 12), nicheAura = aura(WARM, 12, 10, 0, 1.9, end + 0.3), nichePool = pool(0, end + 2, 2.8);
    this.set.push((t) => {
      const on = lights(t, n).niche;
      niche.color.setScalar(0.05 + on * 1.05);
      nicheLight.intensity = 22 * on;
      nicheAura.opacity = 0.1 * on;
      nichePool.w = 2.4 * on;
    });

    // ---- people
    const coats = ["#2b2f3a", "#3d2f2a", "#22252c", "#4a4238", "#2a3440", "#33272b", "#1f2229"].map((c) => lam(c)), skin = lam("#8a6552"), hair = lam("#17130f");
    coats.forEach((c, i) => {
      const { g, legs } = person(c, skin, hair, i % 3 === 1);
      g.scale.setScalar(0.98 + ((i * 37) % 11) / 90);
      this.root.add(g);
      this.people.push({ g, legs, x: -13 + i * 4.1, z: 1.7 + ((i * 53) % 29) / 10, v: (i % 2 ? -1 : 1) * (0.75 + ((i * 31) % 10) / 25), phase: i * 1.7 });
    });
  }

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(w, h, false);
    const k = this.ratio * 0.5;
    this.mirror.setSize(Math.max(2, Math.round(w * k)), Math.max(2, Math.round(h * k)));
    (this.floor.uniforms.res.value as THREE.Vector2).set(w * this.ratio, h * this.ratio);
    const narrow = w < 768;
    this.camera.aspect = w / h;
    this.camera.fov = narrow ? 62 : clamp(38 * Math.sqrt(1.7 / (w / h)), 34, 50);
    this.path = shots(this.items.length, narrow);
  }

  render(t: number, now: number, dt: number, pointer: { x: number; y: number }, still: boolean) {
    const s = shotAt(this.path, t), narrow = this.w < 768;
    const soft = 1 - Math.exp(-dt * 3);
    this.sway.x += ((still ? 0 : pointer.x) - this.sway.x) * soft;
    this.sway.y += ((still ? 0 : pointer.y) - this.sway.y) * soft;
    this.camera.position.set(s.eye[0] + this.sway.x * 0.35, s.eye[1] - this.sway.y * 0.14, s.eye[2]);
    this.camera.lookAt(...s.look);
    const dx = narrow ? 0 : -0.2 * s.aside * this.w, dy = narrow ? 0.17 * this.h : 0;
    this.camera.setViewOffset(this.w, this.h, dx, dy, this.w, this.h);

    // passers-by; two of them stop once there is something to look at
    this.people.forEach((p, i) => {
      const outside = t < 4.4;
      p.g.visible = outside;
      if (!outside) return;
      const stop = i < 2 ? between(t, 1.75 + i * 0.6, 2.05 + i * 0.6) : 0;
      if (!still) p.x += p.v * dt * (1 - stop);
      if (p.x > 15) p.x = -15;
      if (p.x < -15) p.x = 15;
      const part = between(t, 3, 3.5) * (i < 2 ? 0 : 1), away = Math.sign(p.x || 1) * Math.max(Math.abs(p.x), 3.4);
      const spotX = i ? -1.7 : 2.5;
      p.g.position.set(mix(mix(p.x, away, part), spotX, stop), 0, mix(p.z, 1.25, stop));
      p.g.rotation.y = mix(p.v > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI, stop);
      const step = still ? 0.3 : Math.sin(now * 6.2 * Math.abs(p.v) + p.phase) * (1 - stop);
      // legs swing along the walking direction
      p.legs[0].rotation.x = step * 0.42;
      p.legs[1].rotation.x = -step * 0.42;
      p.g.position.y = Math.abs(step) * 0.018;
    });
    for (const f of this.set) f(t, still ? 0 : now);

    const ground = this.scene.getObjectByName("ground")!;
    if (this.slow < 2 || this.frame++ % 2 === 0) {
      ground.visible = false;
      this.root.scale.y = -1;
      this.renderer.toneMapping = THREE.NoToneMapping;
      this.renderer.setRenderTarget(this.mirror);
      this.renderer.render(this.scene, this.camera);
      this.renderer.setRenderTarget(null);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.root.scale.y = 1;
      ground.visible = true;
    }
    this.renderer.render(this.scene, this.camera);
  }

  /** Called when frames are slow: lower the resolution first, then refresh reflections every other frame. */
  ease() {
    if (this.slow >= 3) return;
    this.slow++;
    this.ratio = [1.5, 1, 0.85, 0.7][this.slow] * Math.min(1, window.devicePixelRatio || 1);
    this.resize(this.w, this.h);
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      for (const x of Array.isArray(m.material) ? m.material : m.material ? [m.material] : []) {
        (x as THREE.MeshBasicMaterial).map?.dispose();
        x.dispose();
      }
    });
    this.mirror.dispose();
    this.renderer.dispose();
  }
}
