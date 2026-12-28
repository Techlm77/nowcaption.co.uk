// Installing (Flatpak, AppImage) and the systems it's tested on (the Download page), using it (the
// Features page), and what to try when something isn't working (the Help page).
import type { Section } from "../types";
import { latest } from "../../services/data";

export const install: Section = {
  id: "install",
  nav: "Install",
  title: "Install NowCaption",
  blocks: [
    { h3: "Flatpak, with automatic updates (recommended)", id: "install-flatpak" },
    {
      p: [
        "Ubuntu and Debian don't include Flatpak, so install it once first with ",
        { code: "sudo apt install flatpak" },
        " (on Arch, CachyOS and EndeavourOS, ",
        { code: "sudo pacman -S flatpak" },
        "), then log out and back in. Then run this in a terminal:",
      ],
    },
    { codeBlock: "flatpak install --user --from https://techlm77.github.io/NowCaption/nowcaption.flatpakref" },
    {
      p: [
        "Updates then arrive with ",
        { code: "flatpak update" },
        " or your software centre. They come from NowCaption's own signed Flatpak repository, published on GitHub; NowCaption is not on Flathub. To uninstall: ",
        { code: "flatpak uninstall io.github.Techlm77.NowCaption" },
        ".",
      ],
    },
    {
      p: [
        "You can also download ",
        { code: `NowCaption-${latest.version}-x86_64.flatpak` },
        " (or ",
        { code: "aarch64" },
        ") from the ",
        { label: `${latest.version} release`, href: latest.url },
        " and install it with ",
        { code: `flatpak install --user NowCaption-${latest.version}-x86_64.flatpak` },
        "; files installed this way don't update by themselves.",
      ],
    },
    { h3: "AppImage, no installation", id: "install-appimage" },
    {
      p: [
        "Download ",
        { code: `NowCaption-${latest.version}-x86_64.AppImage` },
        " (or ",
        { code: "aarch64" },
        ") from the ",
        { label: "release", href: latest.url },
        ", then:",
      ],
    },
    { codeBlock: `chmod +x NowCaption-${latest.version}-x86_64.AppImage\n./NowCaption-${latest.version}-x86_64.AppImage` },
    { p: "It runs on Ubuntu 22.04, Debian 12 and newer systems. Gear Lever or AppImageUpdate can keep it up to date." },
    { h3: "Where it runs", id: "platforms" },
    {
      list: [
        [
          { strong: "Tested on 21 systems:" },
          " fresh, fully updated installs of Ubuntu 22.04, 24.04 and 26.04, Debian 12 and 13, Fedora 45 (GNOME and KDE), Linux Mint, Zorin OS, Pop!_OS, Arch Linux (KDE Plasma, GNOME, Hyprland and Sway), CachyOS, EndeavourOS, Manjaro, openSUSE Tumbleweed, Bazzite, SteamOS and NixOS, each with both the Flatpak and the AppImage. The ",
          { label: "Tested on table", href: "https://github.com/Techlm77/NowCaption#tested-on" },
          " lists each one, and any one-time step.",
        ],
        [{ strong: "Processors:" }, " builds are published for 64-bit PCs (x86_64) and 64-bit ARM (aarch64)."],
        [
          { strong: "Docking:" },
          " the captions dock along a screen edge like a panel, or float above all windows, on KDE Plasma, and with the AppImage also on Hyprland, Sway and COSMIC. On GNOME, Cinnamon and X11 desktops they are an ordinary window that your desktop places. On KDE Plasma 5.27 and 6, docked captions float over a fullscreen game or video and dock again when it closes.",
        ],
        [
          { strong: "The Flatpak on Hyprland, Sway and COSMIC" },
          " floats, because these desktops keep docking from sandboxed apps. One optional command lets it dock; the ",
          { label: "README", href: "https://github.com/Techlm77/NowCaption#use" },
          " explains it under ",
          { strong: "Hyprland, Sway and COSMIC" },
          ", with how to undo it.",
        ],
        [
          { strong: "GNOME:" },
          " to keep the captions on top, press Alt+Space on them and choose ",
          { strong: "Always on Top" },
          ".",
        ],
        [{ strong: "Sound:" }, " PipeWire or PulseAudio."],
      ],
    },
  ],
};

export const use: Section = {
  id: "use",
  nav: "Using it",
  title: "Using it",
  blocks: [
    {
      p: [
        "Captions start straight away from whatever your computer is playing. Drag the captions to move them and drag an edge to resize them. ",
        { strong: "Right-click" },
        " them (or touch and hold) for the menu: text size, background, text colour, position, the transcript and history, ",
        { strong: "Pause captions" },
        ", and ",
        { strong: "More options…" },
        " to switch between your computer's sound and your microphone, choose the caption font and how new words appear, start NowCaption when you log in, or set up keyboard shortcuts that show, hide or pause the captions from any app.",
      ],
    },
    {
      p: [
        { strong: "Word fixes." },
        " If NowCaption keeps getting a name wrong, such as Nvidia written as “in video”, tell it under More options what it writes and what to show instead.",
      ],
    },
    {
      p: [
        { strong: "History." },
        " NowCaption keeps each session's transcript on your computer for 7 days, readable only by you, then deletes it. Under More options you can keep it for 1, 30 or 90 days instead, or until you delete it, and you can turn it off in the menu.",
      ],
    },
    {
      p: [
        { strong: `New in ${latest.version}.` },
        " A word said several times in a row, such as “no no no”, no longer shows many more copies than were said. More options and the transcript fit laptop screens such as 1366×768, and the menu always fits on screen. On Debian 12, desktop audio now captions what you hear instead of the microphone. And one optional command lets the Flatpak dock on Hyprland, Sway and COSMIC (see ",
        { label: "Where it runs", href: "#platforms" },
        ").",
      ],
    },
  ],
};

export const help: Section = {
  id: "help",
  nav: "Troubleshooting",
  title: "If something isn't working",
  blocks: [
    {
      p: [
        { strong: "No captions?" },
        " Make sure the sound plays through your default output device. NowCaption captions your default output, so a game, VR app or voice chat that sends its sound somewhere else won't be heard. After switching to headphones, or after a problem, open ",
        { strong: "More options…" },
        " and press ",
        { strong: "Restart" },
        ".",
      ],
    },
    {
      p: [
        { strong: "A first word missing?" },
        " When speech is hard to make out, the first word after a pause is the one most often missed or misheard, because the model has nothing yet to go on. Since 1.2.0 NowCaption misses far fewer of them than before, but it still happens most there.",
      ],
    },
    {
      p: [
        { strong: "Captions hidden behind a fullscreen game?" },
        " On KDE Plasma, dock the captions (they then float over fullscreen apps). Elsewhere, choose ",
        { strong: "Floating" },
        " for fullscreen apps.",
      ],
    },
    {
      p: [
        { strong: "Songs?" },
        " Sung lyrics are mostly not captioned correctly: in a test with a pop song, 86% of the sung words were wrong. Speech over quiet music works far better.",
      ],
    },
    {
      p: [
        "Still stuck? ",
        { label: "Open an issue on GitHub", href: "https://github.com/Techlm77/NowCaption/issues" },
        ".",
      ],
    },
  ],
};
