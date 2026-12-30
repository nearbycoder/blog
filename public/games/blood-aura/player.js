// Flat host for the two Blood Aura worlds. The WASM owns both the rules and
// the scene. Input and state offsets are in the pinned xr-engine packages.
const canvas = document.querySelector("#world");
const readout = document.querySelector("#readout");
const toggle = document.querySelector("#toggle");
const reset = document.querySelector("#reset");
const modes = document.querySelectorAll("[data-mode]");
const table = !!modes.length;
const world = table ? "tabletop" : "pulse";

function unavailable() {
  for (const button of document.querySelectorAll(".player button"))
    button.disabled = true;
  readout.textContent =
    "The game couldn’t start. Try reloading with WebGL 2 enabled or watch the recording below.";
}

async function play() {
  const {
    Experience,
    createGLRenderer,
    abi: a,
  } = await import("./blood-xr.js");
  const renderer = await createGLRenderer(canvas);
  if (!renderer) return unavailable();
  const game = await Experience.load(
    fetch(new URL(`aura-${world}.wasm`, import.meta.url)),
  );
  const { e, h } = game;
  const size = table ? 24 : 16;
  const addr = e.blood_alloc(size * 4, 16);
  const hz = table ? 90 : 120;
  // The renderer can grow WASM memory during mesh upload. Use the refreshed view.
  game.input[a.IN_VIEW_COUNT] = 1;
  game.input[a.IN_MODE] = a.MODE_FLAT;
  game.input[a.IN_BLEND] = a.BLEND_OPAQUE;
  game.input[a.IN_DEVICE] = a.DEVICE_DESKTOP;
  game.input[a.IN_REFRESH_HZ] = hz;
  game.input[a.IN_BEAT] = a.NO_BEAT;

  // Look straight down the corridor, or down at the board from one metre
  // away. The pointer ray and the rendered view use the same projection.
  const pitch = table ? -1.17 : 0;
  const s = Math.sin(pitch),
    c = Math.cos(pitch);
  const y = table ? 0.95 - s : 1.6;
  const z = table ? -1.1 + c : 0;
  game.input.set(
    [0, y, z, Math.sin(pitch / 2), 0, 0, Math.cos(pitch / 2)],
    a.IN_HEAD,
  );
  game.input.set(
    [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, -c * y - s * z, s * y - c * z, 1],
    a.IN_VIEWS,
  );
  let width, height;
  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    const aspect = canvas.width / canvas.height;
    height = table
      ? Math.max(0.405, 0.505 / aspect)
      : Math.max(0.64, 0.73 / aspect);
    width = aspect * height;
    const near = 0.05,
      far = 120;
    game.input.set(
      [
        1 / width,
        0,
        0,
        0,
        0,
        1 / height,
        0,
        0,
        0,
        0,
        (far + near) / (near - far),
        -1,
        0,
        0,
        (2 * far * near) / (near - far),
        0,
      ],
      a.IN_VIEWS + 16,
    );
  }

  let time = 0,
    running = table,
    down = false,
    tap = false,
    pointer = null;
  let px = table ? 0.9 : 0,
    py = 0;
  let file = 4,
    rank = 1;
  let last = 0,
    budget = 0,
    queued = 0;
  function step(dt) {
    game.input[a.IN_DT] = dt;
    game.input[a.IN_TIME] = time;
    game.input[a.IN_DESKTOP + a.DESK_X] = px;
    game.input[a.IN_DESKTOP + a.DESK_Y] = py;
    game.input[a.IN_DESKTOP + a.DESK_BUTTONS] = down || tap ? 1 : 0;
    if (dt > 0) tap = false;
    game.frame();
    time += dt;
  }

  function status() {
    e[world + "_state"](h, addr, size);
    const state = new Uint32Array(e.memory.buffer, addr, size);
    if (!table) {
      const [score, combo, wave, , , mult] = state;
      return `${running ? "" : time ? "Paused · " : ""}Wave ${wave} · ${score} points · ${combo} in a row · ×${mult}`;
    }
    const side = state[1] ? "Crimson" : "Cyan";
    const winner = state[1] ? "Cyan" : "Crimson";
    if (state[13]) return `Checkmate · ${winner} wins`;
    if (state[14]) return state[0] ? `${winner} wins` : "Stalemate";
    const square = (n) => "abcdefgh"[n % 8] + (1 + Math.floor(n / 8));
    const target = state[5] < 64 ? ` → ${square(state[5])}` : "";
    const cursor = state[2]
      ? ` · Holding ${square(state[3])}${target}`
      : state[4] < 64
        ? ` · ${square(state[4])}`
        : "";
    return `${side} to move${state[12] ? " · Check" : ""} · ${state[11]} ${state[11] === 1 ? "move" : "moves"} · ${state[19]} captured${cursor}`;
  }

  function paint() {
    game.sync(renderer);
    // Additive headset highlights otherwise clip to white on a flat display.
    game.env[a.ENV_EXPOSURE] = table ? 0.118 : 0.07;
    renderer.begin(game);
    renderer.drawFlat(game);
    const text = status();
    if (readout.textContent !== text) readout.textContent = text;
  }
  function draw(now) {
    queued = 0;
    if (!running) return;
    budget += Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    if (budget >= 1 / hz) {
      while (budget >= 1 / hz) {
        step(1 / hz);
        budget -= 1 / hz;
      }
      paint();
    }
    request();
  }
  function request() {
    if (running && !queued) queued = requestAnimationFrame(draw);
  }
  function setRunning(on) {
    running = on;
    last = budget = 0;
    if (!table)
      toggle.textContent = running ? "Pause" : time ? "Resume" : "Start";
    if (on) request();
    paint();
  }
  function restart(mode) {
    pointer = null;
    tap = down = false;
    time = 0;
    file = 4;
    rank = 1;
    px = table ? 0.9 : 0;
    py = 0;
    if (mode != null) {
      e.tabletop_set_mode(h, mode);
      for (const button of modes)
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.mode === mode),
        );
    } else e[world + "_reset"](h);
    step(0);
    setRunning(table);
  }

  resize();
  step(0);
  game.sync(renderer);
  renderer.prepare(game);
  await renderer.ready();
  setRunning(table);
  for (const button of document.querySelectorAll(".player button"))
    button.disabled = false;
  for (const button of modes)
    button.onclick = () => {
      if (button.getAttribute("aria-pressed") !== "true")
        restart(button.dataset.mode);
    };
  reset.onclick = () => restart();
  if (toggle)
    toggle.onclick = () => {
      setRunning(!running);
      if (running) {
        canvas.closest(".stage").scrollIntoView({ block: "nearest" });
        canvas.focus({ preventScroll: true });
      }
    };

  // A quick tap can begin and end between animation frames.
  function press(held) {
    if (!running) return;
    // A drag must publish its final target before the release tick.
    if (table && down && !held) step(1 / hz);
    down = held;
    if (table) {
      step(1 / hz);
      paint();
    } else if (held) {
      // Let the fixed clock consume the tap without advancing the round.
      tap = true;
    }
  }
  function aim(event) {
    const rect = canvas.getBoundingClientRect();
    px = (2 * (event.clientX - rect.left)) / rect.width - 1;
    py = 1 - (2 * (event.clientY - rect.top)) / rect.height;
  }
  function cancel() {
    pointer = null;
    tap = false;
    if (table) px = 0.99;
    if (down) press(false);
    if (!table && running) setRunning(false);
  }
  canvas.onpointerdown = (event) => {
    if (!running || pointer != null || event.button !== 0) return;
    pointer = event.pointerId;
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(pointer);
    aim(event);
    press(true);
  };
  canvas.onpointermove = (event) => {
    if (pointer === event.pointerId || (pointer == null && !down)) aim(event);
  };
  canvas.onpointerup = (event) => {
    if (pointer !== event.pointerId) return;
    pointer = null;
    aim(event);
    press(false);
  };
  canvas.onpointercancel = (event) => {
    if (pointer === event.pointerId) cancel();
  };
  canvas.onkeydown = (event) => {
    if (!running || event.altKey || event.metaKey || event.ctrlKey) return;
    const dx =
      Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
    const dy =
      Number(event.key === "ArrowUp") - Number(event.key === "ArrowDown");
    if (!dx && !dy && event.key !== " " && event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Escape") return cancel();
    const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
    if (table) {
      file = clamp(file + dx, 0, 7);
      rank = clamp(rank + dy, 0, 7);
      const dz = (3.5 - rank) * 0.08;
      const distance = 1 - dz * c;
      px = ((file - 3.5) * 0.08) / (distance * width);
      py = (dz * s) / (distance * height);
    } else {
      px = clamp(px + (dx * 0.14) / width, -1, 1);
      py = clamp(py + (dy * 0.14) / height, -1, 1);
    }
    if (event.key === " " && !event.repeat) press(!down);
  };
  canvas.onkeyup = (event) => {
    if (!table && event.key === " ") press(false);
  };
  canvas.onblur = () => {
    if (down) cancel();
  };
  window.addEventListener("blur", cancel);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancel();
  });
  new ResizeObserver(() => {
    resize();
    step(0);
    paint();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) cancel();
    if (table) setRunning(entry.isIntersecting);
  }).observe(canvas);
  canvas.addEventListener("webglcontextlost", () => {
    running = false;
    unavailable();
  });
}

play().catch((error) => {
  console.error(error);
  unavailable();
});
