import { capSets } from "./cap-sets";

export type Launchable = {
  kind: "game" | "software" | "story";
  title: string;
  url: string;
  image?: string;
  date: string;
  year: number;
  about: string;
  note: string;
  tags: string;
  color: string;
};

let request: Promise<Launchable[]> | undefined;
/** One download shared by the keyboard and the wall. */
export function loadLaunchables() {
  request ??= fetch("/keyboard.json", { signal: AbortSignal.timeout(15000) })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<Launchable[]>;
    })
    .catch((error) => {
      request = undefined;
      throw error;
    });
  return request;
}

export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

export function remember(key: string, value?: string) {
  try {
    if (value === undefined) return localStorage.getItem(`nearbycoder:${key}`);
    localStorage.setItem(`nearbycoder:${key}`, value);
  } catch {}
  return value ?? null;
}

/* ── Keycap sets ── */
export function currentCaps() {
  const id = document.documentElement.dataset.caps;
  return Math.max(
    0,
    capSets.findIndex((set) => set.id === id),
  );
}
export function setCaps(id: string) {
  document.documentElement.dataset.caps = id;
  remember("caps", id);
  document.dispatchEvent(new Event("capschange"));
}

/* ── Switches: synthesized, so there is no audio to download ── */
export const switches = ["Silent", "Linear", "Tactile", "Clicky"] as const;
export type Switch = (typeof switches)[number];
let current: Switch =
  switches.find((name) => name === remember("switch")) ?? "Silent";
export const currentSwitch = () => current;
export function setSwitch(name: Switch) {
  current = name;
  remember("switch", name);
}

let audio: AudioContext | undefined;
let noise: AudioBuffer | undefined;
const profiles = {
  Linear: { thump: 150, body: 0.5, tick: 1500, bite: 0.1, click: 0 },
  Tactile: { thump: 210, body: 0.42, tick: 2400, bite: 0.2, click: 0 },
  Clicky: { thump: 260, body: 0.25, tick: 3800, bite: 0.26, click: 0.16 },
};

/** Play one key. Wider keys sound deeper; `soft` is for brushing past. */
export function thock({ width = 4, up = false, soft = false } = {}) {
  if (current === "Silent") return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") void audio.resume();
  if (!noise) {
    noise = audio.createBuffer(1, audio.sampleRate * 0.06, audio.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++)
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const sound = profiles[current];
  const now = audio.currentTime;
  const wobble = 0.94 + Math.random() * 0.12;
  const size = Math.min(1, 1.05 - width * 0.018);
  const level = (up ? 0.35 : 1) * (soft ? 0.3 : 1);
  const out = audio.createGain();
  out.gain.value = 0.5 * level;
  out.connect(audio.destination);

  const thump = audio.createOscillator();
  const thumpGain = audio.createGain();
  thump.frequency.setValueAtTime(sound.thump * 1.7 * wobble * size, now);
  thump.frequency.exponentialRampToValueAtTime(
    sound.thump * 0.6 * wobble * size,
    now + 0.05,
  );
  thumpGain.gain.setValueAtTime(sound.body, now);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
  thump.connect(thumpGain).connect(out);
  thump.start(now);
  thump.stop(now + 0.08);

  const tick = audio.createBufferSource();
  tick.buffer = noise;
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = sound.tick * wobble * (up ? 1.3 : 1);
  band.Q.value = 0.8;
  const tickGain = audio.createGain();
  tickGain.gain.value = sound.bite * 2.4;
  tick.connect(band).connect(tickGain).connect(out);
  tick.start(now);

  if (sound.click && !soft) {
    const click = audio.createOscillator();
    const clickGain = audio.createGain();
    click.type = "triangle";
    click.frequency.value = 4200 * wobble;
    clickGain.gain.setValueAtTime(sound.click, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
    click.connect(clickGain).connect(out);
    click.start(now);
    click.stop(now + 0.014);
  }
}

/** Wind for the one word that needs it. */
export function gust(seconds: number) {
  if (current === "Silent") return;
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const buffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 1.4;
  filter.frequency.setValueAtTime(180, now);
  filter.frequency.linearRampToValueAtTime(720, now + seconds * 0.5);
  filter.frequency.linearRampToValueAtTime(160, now + seconds);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.3, now + seconds * 0.4);
  gain.gain.linearRampToValueAtTime(0.001, now + seconds);
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start(now);
  source.stop(now + seconds);
}
