// Every language model, measured: accuracy, CPU, RAM, time per step and size, from each pack's own manifest
// and the 1-thread measurements in data/model-footprint-1t.json (see scripts/fetch-data.mjs). The same numbers
// are published as /data/language-models.json, for researchers and other programs.
import type { Row, Section } from "../types";
import { models, type ModelRow, type OnPi } from "../../services/data";

const pc = (n: number) => `${n.toFixed(2)} %`;
const core = (n: number) => `${(n * 100).toFixed(1)} %`;
const speed = (n: number) => `${Math.round(1 / n)}×`;

// The same models on a Raspberry Pi 5 (data/pi5-1t.json, see scripts/fetch-data.mjs): one row per model, "—" for a
// model not measured there yet. Errors: the YouTube test, or for English (which has none) 40 FLEURS test clips.
function piRow(label: string, p: OnPi | null | undefined): Row {
  const t = p?.youtube_test ?? p?.fleurs_40;
  const unit = t?.measure === "cer" ? " (characters)" : "";
  const what = p?.fleurs_40 && !p.youtube_test ? " (40 read clips)" : "";
  return p && t
    ? [label, pc(t.pi5) + unit + what, pc(t.pc) + unit + what, core(p.cpu_cores), `${p.ram_mb} MB`, `${p.step_p95_ms.toFixed(1)} ms`]
    : [label, "—", "—", "—", "—", "—"];
}
const piAll = models ? [models.english?.pi5, ...models.rows.map((m) => m.pi5)].filter((p) => p) as OnPi[] : [];
// the largest gap between the Pi's and the PC's errors on the same clips, rounded up to 0.1
const piGap = piAll.length ? Math.ceil(10 * Math.max(...piAll.map((p) => {
  const t = p.youtube_test ?? p.fleurs_40; return t ? Math.abs(t.pi5 - t.pc) : 0;
})) - 1e-9) / 10 : null;
const label = (m: ModelRow) => m.name.endsWith(")") ? `${m.name.slice(0, -1)}, ${m.native})` : `${m.name} (${m.native})`;

function row(m: ModelRow): Row {
  const unit = m.measure === "cer" ? " (characters)" : "";
  return [
    { label: label(m), href: m.readme },
    pc(m.youtube) + unit, pc(m.average) + unit, core(m.cpu_cores), `${m.ram_mb} MB`, `${m.step_p95_ms.toFixed(1)} ms`,
    speed(m.cpu_cores), `${m.onnx_mb.toFixed(1)} MB`,
  ];
}

export const modelsSection: Section | null = models ? {
  id: "models",
  nav: "Models",
  title: "Every language model, measured",
  blocks: [
    { p: "Each language is NowCaption's own streaming speech model: an int8 ONNX transducer for sherpa-onnx that runs on the CPU, offline, and turns 16 kHz audio into text in 80 ms steps. Here is how each one does, measured the same way for every language." },
    {
      table: {
        id: "language-models",
        caption: "NowCaption's speech models: accuracy, CPU, memory, speed and size",
        columns: [
          "Language",
          { label: "Errors, YouTube test", num: true },
          { label: "Errors, every test", num: true },
          { label: "CPU", num: true },
          { label: "RAM", num: true },
          { label: "Time per 80 ms step (p95)", num: true },
          { label: "Speed", num: true },
          { label: "Model files", num: true },
        ],
        rows: [
          ...(models.english ? [[
            "English (built in)",
            "—", `${models.english.wer_everyday.toFixed(2)} % (8 everyday sets)`,
            core(models.english.cpu_cores), `${models.english.ram_mb} MB`, `${models.english.step_p95_ms.toFixed(1)} ms`,
            speed(models.english.cpu_cores), `${models.english.onnx_mb.toFixed(1)} MB`,
          ] as Row] : []),
          ...models.rows.map(row),
        ],
        note: "Lower errors are better. Measured on 1 thread, as NowCaption runs them; what each number means is below.",
      },
    },
    { h3: "What the numbers mean", id: "models-terms" },
    {
      list: [
        [{ strong: "Errors" }, ": the word error rate (for Chinese and Japanese, written without spaces, the character error rate), in %: the share of words or characters that had to be changed, added or removed to match what was said."],
        [{ strong: "YouTube test" }, ": 400 clips from whole videos held out from training, scored against machine transcripts. ", { strong: "Every test" }, ": the average over the YouTube test and read speech (FLEURS, and Common Voice, VoxPopuli or Multilingual LibriSpeech). Each language's README, linked from its name, lists its tests and what it was trained on."],
        [{ strong: "English" }, " comes with NowCaption and was tested differently, so it has no YouTube test like the others: its figure is the average over 8 sets of everyday speech (meetings, calls, podcasts, accents, noisy recordings), and on clear read speech it gets 2.7% of words wrong; see the benchmarks below. It shows each word in its final form a median of 0.20 seconds after it is said; the other languages stream the same way, 80 ms at a time, but were not timed like that."],
        [{ strong: "CPU" }, ": the share of one CPU core while captioning non-stop speech in real time. ", { strong: "Speed" }, ": how many times faster than real time one core works through speech. ", { strong: "RAM" }, ": the memory it needs."],
        [{ strong: "Time per 80 ms step (p95)" }, ": how long the slowest 5% of the 80 ms steps take to compute. Well under 80 ms means captions never fall behind."],
        [{ strong: "Model files" }, ": the size of the model on disk (the download is a little smaller, compressed)."],
        [`CPU, RAM and time per step were measured with ${models.method}, on ${models.machine}, ${models.measured}.`],
        [{ strong: "Trained on" }, ": Arabic, Bulgarian and Lithuanian from start to finish on an AMD Radeon AI PRO R9700 graphics card (32 GB) in our desktop PC, as was the start of the Chinese model's training; English, Vietnamese and the other languages on an NVIDIA GeForce RTX 5060 Ti (16 GB) in a second computer."],
      ],
    },
    ...(models.pi5 && piGap !== null ? [
      { h3: "On a Raspberry Pi 5", id: "models-pi5" },
      { p: `The same models on ${models.pi5.machine}, measured the same way ${models.pi5.measured}. Each needs about a fifth of one of the Pi's four cores (Chinese, with its wider search, under a third) and stays far below 80 ms per step, so a Pi 5 keeps up with live speech. On the same test clips, the Pi's errors were within ${piGap.toFixed(1)} points of a PC's for every language: it captions just as accurately.` },
      {
        table: {
          id: "language-models-pi5",
          caption: "The same models on a Raspberry Pi 5: errors next to a PC's, CPU, memory and time per step",
          columns: [
            "Language",
            { label: "Errors, Raspberry Pi 5", num: true },
            { label: "Errors, PC", num: true },
            { label: "CPU", num: true },
            { label: "RAM", num: true },
            { label: "Time per 80 ms step (p95)", num: true },
          ],
          rows: [
            ...(models.english ? [piRow("English (built in)", models.english.pi5)] : []),
            ...models.rows.map((m) => piRow(label(m), m.pi5)),
          ],
          note: "Errors from NowCaption's own recognition, with the test clips played as one live stream on both machines, so they differ a little from the table above, which tests each model on its own.",
        },
      },
    ] as Section["blocks"] : []),
    { p: ["The same numbers as JSON, for researchers and other programs: ", { label: "language-models.json", href: "/data/language-models.json" }, ". Every model is on ", { label: "Hugging Face", href: "https://huggingface.co/Techlm77/nowcaption-models" }, ", with its README, licence (CC-BY-4.0) and sources."] },
  ],
} : null;
