// How the speech model was made.
import type { Section } from "../types";

export const training: Section = {
  id: "training",
  nav: "Training",
  title: "How the speech model was made",
  blocks: [
    { p: "NowCaption's speech model wasn't trained from scratch. Like most good speech models, it starts from an existing model that already understands English, and is then trained further for the job." },
    {
      timeline: [
        {
          title: "The foundation: NVIDIA's streaming FastConformer",
          text: [
            "NVIDIA's ",
            {
              label: "stt_en_fastconformer_hybrid_large_streaming_multi",
              href: "https://huggingface.co/nvidia/stt_en_fastconformer_hybrid_large_streaming_multi",
            },
            " (CC-BY-4.0) was picked from a screen of streaming models: it was accurate, needed only 80 ms of look-ahead and ran comfortably on one CPU thread.",
          ],
        },
        {
          title: "v2 (NowCaption 1.1.6)",
          text: "Fine-tuned on freely licensed English speech (People's Speech, YODAS2, AMI, VoxPopuli and LibriSpeech), then averaged half and half with the original weights. It made fewer mistakes than the original, but it had a weakness: in a long live stream it lost words when someone started speaking after a pause (17.3% of words wrong in continuous use, against 13.5% with a fresh stream).",
        },
        {
          title: "The v3 training data",
          text: "About 3,300 hours of speech under CC0 and CC-BY licences: NVIDIA's Granary labels for YODAS videos, Common Voice 22, AMI, LibriSpeech and VoxPopuli, with background noise and room echo added to some of it. The training items join several clips with pauses between them, so the model learns what NowCaption hears. Speakers and sentences from the test sets were removed. Training ran on one NVIDIA GeForce RTX 5060 Ti (16 GB).",
        },
        {
          title: "Run 1",
          text: "Cut the words lost after pauses, but words appeared later the longer it trained. The cause: the training's time masks (which hide stretches of audio so the model learns to cope) hid whole words in the long training items. Shorter masks stopped the drift but didn't undo it.",
        },
        { title: "Run 2", text: "Added more single short sentences. Words came later still, and Common Voice didn't improve, so it was stopped." },
        {
          title: "Run 3",
          text: "Run 1's data with short masks and FastEmit (a training setting that encourages the model to output words promptly). It kept the accuracy gains with words as quick as v2's. Its accuracy stopped improving after about 4 hours, while the delay swung by 20 to 40 ms from one save to the next: training longer didn't simply make it better.",
        },
        {
          title: "The choice: a3-i25",
          text: "The released model blends two saves of run 3 in weight space: three quarters of the save after 4 hours and one quarter of the save after 8 hours. That kept the 4-hour save's speed with more of the 8-hour save's accuracy, and it beat the 4-hour save beyond chance on the eight test sets. It was then confirmed on the accent set and on 400 other clips per set that played no part in the choice. Each run's pass and fail rules were written down before its first score.",
        },
        {
          title: "v4 (NowCaption 1.2.2)",
          text: "Most of v3's training speech came with machine labels that often leave out the words at a clip's start and end, which teaches a model to drop them. For v4, NVIDIA's Parakeet TDT 0.6B v2 (CC-BY-4.0) transcribed all 1,387,393 training clips again, and its text replaced those labels where it was plausible; human transcripts were kept. Two more 8-hour runs from v3 followed, with FastEmit and a small penalty for late words. The save with the fewest errors on a held-back dev slice whose words showed as soon as v3's was chosen before any test set was run on it. Its encoder is exported in an equivalent form that keeps each layer's attention keys and values instead of working them out again at every step: the same maths in less than half the CPU time.",
        },
        {
          title: "December 2026: the R9700",
          text: [
            "A Radeon AI PRO R9700 took over training on the PC, but long runs kept freezing the card, and some matrix products came out wrong without any error. Both came from a few kernels in AMD's maths library (hipBLASLt); training now uses tables that keep away from them, published as ",
            { label: "a free workaround", href: "https://github.com/Techlm77/gfx1201-hipblaslt-workaround" },
            " for any gfx1201 card. Along the way it turned out that since Linux 7.3 a stuck card was no longer reset, so every freeze needed a reboot: ",
            { label: "a fix went to the Linux kernel", href: "https://lore.kernel.org/all/20261228-fix3-staging-v4-1-ae207a570009@proton.me/" },
            ", and ",
            { label: "the root cause to AMD", href: "https://github.com/ROCm/rocm-libraries/issues/18474" },
            ". On 27 Dec 2026, between 05:37 and 07:54 UTC, the fix was also tested with a monitor on the card, with the whole desktop drawn by it, and with the card passed through to a virtual machine: every forced hang ended in a full reset, and the card carried on without a reboot. Since the workaround, training on the R9700 has run without a hang.",
          ],
        },
      ],
    },
    { h3: "Why INT8", id: "int8" },
    { p: "A model's weights are numbers, and they can be stored more or less precisely. NowCaption ships them as 8-bit integers (INT8), with one scale for each channel of the network rather than one for a whole layer, which keeps the accuracy close to full precision. The same blended weights were also exported in three other formats and measured on the same eight sets:" },
    {
      table: {
        id: "formats",
        caption: "The same model in four number formats",
        note: "Continuous use, eight test sets, against the shipped INT8",
        columns: [
          "Format",
          { label: "Download", num: true },
          "Words wrong",
          { label: "Delay, median", num: true },
          { label: "CPU (cores)", num: true },
          { label: "Peak memory", num: true },
        ],
        rows: [
          { highlight: ["INT8, per channel (shipped)", "127 MB", "13.31%", "0.210 s", "0.191", "348 MB"] },
          ["INT4 (with INT8 convolutions)", "88 MB", "13.90% (+0.60, worse beyond chance)", "0.221 s", "0.220", "274 MB"],
          ["FP16 (16-bit floating point)", "229 MB", "13.27% (within chance)", "0.230 s", "0.350", "853 MB"],
          ["FP32 (full precision)", "456 MB", "13.32% (within chance)", "0.230 s", "0.344", "928 MB"],
        ],
      },
    },
    { p: "Full precision made no measurable difference to accuracy, but showed words 20 ms later with about 80% more CPU and two and a half times the memory. INT4 saved memory but made more mistakes. So NowCaption ships INT8 only. For v4, keeping any part of the model at full precision also changed nothing that could be measured: INT8 rounding moves about 3% of words both ways." },
    { h3: "Reproducible", id: "reproduce" },
    {
      p: [
        "The blended full-precision weights are kept, and exporting them again with the same settings gives byte-for-byte the same model files, checked by SHA-256. The ",
        { label: "model card", href: "https://github.com/Techlm77/NowCaption/blob/main/MODEL-CARD-v3.md" },
        " lists the training data and licences, the run's settings, the SHA-256 of the two saves that were blended, and the checksums of every file. v4's ",
        { label: "model card", href: "https://github.com/Techlm77/NowCaption/blob/main/MODEL-CARD-v4.md" },
        " does the same for v4, and its archive packs byte for byte the same every time.",
      ],
    },
  ],
};
