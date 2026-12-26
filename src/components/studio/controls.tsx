"use client";

import { useEffect } from "react";

// One audio channel per page. The lake video is silent and follows the score.
// Loading a different sample cancels the previous play request, even on slow networks.
export function mountStudio() {
  const root = document.querySelector<HTMLElement>("[data-studio]");
  if (!root) return;
  const audio = new Audio();
  const background = new Audio();
  const movie = root.querySelector("video");
  const controls = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-track]"));
  const menu = root.querySelector<HTMLButtonElement>(".ma-menu")!;
  const feedback = root.querySelector<HTMLElement>(".ma-feedback")!;
  const cancel = new AbortController();
  const opts = { signal: cancel.signal };
  let timer: ReturnType<typeof setTimeout>;
  let src = "",
    serial = 0,
    queuedSeek = 0;
  let playing = false,
    film = false,
    mix = false;
  let usingOpus = false;

  const shelf = root.querySelector<HTMLElement>(".ma-player")!;
  const mini = shelf.querySelector<HTMLButtonElement>("[data-mini]")!;
  const now = shelf.querySelector<HTMLElement>("[data-now]")!;
  const bars = shelf.querySelector<HTMLElement>(".ma-mini-line")!;
  let miniAllowed = false,
    scheduled = 0;

  // Surface pause and resume only while all the active in-page controls are out of reach.
  function refreshMini() {
    scheduled = 0;
    if (!miniAllowed || !src || document.querySelector("dialog[open]")) {
      shelf.hidden = true;
      return;
    }
    const inView = controls.some((b) => {
      if (b.dataset.track !== src || !b.getClientRects().length) return false;
      const r = b.getBoundingClientRect();
      return r.top + r.height / 2 > 0 && r.top + r.height / 2 < window.innerHeight - 30;
    });
    shelf.hidden = inView;
  }
  function queueRefresh() {
    if (!scheduled) scheduled = window.requestAnimationFrame(refreshMini);
  }
  window.addEventListener("scroll", queueRefresh, { ...opts, passive: true });
  window.addEventListener("resize", queueRefresh, opts);
  root.querySelectorAll("dialog").forEach((d) => {
    d.addEventListener("close", queueRefresh, opts);
    d.addEventListener(
      "click",
      (ev) => {
        if (ev.target !== d) return;
        const box = d.getBoundingClientRect();
        if (
          ev.clientX < box.left ||
          ev.clientX > box.right ||
          ev.clientY < box.top ||
          ev.clientY > box.bottom
        )
          d.close();
      },
      opts,
    );
  });
  function status(text: string) {
    clearTimeout(timer);
    feedback.textContent = text;
    if (text) timer = setTimeout(() => (feedback.textContent = ""), 4500);
  }
  function mark(active: boolean) {
    playing = active;
    if (active) miniAllowed = true;
    mini.classList.toggle("is-playing", active);
    mini.setAttribute("aria-label", active ? "Pause audio" : "Resume audio");
    queueRefresh();
    for (const button of controls) {
      const on = active && button.dataset.track === src;
      button.classList.toggle("is-playing", on);
      button.setAttribute("aria-label", (on ? "Pause " : "Play ") + button.dataset.name);
    }
  }
  function paint() {
    bars.style.setProperty(
      "--progress",
      (audio.duration ? (audio.currentTime / audio.duration) * 100 : 0) + "%",
    );
    root!.querySelectorAll<HTMLElement>("[data-time]").forEach((row) => {
      const active = row.dataset.time === src;
      const progress = active && audio.duration ? audio.currentTime / audio.duration : 0;
      const at = active ? Math.floor(audio.currentTime) : 0;
      const formatted = Math.floor(at / 60) + ":" + String(at % 60).padStart(2, "0");
      row.querySelector("time")!.textContent = formatted;
      const input = row.querySelector("input")!;
      input.value = String(Math.round(progress * 1000));
      row.style.setProperty("--progress", progress * 100 + "%");
      input.setAttribute("aria-valuetext", formatted);
    });
  }
  function stop() {
    ++serial;
    mark(false);
    audio.pause();
    background.pause();
    movie?.pause();
    root!.removeAttribute("data-buffering");
  }
  function sync() {
    if (!film || !movie || movie.readyState < 1) return;
    if (Math.abs(movie.currentTime - audio.currentTime) > 0.18) movie.currentTime = audio.currentTime;
  }
  function changeSong(button: HTMLButtonElement) {
    const id = button.dataset.song;
    if (id) {
      root!.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
        el.hidden = el.dataset.words !== id;
      });
      for (const row of controls.filter((c) => c.dataset.song))
        row.setAttribute("aria-pressed", String(row.dataset.song === id));
    }
    if (film) {
      for (const row of controls.filter((c) => c.hasAttribute("data-score")))
        row.setAttribute("aria-pressed", String(row === button));
      const linked = root!.querySelector<HTMLElement>("[data-cinema] [data-time]")!;
      linked.dataset.time = src;
      const curve = button.dataset.peaks
        ?.split(",")
        .map((h, i) => "M" + (i * 4 + 2) + " " + (20 - Number(h) / 2) + "v" + h)
        .join("");
      if (curve) linked.querySelector(".ma-groove path")?.setAttribute("d", curve);
      linked.querySelector("input")!.setAttribute("aria-label", "Seek in " + button.dataset.name);
      [linked.querySelector("button")!, root!.querySelector<HTMLButtonElement>("[data-film]")!].forEach(
        (b) => {
          b.dataset.track = src;
          b.dataset.name = button.dataset.name;
        },
      );
    }
  }
  function select(url: string) {
    stop();
    src = url;
    queuedSeek = 0;
    const origin =
      controls.find((b) => b.dataset.track === url && (b.dataset.song || b.hasAttribute("data-score"))) ||
      controls.find((b) => b.dataset.track === url)!;
    now.textContent = origin.dataset.name ?? "";
    miniAllowed = false;
    film = origin.hasAttribute("data-score");
    mix = !!origin.dataset.layer;
    if (mix) {
      background.src = origin.dataset.layer!;
      background.loop = true;
      background.volume = 0.39;
    }
    if (film && movie) {
      movie.muted = true;
      if (movie.readyState) movie.currentTime = 0;
    }
    changeSong(origin);
    usingOpus = film && !audio.canPlayType("audio/mp4") && !!audio.canPlayType("audio/webm");
    audio.src = usingOpus ? url.replace(/\.m4a$/, ".webm") : url;
    audio.loop = mix;
    paint();
    mark(false);
  }
  function fail() {
    stop();
    src = "";
    paint();
    status("Couldn’t load that recording. Tap play to try again.");
  }
  function playMovie(token: number) {
    if (!film || !movie || !playing) return;
    sync();
    movie.play().catch((err: DOMException) => {
      // Pausing to wait for the corresponding audio can interrupt a pending play().
      if (token === serial && playing && err.name !== "AbortError") {
        status("Playing the soundtrack only. Video unavailable.");
      }
    });
  }
  function toggle(url: string) {
    status("");
    if (src === url && playing) {
      stop();
      return;
    }
    if (url !== src) select(url);
    const token = ++serial;
    mark(true);
    root!.setAttribute("data-buffering", "");
    if (audio.ended) audio.currentTime = 0;
    playMovie(token);
    if (mix)
      background.play().catch(() => {
        if (token === serial) status("Playing rain only. Fireplace unavailable.");
      });
    audio.play().catch(() => {
      if (token === serial) handleAudioError();
    });
  }

  audio.addEventListener(
    "timeupdate",
    () => {
      paint();
      sync();
    },
    opts,
  );
  audio.addEventListener(
    "loadedmetadata",
    () => {
      if (queuedSeek && audio.duration) audio.currentTime = queuedSeek * audio.duration;
      queuedSeek = 0;
      paint();
    },
    opts,
  );
  audio.addEventListener(
    "ended",
    () => {
      miniAllowed = false;
      stop();
      audio.currentTime = 0;
      if (film && movie) movie.currentTime = 0;
      paint();
    },
    opts,
  );
  audio.addEventListener(
    "playing",
    () => {
      if (!playing) return;
      root!.removeAttribute("data-buffering");
      if (film && movie?.paused && !movie.ended) playMovie(serial);
      sync();
    },
    opts,
  );
  audio.addEventListener(
    "waiting",
    () => {
      if (!playing) return;
      root!.setAttribute("data-buffering", "");
      if (film && audio.currentTime > 0 && movie && movie.readyState >= 2) movie.pause();
    },
    opts,
  );
  audio.addEventListener(
    "pause",
    () => {
      if (playing && audio.paused && !audio.ended) stop();
    },
    opts,
  );
  function handleAudioError() {
    if (!src) return;
    if (film && !usingOpus && audio.canPlayType("audio/webm")) {
      const resume = playing;
      stop();
      usingOpus = true;
      audio.src = src.replace(/\.m4a$/, ".webm");
      if (resume) toggle(src);
      return;
    }
    fail();
  }
  audio.addEventListener(
    "error",
    () => {
      if (audio.error) handleAudioError();
    },
    opts,
  );
  root.querySelectorAll<HTMLInputElement>("[data-time] input").forEach((input) => {
    input.addEventListener(
      "input",
      () => {
        const next = Number(input.value) / 1000;
        const track = input.closest<HTMLElement>("[data-time]")!.dataset.time!;
        if (track !== src) select(track);
        if (audio.duration) {
          audio.currentTime = next * audio.duration;
          paint();
          sync();
        } else {
          queuedSeek = next;
          input.value = String(next * 1000);
          input.closest<HTMLElement>("[data-time]")!.style.setProperty("--progress", next * 100 + "%");
        }
      },
      opts,
    );
  });

  function setGroup(id: string, type: "show" | "category") {
    const buttonKey = type === "show" ? "show" : "category";
    const panelKey = type === "show" ? "screen" : "shelf";
    root!.querySelectorAll<HTMLButtonElement>("[data-" + buttonKey + "]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset[buttonKey] === id));
    });
    root!
      .querySelectorAll<HTMLElement>("[data-" + panelKey + "]")
      .forEach((p) => (p.hidden = p.dataset[panelKey] !== id));
    if (type === "show")
      root!
        .querySelectorAll<HTMLElement>("[data-caption]")
        .forEach((p) => (p.hidden = p.dataset.caption !== id));
    queueRefresh();
  }
  function jump() {
    const hash = location.hash.slice(1);
    const target = hash ? document.getElementById(hash) : null;
    if (!target) return;
    const trigger = target.closest<HTMLElement>("[data-show], [data-category]");
    if (trigger?.dataset.show) setGroup(trigger.dataset.show, "show");
    if (trigger?.dataset.category) setGroup(trigger.dataset.category, "category");
    if (hash === "library") setGroup("export", "show");

    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  root.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const b = event.target.closest("button");
      // Tapping the current hash again does not fire hashchange after switching tabs.
      const link = event.target.closest("a");
      if (link?.hash && link.getAttribute("href") === location.hash) jump();
      if (b === menu) {
        menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
        return;
      }
      menu.setAttribute("aria-expanded", "false");
      if (b?.dataset.track) toggle(b.dataset.track);
      if (b?.dataset.show) setGroup(b.dataset.show, "show");
      if (b?.dataset.category) setGroup(b.dataset.category, "category");
      if (b === mini && src) toggle(src);
      if (b?.hasAttribute("data-dismiss")) {
        miniAllowed = false;
        stop();
        shelf.hidden = true;
      }
      if (b?.dataset.open) {
        const dialog = document.getElementById(b.dataset.open);
        if (dialog instanceof HTMLDialogElement) {
          dialog.showModal();
          dialog.scrollTop = 0;
          queueRefresh();
        }
      }
      if (b?.hasAttribute("data-close")) b.closest("dialog")?.close();
    },
    opts,
  );
  document.addEventListener(
    "keydown",
    (ev) => {
      if (ev.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    },
    opts,
  );
  window.addEventListener("hashchange", jump, opts);
  window.addEventListener("pagehide", stop, opts);
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) stop();
    },
    opts,
  );
  jump();
  return () => {
    cancel.abort();
    stop();
    cancelAnimationFrame(scheduled);
    clearTimeout(timer);
    for (const media of [audio, background]) {
      media.removeAttribute("src");
      media.load();
    }
  };
}

export default function Controls() {
  useEffect(mountStudio, []);
  return null;
}
