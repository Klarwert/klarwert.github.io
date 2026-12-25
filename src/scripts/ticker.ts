/**
 * Der laufende Text im Kopf der Startseite: tippen, zuordnen, stehen lassen, löschen, nächste Zeile.
 * Steht still, wenn er nicht zu sehen ist, wenn jemand auf Pause drückt oder weniger Bewegung eingestellt hat.
 */
import type { HeroLine } from "../content/hero";

const [TYPE, ERASE, HOLD, FIRST_HOLD] = [38, 16, 3600, 2600];

/** `show` läuft, sobald eine Zeile fertig getippt ist. */
export function startTicker(root: HTMLElement, lines: HeroLine[], show: (line: HeroLine) => void): void {
  const what = root.querySelector<HTMLElement>("[data-what]")!;
  const tag = root.querySelector<HTMLElement>("[data-tag]")!;
  const pause = root.querySelector<HTMLButtonElement>("[data-pause]")!;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  pause.hidden = false;

  let [index, paused, visible] = [0, false, true];
  let wake: (() => void) | null = null;
  const running = () => !paused && visible && !document.hidden;
  const resume = () => running() && (wake?.(), (wake = null));
  const wait = async (ms: number) => {
    await new Promise((done) => setTimeout(done, ms));
    while (!running()) await new Promise<void>((done) => (wake = done));
  };

  pause.addEventListener("click", () => {
    paused = !paused;
    pause.setAttribute("aria-label", paused ? "Bewegung fortsetzen" : "Bewegung anhalten");
    root.toggleAttribute("data-paused", paused);
    resume();
  });
  new IntersectionObserver(([entry]) => ((visible = entry.isIntersecting), resume())).observe(what);
  document.addEventListener("visibilitychange", resume);

  void (async () => {
    await wait(FIRST_HOLD);
    for (;;) {
      tag.style.opacity = "0";
      for (let left = what.textContent!.length; left > 0; left -= 2) {
        what.textContent = what.textContent!.slice(0, Math.max(0, left - 2));
        await wait(ERASE);
      }
      index = (index + 1) % lines.length;
      const line = lines[index];
      const full = `${line.text} · ${line.amount}`;
      for (let length = 1; length <= full.length; length += 1) {
        what.textContent = full.slice(0, length);
        await wait(TYPE);
      }
      tag.textContent = line.tag;
      tag.style.opacity = "1";
      show(line);
      await wait(HOLD);
    }
  })();
}
