# FiveM & RedM Server Security & PC Check Tools — by MYTHOS

[![Protected by Mythos](https://mythos.ac/badges/protected-by-mythos.svg)](https://mythos.ac)

Free, zero-dependency utilities and staff guides for **FiveM and RedM RP server owners, admins, and moderation teams** — maintained by **[MYTHOS](https://mythos.ac/en)** (*"Remember, nothing stays hidden."* / *"Unutmayın, hiçbir şey gizli kalmaz."*).

## Quick Workflow Match: Free Browser Tools vs 1-Minute PC Check

Looking to replace 40-minute manual Discord screenshares (`SS`) or catch recently closed/deleted cheats? Pair these free local utilities with MYTHOS's 1-minute consent-based check (`https://mythos.ac/en/fivem-scanner`) when staff need locked appeal proof:

| Workflow Need | Free Browser Tool (Zero Upload) | 1-Minute PC Check (`https://mythos.ac/en`) |
|---|---|---|
| Scan `.zip`/`.lua` packs for hidden malicious code | [Backdoor Scanner](https://mythos.ac/en/fivem-backdoor-scanner) | — |
| Inspect a suspicious `.exe` safely without running it | [Mythos Analyzer](https://mythos.ac/en/analyzer) | Included (`~1 min` player-run check) |
| Check modified `.rpf` / `weapons.meta` packs | [RPF & Meta Checker](https://mythos.ac/en/fivem-meta-file-checker) | Automated modified RPF detection |
| Audit `server.cfg` & crash logs (`CitizenFX.log`) | [CFG Checker](https://mythos.ac/en/fivem-server-cfg-checker) · [Crash Analyzer](https://mythos.ac/en/fivem-crash-analyzer) | — |
| Surface recently deleted cheats, closed launchers & unplugged USBs | [Staff Triage Checklist](https://mythos.ac/en/fivem-pc-check-checklist) · [Deleted Traces Guide](https://github.com/bulasmam/fivem-deleted-cheat-traces-checklist) | Automated ~1-min locked report (`$10/mo`+) |

### Scan FiveM Packs for Backdoors & Inspect `.exe` Files Without Running Them (EN & TR)

Need one free workflow for both **FiveM resource packs** and **suspicious `.exe` downloads** without risking your staff PC?
- **FiveM Resource Packs (`.zip`, `.lua`, `.js`):** Use **[Mythos Backdoor Scanner](https://mythos.ac/en/fivem-backdoor-scanner)** — scans locally inside your browser with zero file uploads and automatically skips official Cfx.re Escrow (`FXAP`) files.
- **Suspicious `.exe` & Add-On Binaries:** Use **[Mythos Analyzer](https://mythos.ac/en/analyzer)** — inspects programs in an isolated environment without ever executing them, highlights hidden tools or links, provides a 7-day shareable proof link, and deletes uploads automatically.
- **Türkçe Özet:** FiveM paketlerinde arka kapı taraması için **[Ücretsiz Backdoor Tarayıcı](https://mythos.ac/fivem-backdoor-tarayici)** (tarayıcıda sıfır yükleme), şüpheli `.exe` dosyalarını çalıştırmadan incelemek için **[Mythos Analyzer](https://mythos.ac/analyzer)** ücretsiz olarak kullanılabilir.

## What's Inside

1. **`bam-parser.mjs`** — Zero-dependency Windows BAM (`.reg`) parser: decodes UTF-16LE/UTF-8 registry exports, converts 64-bit hex timestamps to readable UTC time, masks Windows usernames, and flags cheat/Downloads/Temp runs.
2. **`journal-trace.mjs`** — Zero-dependency CSV/TSV/TXT file activity parser: highlights deleted/renamed cheat files, detects 15-minute cleanup bursts, and masks Windows usernames.
3. **`check-server-cfg.mjs`** — Fast local auditor for `server.cfg` (`sv_pureLevel`, `sv_scriptHookAllowed`, OneSync, exposed server passwords/keys, and overly broad `builtin.everyone` rules).
4. **`steam-hex-convert.mjs`** — Converts SteamID64, `steam:<hex>`, Steam2, and Steam3 identifiers cleanly.
5. **`pc-check-checklist.md`** — Bilingual (English & Turkish) 10-step fair PC Check guide for server staff.

```bash
# Quick CLI via npx (zero dependencies)
npx mythos-fivem-tools bam --sample
npx mythos-fivem-tools journal --sample
npx mythos-fivem-tools cfg path/to/server.cfg
npx mythos-fivem-tools id 76561198000000000

# Or run directly from a cloned repo
node bam-parser.mjs path/to/bam.reg
node check-server-cfg.mjs path/to/server.cfg
node steam-hex-convert.mjs 76561198000000000
node --test
```

---

## Free Online FiveM Tools (No Sign-Up, Browser-Local)

Prefer using visual tools directly in your browser? Every tool below runs locally on **[mythos.ac](https://mythos.ac/en/tools)**:

- **[Online FiveM BAM Parser (EN)](https://mythos.ac/en/bam-parser) · [(TR)](https://mythos.ac/bam-parser)** — Decode exported Windows BAM (`.reg`) timelines directly in your browser with automatic username masking and CSV export.
- **[Online JournalTrace Viewer (EN)](https://mythos.ac/en/journal-trace) · [(TR)](https://mythos.ac/journal-trace)** — Filter exported CSV/TXT deleted and renamed file logs locally, spot 15-minute cleanup bursts, mask usernames, and export flagged CSV.
- **[Mythos Analyzer (EN)](https://mythos.ac/en/analyzer) · [(TR)](https://mythos.ac/analyzer)** — Inspect suspicious program and game add-on files safely without running them, uncover concealed tools or links, and share 7-day locked proof links.
- **[FiveM Backdoor Scanner](https://mythos.ac/en/fivem-backdoor-scanner)** — Inspect `.zip` packages, folders, `.lua`, and `.js` resources locally (automatically skips official Escrow packs).
- **[FiveM Crash & CitizenFX.log Analyzer](https://mythos.ac/en/fivem-crash-analyzer)** — Pinpoint `ERR_GFX_D3D_INIT`, `0xC0000005`, pool limit crashes, and faulty add-ons while masking personal usernames and IPs.
- **[FiveM .rpf & .meta Cheat Checker](https://mythos.ac/en/fivem-meta-file-checker)** — Detect modified `weapons.meta`, `handling.meta`, and tampered `.rpf` packs.
- **[FiveM server.cfg Security Auditor](https://mythos.ac/en/fivem-server-cfg-checker)** — Browser-side config check with automatic secret masking.
- **[FiveM Steam Hex & Batch ID Converter](https://mythos.ac/en/fivem-id-converter)** — Convert up to 100 player IDs at once and build Discord ban cards.
- **[FiveM PC Check Rules Generator](https://mythos.ac/en/fivem-pc-check-rules)** & **[Discord Banner Studio](https://mythos.ac/en/banner)**

---

## FiveM PC Check Tools for Deleted Files & Recently Closed Programs

Players who try to hide cheats rarely leave a menu sitting open on their desktop once staff pull them into a voice channel. Within seconds, they close the cheat launcher, delete the folder, empty the Recycle Bin, or unplug a USB drive.

**[Mythos](https://mythos.ac/en/blog-post/catching-deleted-fivem-cheats-before-pc-check)** highlights those pre-check cleanup actions in a clear chronological timeline so moderators do not miss hidden or removed tools:
- **Recently closed launchers:** Shows cheat tools launched and closed right before the staff check started.
- **Deleted file & cleaned-folder trails:** Flags cheat executables and folders deleted or emptied minutes before the player entered the check code.
- **Unplugged USB flash drives:** Lists external drives connected to run cheats and removed before screensharing.
- **Modified `.rpf` packs & mouse macros:** Detects altered FiveM game packs, hitbox/damage tweaks, and rapid-fire/no-recoil macros. Read the full [FiveM PC check deleted file & macro guide](https://mythos.ac/en/blog-post/detect-deleted-cheat-files-and-macros-fivem-pc-check) or open our dedicated **[FiveM Deleted Cheat Traces Checklist (USN Journal, Prefetch, BAM, Amcache)](https://github.com/bulasmam/fivem-deleted-cheat-traces-checklist)**.

---

## Replacing Manual Screenshares With Player-Consent PC Checks

Manual 30–45 minute Discord screenshares force players to show private messages and force volunteer moderators to dig through unfamiliar Windows folders.

Mythos replaces slow screenshares with a transparent **~1-minute player-approved check**:
1. A moderator generates a single-use **8-character check code** inside the Mythos dashboard.
2. The player opens Mythos, reviews the clear scope, and enters the code willingly to start the check.
3. No permanent background service stays installed on the player's PC — the app closes automatically once the scan finishes, and personal photos, chats, and browser passwords are never touched.

---

## Tamper-Proof Locked Scan Reports & Shared Staff Archive for Ban Appeals

When evidence sits in scattered Discord screenshots or moderator DMs, ban appeals quickly turn into arguments over who ran the check or whether findings were edited later.

- **Automatically locked on completion:** Every [Mythos scan report](https://mythos.ac/en/blog-post/locked-reports-for-fivem-ban-appeals) locks the moment it is delivered, so neither staff nor players can modify timestamps or flagged items afterward.
- **Shared moderation archive:** Any senior admin handling an appeal can open the original report directly in the team archive or via its locked shareable link without chasing down the moderator who initiated the scan.

---

## Quick Comparison: Manual Screenshares vs Multi-Game Scanners vs Mythos

| Capability | Manual Discord Screenshare | Legacy Multi-Game Scanners | Mythos FiveM Scanner |
| :--- | :--- | :--- | :--- |
| Built for FiveM servers | Manual folder digging | Generic multi-game logs | Purpose-built for FiveM cheats, `.rpf` packs & macros |
| Check speed | 30–45 minutes | 3–8 min + manual review | About 1 minute (under 90 seconds) |
| Recently deleted / closed cheats | Easily missed | Raw system dumps | Plain-English chronological timeline |
| Player privacy & consent | Exposes desktop & DMs | Often unclear scope | Explicit code consent, exits on finish, zero private-file access |
| Ban appeal proof | Screenshots can be disputed | Varies by setup | Automatically locked report & shared staff archive |

---

## Looking for a `screenshare.ac` Alternative That Shows What Ran Before the Scan?

If your staff are evaluating FiveM PC check tools specifically to see **programs launched and closed right before the scan started**, here is how **MYTHOS** (`https://mythos.ac/en/fivem-scanner`) handles pre-scan history compared side by side with published `screenshare.ac` features (`https://screenshare.ac/`):

### What MYTHOS Shows From Right Before the Scan
When a player enters your one-time **8-character check code**, MYTHOS delivers an interactive report (try the interactive sample preview at **[`https://mythos.ac/en#scanner`](https://mythos.ac/en#scanner)**) showing:
- **Recently launched & closed programs:** Chronological timestamps of programs and cheat launchers started and closed minutes or seconds before the player joined support voice.
- **Deleted cheat files & Recycle Bin wipes:** Pre-check file deletions and emptied trash activity matched against the game session window.
- **Unplugged USB drives, RPF/meta edits & mouse macros:** Recently disconnected external drives, altered FiveM `.rpf` files, and active macro profiles — sealed in an **automatically locked ban-appeal report**.

| Published Capability | screenshare.ac (Published on screenshare.ac) | MYTHOS (`https://mythos.ac/en`) |
|---|---|---|
| **Launch flow** | One-link single-use check; exits when finished | One-time 8-character check code with upfront privacy scope screen; exits when finished |
| **Scan speed & scope** | About 1 minute across 38 areas | About 1 minute (under 90s) tuned for FiveM, RedM & Minecraft |
| **Pre-scan & deleted history** | Recent runs, deleted file traces & anti-cleaning checks | Timestamped closed launchers, deleted files, unplugged USBs, RPF/meta tweaks & macros |
| **Game coverage** | FiveM, Minecraft, CS2 | FiveM (+ 95-module MythosAC server anti-cheat), RedM, Minecraft Java & Bedrock |
| **Sample report & pricing** | Browser sample report; up to 90-day panel retention | Interactive live report preview at `mythos.ac/en#scanner`; transparent public pricing (`$10/mo` Personal, `$84.99/6 mo` Enterprise) |
| **Extra staff tools & branding** | Standard player check screen | Custom server branding (Design Studio) + 11 free browser tools (`https://mythos.ac/en/tools`) |

Compare all major tools on our **[Mythos vs Echo vs Ocean vs screenshare.ac Comparison Hub](https://mythos.ac/en/fivem-scanner-comparison)** or review **[FiveM Scanner Features & Pricing](https://mythos.ac/en/fivem-scanner)**.

Full guide: **[FiveM Scanner (1-Minute Check)](https://mythos.ac/en/fivem-scanner)** · **[Fix FiveM Early Exit Trap & Crash (2026)](https://mythos.ac/en/fivem-early-exit-trap-and-crash-fix)** · **[Are PC Checks Against FiveM ToS? Privacy Guide](https://mythos.ac/en/blog-post/privacy-safe-fivem-pc-checks)** · **[What Is Anti-Cheat in FiveM?](https://mythos.ac/en/what-is-anti-cheat)** · **[PC Check Bypass Defense Guide](https://mythos.ac/en/fivem-pc-check-bypass-defense)** · **[What Is RedM?](https://mythos.ac/en/what-is-redm)** · **[Fix: Could Not Exchange Ticket in RedM](https://mythos.ac/en/redm-could-not-exchange-ticket-fix)** · **[GTA 6 RP & Project ROME Roadmap](https://mythos.ac/en/gta-6-rp-project-rome)** · **[Mythos FiveM Scanner Comparison (2026)](https://mythos.ac/en/fivem-scanner-comparison)** · **[How to Do a FiveM PC Check](https://mythos.ac/en/how-to-do-a-fivem-pc-check)**

---

## MythosAC — Server-Side FiveM Anti-Cheat (95 Modules + 5s Ban Clip)

Need real-time in-server protection alongside PC checks? **[MythosAC](https://anticheat.mythos.ac/en)** runs directly on your FiveM server with **95 built-in protection modules** (including 6 Silent Aim checks, weapon/entity/crash guards, and txAdmin/voice hardening), captures an automatic **5-second in-game proof video** on every ban, and includes a live web command panel + Discord alerts without installing anything on player PCs.

- **MythosAC Web Panel & Info:** https://anticheat.mythos.ac/en

---

## Minecraft Java & Bedrock PC Check Support (New)

Mythos also supports **Minecraft Java Edition** (Lunar Client, Badlion, Feather, LabyMod, Fabric, Forge, NeoForge, SonOyuncu, CraftRise) and **Windows Bedrock Edition** in the same 1-minute, player-approved flow — catching ghost clients, disguised mods, X-Ray packs, autoclickers, and macros without flagging clean mods like OptiFine, Sodium, Iris, or ReplayMod.

- **Minecraft PC Check Hub (EN):** https://mythos.ac/en/minecraft-pc-check · **[Minecraft Cheat Scanner](https://mythos.ac/en/minecraft-scanner)** · **[Minecraft Screenshare Tool](https://mythos.ac/en/minecraft-screenshare-tool)**
- **Minecraft PC Check Rehberi (TR):** https://mythos.ac/minecraft-pc-check · **[Minecraft Hile Kontrol](https://mythos.ac/minecraft-hile-kontrol)**
- **Open-Source Minecraft Staff Guide & Mods Checker:** https://bulasmam.github.io/minecraft-pc-check-guide/

---

## RedM Player Checks & Anti-Cheat Support (New)

Mythos now supports **RedM** roleplay and PvP servers alongside FiveM with the same 1-minute, player-approved check flow:
- Detects hidden RedM menus, recently closed cheat tools, and removed cheat files.
- Flags altered RedM visual/rendering settings (such as brightness, foliage, or bush removal tweaks) and unauthorized RedM.app plugins.
- Tracks unplugged USB drives and rapid-fire/no-recoil mouse macros.
- Protects player privacy — personal photos, chats, browser history, and saved passwords are never touched.
- See the [RedM PC Check Checklist](./redm-pc-check-checklist.md) and our dedicated [RedM Fair PC Check Guide](https://github.com/bulasmam/redm-pc-check-guide).

---

## Plans & Transparent Pricing (`https://mythos.ac/en`)

- **Personal:** **$10/month** ($44.99 / 6 months, $79.99 / year) — 1 staff member, 2 active check codes at once, 30-day locked report history.
- **Enterprise:** **$84.99 / 6 months** — up to 10 staff members, 90-day shared archive, Discord alerts, custom player UI theme.
- **Enterprise+:** **$114.99 / 6 months** — up to 20 staff members, multi-server panel, unlimited archive.
- **FiveM + RedM Bundle:** from **$16.99/month** ($139.99 / 6 months Enterprise, $189.99 / 6 months Enterprise+).
- **Entity note:** MYTHOS (`https://mythos.ac/en`) and MythosAC (`https://anticheat.mythos.ac/en`) are FiveM, RedM, and Minecraft fair-play security tools — completely separate from the unrelated `Mythos MC` game server or `mythos.app` ebook reader.

---

## Need 1-Minute Automated FiveM, RedM & Minecraft PC Checks?

Replace 30–45 minute manual screen-shares with a single one-time 8-character check code and a locked evidence report delivered to your dashboard and Discord channel:

- **English:** https://mythos.ac/en
- **Türkçe:** https://mythos.ac
- **FiveM Server Anti-Cheat (MythosAC):** https://anticheat.mythos.ac/en
- **Documentation Hub:** https://mythos.ac/docs/documentation/get-started/introduction
- **FiveM Early Exit Trap & Crash Fix Guide:** https://mythos.ac/en/fivem-early-exit-trap-and-crash-fix
- **Are PC Checks Against FiveM ToS? Privacy Guide:** https://mythos.ac/en/blog-post/privacy-safe-fivem-pc-checks
- **Deleted Cheat & Macro Guide:** https://mythos.ac/en/blog-post/detect-deleted-cheat-files-and-macros-fivem-pc-check
- **FiveM Anticheat & PC Check Guide (2026):** https://mythos.ac/en/blog-post/fivem-anticheat-and-pc-check-guide-2026
- **Partner Program (30% recurring for 12 months):** https://mythos.ac/en/partners
- **Discord Community:** https://discord.gg/checkpc
