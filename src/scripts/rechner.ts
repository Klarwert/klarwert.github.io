/** Verbindet Formular und Ergebnis eines Rechners. Alles bleibt im Browser, übertragen wird nichts. */
import { formatAmountInputOnBlur, formatEurCompact } from "@app/lib/money";
import type { Calculator, Values, View } from "../lib/rechner/gemeinsam";
import { drawView } from "../lib/rechner/zeichnen";

type Control = HTMLInputElement | HTMLSelectElement;
const loaders = import.meta.glob<{ default: Calculator }>(["../lib/rechner/*.ts", "!../lib/rechner/{alle,gemeinsam,zeichnen,immobilie,klein}.ts"]);

const isKind = (c: Control, type: "checkbox" | "radio"): c is HTMLInputElement => c instanceof HTMLInputElement && c.type === type;

export async function startCalculator(root: HTMLElement): Promise<void> {
  const { default: calculator } = await loaders[`../lib/rechner/${root.dataset.calculator}.ts`]();
  const form = root.querySelector("form")!;
  const output = root.querySelector<HTMLElement>("[data-output]")!;
  const peek = root.querySelector<HTMLElement>("[data-peek]")!;
  const share = root.querySelector<HTMLButtonElement>("[data-share]")!;
  const controls = () => [...form.elements].filter((c): c is Control => (c instanceof HTMLInputElement || c instanceof HTMLSelectElement) && Boolean(c.name));
  let view: View | null = null;

  const read = (): Values => {
    const values: Values = { ...calculator.defaults };
    for (const c of controls()) {
      if (isKind(c, "checkbox")) values[c.name] = c.checked;
      else if (!isKind(c, "radio") || c.checked) values[c.name] = c.value;
    }
    return values;
  };
  const write = (values: Values) => {
    for (const c of controls()) {
      if (!(c.name in values)) continue;
      const value = values[c.name];
      if (isKind(c, "checkbox")) c.checked = value === true;
      else if (isKind(c, "radio")) c.checked = c.value === value;
      else c.value = String(value);
    }
  };
  const update = () => {
    const values = read();
    for (const field of calculator.fields) if (field.when) form.querySelector<HTMLElement>(`[data-field="${field.key}"]`)!.hidden = !field.when(values);
    view = calculator.compute(values);
    const open = new Set([...output.querySelectorAll<HTMLElement>("details[open]")].map((d) => d.dataset.title!));
    output.innerHTML = view ? drawView(view, open) : `<div class="answer"><p>${calculator.incomplete}</p></div>`;
    peek.textContent = view ? `${view.lead}: ${view.verdict}` : "";
  };

  form.addEventListener("input", (event) => {
    const c = event.target as Control;
    if (calculator.follow) write(calculator.follow(c.name, c.value));
    update();
  });
  form.addEventListener("focusout", ({ target }) => {
    if (target instanceof HTMLInputElement && target.dataset.money !== undefined) target.value = formatAmountInputOnBlur(target.value);
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", () => {
    history.replaceState(null, "", location.pathname);
    write(calculator.defaults);
    update();
  });

  /** Geteilte Angaben stehen hinter dem # und werden deshalb nie an einen Server geschickt. */
  const fromAddress = () => {
    const shared = new URLSearchParams(location.hash.slice(1));
    const known = [...shared].filter(([key]) => key in calculator.defaults).map(([key, value]) => [key, typeof calculator.defaults[key] === "boolean" ? value === "1" : value.slice(0, 20)]);
    if (known.length === 0) return;
    write(Object.fromEntries(known));
    update();
  };
  share.addEventListener("click", async () => {
    const changed = Object.entries(read()).filter(([key, value]) => value !== calculator.defaults[key]).map(([key, value]) => [key, typeof value === "boolean" ? (value ? "1" : "0") : value]);
    history.replaceState(null, "", `#${new URLSearchParams(changed as string[][])}`);
    const label = share.textContent;
    share.textContent = await navigator.clipboard.writeText(location.href).then(() => "Link kopiert", () => "Der Link steht in der Adresszeile");
    setTimeout(() => (share.textContent = label), 2500);
  });
  window.addEventListener("hashchange", fromAddress);
  fromAddress();
  // Was schon vor dem Laden dieses Skripts im Formular stand, getippt oder vom Browser wiederhergestellt, kennt das fertige Ergebnis noch nicht.
  if (view === null && Object.entries(read()).some(([key, value]) => value !== calculator.defaults[key])) update();
  share.hidden = false;

  /** Zeigt beim Überfahren oder Tippen die Werte eines Jahres. */
  const point = (event: PointerEvent) => {
    const area = (event.target as Element).closest<HTMLElement>("[data-plot] .area");
    const guide = output.querySelector<HTMLElement>("[data-guide]");
    if (!guide) return;
    guide.hidden = !area;
    if (!area || !view) return;
    const { labels, series } = view.chart;
    const box = area.getBoundingClientRect();
    const i = Math.round(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * (labels.length - 1));
    guide.style.left = `${(i / Math.max(1, labels.length - 1)) * 100}%`;
    guide.classList.toggle("left", i > labels.length / 2);
    guide.innerHTML = `<div><b>${labels[i]}</b>${series.map((s) => `<span><i style="background:${s.color}"></i>${s.name} <em class="num">${formatEurCompact(s.values[i])}</em></span>`).join("")}</div>`;
  };
  output.addEventListener("pointermove", point);
  output.addEventListener("pointerdown", point);
  output.addEventListener("pointerleave", () => (output.querySelector<HTMLElement>("[data-guide]")!.hidden = true));
}
