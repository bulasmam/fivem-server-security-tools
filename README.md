# FiveM Server Security & PC Check Tools — by Mythos

[![Protected by Mythos](https://mythos.ac/badges/protected-by-mythos.svg)](https://mythos.ac)

Free, zero-dependency utilities and staff guides for **FiveM RP server owners, admins, and moderation teams** — maintained by **[Mythos](https://mythos.ac/en)** (*"Remember, nothing stays hidden."* / *"Unutmayın, hiçbir şey gizli kalmaz."*).

## What's Inside

1. **`check-server-cfg.mjs`** — Fast local auditor for `server.cfg` (`sv_pureLevel`, `sv_scriptHookAllowed`, OneSync, exposed server passwords/keys, and overly broad `builtin.everyone` rules).
2. **`steam-hex-convert.mjs`** — Converts SteamID64, `steam:<hex>`, Steam2, and Steam3 identifiers cleanly.
3. **`pc-check-checklist.md`** — Bilingual (English & Turkish) 10-step fair PC Check guide for server staff.

```bash
node check-server-cfg.mjs path/to/server.cfg
node steam-hex-convert.mjs 76561198000000000
node --test
```

---

## Free Online FiveM Tools (No Sign-Up, Browser-Local)

Prefer using visual tools directly in your browser? Every tool below runs locally on **[mythos.ac](https://mythos.ac/en/tools)**:

- **[Mythos Analyzer (EN)](https://mythos.ac/en/analyzer) · [(TR)](https://mythos.ac/analyzer)** — Inspect suspicious `.exe`, `.dll`, `.sys`, or `.efi` files safely without running them, uncover concealed tools or links, and share 7-day read-only proof links.
- **[FiveM Backdoor Scanner](https://mythos.ac/en/fivem-backdoor-scanner)** — Inspect `.zip` packages, folders, `.lua`, and `.js` resources locally (automatically skips official Escrow packs).
- **[FiveM Crash & CitizenFX.log Analyzer](https://mythos.ac/en/fivem-crash-analyzer)** — Pinpoint `ERR_GFX_D3D_INIT`, `0xC0000005`, pool limit crashes, and faulty add-ons while masking personal usernames and IPs.
- **[FiveM .rpf & .meta Cheat Checker](https://mythos.ac/en/fivem-meta-file-checker)** — Detect modified `weapons.meta`, `handling.meta`, and tampered `.rpf` packs.
- **[FiveM server.cfg Security Auditor](https://mythos.ac/en/fivem-server-cfg-checker)** — Browser-side config check with automatic secret masking.
- **[FiveM Steam Hex & Batch ID Converter](https://mythos.ac/en/fivem-id-converter)** — Convert up to 100 player IDs at once and build Discord ban cards.
- **[FiveM PC Check Rules Generator](https://mythos.ac/en/fivem-pc-check-rules)** & **[Discord Banner Studio](https://mythos.ac/en/banner)**

---

## Need 1-Minute Automated FiveM PC Checks?

Replace 30–45 minute manual screen-shares with a single one-time 8-character check code and a locked evidence report delivered to your dashboard and Discord channel:

- **English:** https://mythos.ac/en
- **Türkçe:** https://mythos.ac
- **Partner Program (30% recurring for 12 months):** https://mythos.ac/en/partners
- **Discord Community:** https://discord.gg/checkpc
