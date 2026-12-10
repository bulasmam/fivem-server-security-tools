#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const FILETIME_UNIX_EPOCH_TICKS = 116444736000000000n
const MIN_REASONABLE_MS = Date.UTC(2000, 0, 1)
const MAX_REASONABLE_MS = Date.UTC(2100, 0, 1)
const MAX_BAM_BYTES = 2 * 1024 * 1024
const HIGH_RISK_RE =
  /(?:eulen|redengine|skript\.gg|susano|tzproject|hxcheats|phaze|spoofer|cheatengine|autoclick|modmenu|clean_tool|cleaner|bypass)/i
const TEMP_FOLDER_RE = /(?:\\downloads\\|\\appdata\\local\\temp\\|\\\$recycle\.bin\\|\\desktop\\)/i

export const SAMPLE_BAM_REG = [
  'Windows Registry Editor Version 5.00',
  '',
  '[HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services\\bam\\State\\UserSettings\\S-1-5-21-1001234567-2004567890-3007890123-1001]',
  '"\\\\Device\\\\HarddiskVolume3\\\\Users\\\\PlayerDemo\\\\AppData\\\\Local\\\\FiveM\\\\FiveM.exe"=hex:00,2a,2b,42,4c,88,dd,01,00,00,00,00,00,00,00,00,00,00,00,00,02,00,00,00',
  '"\\\\Device\\\\HarddiskVolume4\\\\usb_clean_tool.exe"=hex:00,40,d4,47,4b,88,dd,01,00,00,00,00,00,00,00,00,00,00,00,00,02,00,00,00',
  '"\\\\Device\\\\HarddiskVolume3\\\\Users\\\\PlayerDemo\\\\Downloads\\\\eulen_loader.exe"=hex:00,56,7d,4d,4a,88,dd,01,00,00,00,00,00,00,00,00,00,00,00,00,02,00,00,00',
  '"\\\\Device\\\\HarddiskVolume3\\\\Users\\\\PlayerDemo\\\\Downloads\\\\reshade_preset_setup.exe"=hex:00,26,63,2f,49,88,dd,01,00,00,00,00,00,00,00,00,00,00,00,00,02,00,00,00',
  '"\\\\Device\\\\HarddiskVolume3\\\\Program Files\\\\Google\\\\Chrome\\\\Application\\\\chrome.exe"=hex:00,8e,84,af,3f,88,dd,01,00,00,00,00,00,00,00,00,00,00,00,00,02,00,00,00',
].join('\n')

export function decodeRegBuffer(buf) {
  if (buf.length > MAX_BAM_BYTES) {
    throw new Error('File exceeds 2 MB safety limit.')
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.subarray(2).toString('utf16le')
  }
  if (buf.length >= 6 && buf[1] === 0 && buf[3] === 0 && buf[5] === 0) {
    return buf.toString('utf16le')
  }
  return buf.toString('utf8')
}

export function parseWindowsFiletimeHex(hexBytes) {
  if (!Array.isArray(hexBytes) || hexBytes.length < 8) return null
  let ticks = 0n
  for (let i = 7; i >= 0; i--) {
    const b = hexBytes[i]
    if (!Number.isInteger(b) || b < 0 || b > 255) return null
    ticks = (ticks << 8n) + BigInt(b)
  }
  if (ticks <= FILETIME_UNIX_EPOCH_TICKS) return null
  const ms = Number((ticks - FILETIME_UNIX_EPOCH_TICKS) / 10000n)
  if (!Number.isFinite(ms) || ms < MIN_REASONABLE_MS || ms > MAX_REASONABLE_MS) return null
  return new Date(ms)
}

export function redactWindowsUserPath(rawPath) {
  return String(rawPath || '').replace(/(\\Users\\)([^\\]+)(\\)/gi, '$1<USER>$3')
}

export function parseBamRegText(rawText) {
  const normalized = String(rawText || '')
    .replace(/\u0000/g, '')
    .replace(/\\\r?\n[ \t]*/g, '')
  const entries = []
  let sid = 'Default'

  for (const rawLine of normalized.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith(';')) continue
    const sec = line.match(/^\[([^\]]+)\]$/)
    if (sec) {
      const m = sec[1].match(/(S-1-5-[0-9-]+)$/i)
      sid = m ? m[1] : sec[1].split('\\').pop() || 'Default'
      continue
    }
    const kv = line.match(/^"((?:[^"\\]|\\.)+)"\s*=\s*hex(?:\([0-9a-f]+\))?:([0-9a-fA-F,\s]+)$/i)
    if (!kv) continue
    const rawPath = kv[1].replace(/\\\\/g, '\\').replace(/\\"/g, '"')
    const bytes = kv[2]
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => Number.parseInt(s, 16))
    const date = parseWindowsFiletimeHex(bytes)
    if (!date) continue

    const redactedPath = redactWindowsUserPath(rawPath)
    const fileName = redactedPath.split('\\').pop() || redactedPath
    let severity = 'clean'
    const reasons = []
    if (HIGH_RISK_RE.test(rawPath)) {
      severity = 'high'
      reasons.push('Known cheat or cleanup keyword matched')
    }
    if (/\\Device\\HarddiskVolume([4-9]|\d{2,})\\/i.test(rawPath) && !/program files|steamapps|windows/i.test(rawPath)) {
      if (severity === 'clean') severity = 'medium'
      reasons.push('Executed from secondary or removable volume')
    }
    if (TEMP_FOLDER_RE.test(rawPath)) {
      if (severity === 'clean') severity = 'medium'
      reasons.push('Launched from Downloads / Temp / Desktop')
    }
    if (reasons.length === 0) reasons.push('Standard path')

    entries.push({
      sid,
      isoUtc: date.toISOString(),
      fileName,
      path: redactedPath,
      severity,
      reasons,
    })
  }

  entries.sort((a, b) => (a.isoUtc < b.isoUtc ? 1 : -1))
  return {
    total: entries.length,
    highRisk: entries.filter((e) => e.severity === 'high').length,
    reviewNeeded: entries.filter((e) => e.severity === 'medium').length,
    entries,
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const arg = process.argv[2]
  if (!arg || arg === '--help' || arg === '-h') {
    console.log('Usage:\n  node bam-parser.mjs <path/to/bam.reg>\n  node bam-parser.mjs --sample\n\nOnline zero-upload UI: https://mythos.ac/en/bam-parser')
    process.exit(0)
  }
  const text = arg === '--sample' ? SAMPLE_BAM_REG : decodeRegBuffer(fs.readFileSync(arg))
  const res = parseBamRegText(text)
  console.log(JSON.stringify(res, null, 2))
}
