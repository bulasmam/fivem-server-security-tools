#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const MAX_JOURNAL_BYTES = 5 * 1024 * 1024
const BURST_WINDOW_MS = 15 * 60 * 1000
const HIGH_RISK_NAME_RE =
  /(?:eulen|skript|redengine|susano|hx_|tzx|tzproject|phaze|lumia|xenos|cheat|aimbot|wallhack|spoofer|cleaner|wiper|bypass|loader)/i
const MEDIUM_NAME_RE = /(?:reshade|macro|autoclick|rapidfire|norecoil)/i
const SUSPICIOUS_EXT_RE = /\.(?:exe|zip|rar|7z|bat|cmd|ahk|rpf|asi)$/i
const SUSPICIOUS_DIR_RE =
  /(?:^|\\)(?:downloads|desktop|temp|appdata\\local\\temp|\$recycle\.bin)(?:\\|$)/i

export const SAMPLE_JOURNAL_CSV = [
  'Timestamp,Reason,FileName,FullPath',
  '2026-12-10 02:14:30,FILE_DELETE | CLOSE,eulen_loader.exe,C:\\Users\\PlayerDemo\\Downloads\\eulen_loader.exe',
  '2026-12-10 02:14:12,FILE_DELETE | CLOSE,skript_gg.zip,C:\\Users\\PlayerDemo\\Downloads\\skript_gg.zip',
  '2026-12-10 02:13:48,FILE_DELETE | CLOSE,cleaner_wipe.bat,C:\\Users\\PlayerDemo\\AppData\\Local\\Temp\\cleaner_wipe.bat',
  '2026-12-10 02:13:15,RENAME_OLD_NAME,redengine_menu.exe,C:\\Users\\PlayerDemo\\Desktop\\redengine_menu.exe',
  '2026-12-10 02:13:15,RENAME_NEW_NAME | CLOSE,discord_helper.txt,C:\\Users\\PlayerDemo\\Desktop\\discord_helper.txt',
  '2026-12-10 02:12:40,FILE_CREATE | CLOSE,macro_recoil.ahk,C:\\Users\\PlayerDemo\\Downloads\\macro_recoil.ahk',
  '2026-12-10 02:10:42,DATA_OVERWRITE | CLOSE,CitizenFX.log,C:\\Users\\PlayerDemo\\AppData\\Local\\FiveM\\FiveM.app\\logs\\CitizenFX.log',
].join('\n')

export function decodeJournalBuffer(buf) {
  if (buf.length > MAX_JOURNAL_BYTES) {
    throw new Error('File exceeds 5 MB safety limit.')
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.subarray(2).toString('utf16le')
  }
  if (buf.length >= 6 && buf[1] === 0 && buf[3] === 0 && buf[5] === 0) {
    return buf.toString('utf16le')
  }
  return buf.toString('utf8')
}

export function redactWindowsUserPath(rawPath) {
  return rawPath
    .replace(/((?:^|[\\/:])Users\\)([^\\/:]+)(\\|$)/gi, '$1<USER>$3')
    .replace(/(\\Users\\)([^\\]+)(\\)/gi, '$1<USER>$3')
}

function classifyAction(rawReason) {
  const u = rawReason.toUpperCase()
  if (u.includes('DELETE') || u.includes('UNLINK') || u.includes('REMOVE')) return 'deleted'
  if (u.includes('RENAME')) return 'renamed'
  if (u.includes('CREATE')) return 'created'
  if (u.includes('TRUNCATION') || u.includes('OVERWRITE') || u.includes('EXTEND') || u.includes('CLOSE')) return 'modified'
  return 'other'
}

function splitDelimitedLine(line, delimiter) {
  const out = []
  let cur = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === delimiter && !inQuotes) {
      out.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  out.push(cur.trim())
  return out
}

export function parseJournalTraceText(rawText) {
  const lines = rawText.replace(/\u0000/g, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  if (lines.length === 0) return { ok: false, error: 'Empty input' }

  const first = lines[0]
  const delimiter = first.includes('\t') ? '\t' : first.includes(';') ? ';' : first.includes(',') ? ',' : null
  const entries = []

  const startIdx = delimiter && /timestamp|reason|filename|path/i.test(first) ? 1 : 0
  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i]
    let ts = ''
    let reason = ''
    let fileName = ''
    let fullPath = ''
    if (delimiter) {
      const cells = splitDelimitedLine(line, delimiter)
      if (cells.length < 2) continue
      ts = cells[0] || ''
      reason = cells[1] || ''
      fileName = cells[2] || ''
      fullPath = cells[3] || cells[cells.length - 1] || fileName
    } else if (line.includes('|')) {
      const parts = line.split('|').map((p) => p.trim()).filter(Boolean)
      if (parts.length < 2) continue
      ts = parts.length >= 3 ? parts[0] : ''
      reason = parts.length >= 3 ? parts[1] : parts[0]
      fullPath = parts.slice(parts.length >= 3 ? 2 : 1).join(' | ')
      fileName = path.win32.basename(fullPath)
    } else {
      continue
    }

    const action = classifyAction(reason)
    const epochMs = Date.parse(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(ts) ? `${ts.replace(' ', 'T')}Z` : ts)
    const validMs = Number.isFinite(epochMs) ? epochMs : null
    const redactedPath = redactWindowsUserPath(fullPath)
    const combined = `${fileName} ${fullPath}`
    let severity = 'clean'
    if (
      HIGH_RISK_NAME_RE.test(combined) ||
      (SUSPICIOUS_EXT_RE.test(fileName) && SUSPICIOUS_DIR_RE.test(fullPath) && (action === 'deleted' || action === 'renamed'))
    ) {
      severity = 'high'
    } else if (
      (SUSPICIOUS_EXT_RE.test(fileName) && SUSPICIOUS_DIR_RE.test(fullPath)) ||
      MEDIUM_NAME_RE.test(combined)
    ) {
      severity = 'medium'
    }

    entries.push({
      timestamp: ts,
      epochMs: validMs,
      action,
      severity,
      fileName: fileName || path.win32.basename(fullPath),
      redactedPath,
      rawReason: reason,
    })
  }

  let maxMs = 0
  for (const e of entries) {
    if (e.epochMs !== null && e.epochMs > maxMs) maxMs = e.epochMs
  }
  const burstCount = entries.filter(
    (e) =>
      e.epochMs !== null &&
      maxMs - e.epochMs <= BURST_WINDOW_MS &&
      (e.action === 'deleted' || e.action === 'renamed') &&
      e.severity !== 'clean',
  ).length

  return {
    ok: true,
    totalRows: entries.length,
    flaggedHigh: entries.filter((e) => e.severity === 'high').length,
    flaggedMedium: entries.filter((e) => e.severity === 'medium').length,
    deletedCount: entries.filter((e) => e.action === 'deleted').length,
    renamedCount: entries.filter((e) => e.action === 'renamed').length,
    cleanupBurstDetected: burstCount >= 2,
    burstCount,
    entries,
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  const arg = process.argv[2]
  if (!arg) {
    console.error('Usage: node journal-trace.mjs <path/to/export.csv | --sample>')
    process.exit(1)
  }
  const raw = arg === '--sample' ? SAMPLE_JOURNAL_CSV : decodeJournalBuffer(fs.readFileSync(arg))
  console.log(JSON.stringify(parseJournalTraceText(raw), null, 2))
}
