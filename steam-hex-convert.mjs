#!/usr/bin/env node
/**
 * Free FiveM SteamID64 <-> steam:hex <-> Steam2 <-> Steam3 Converter CLI
 * Run: node steam-hex-convert.mjs 76561198000000000
 */

const STEAM_BASE = 76561197960265728n

export function convertSteamId(input) {
  const raw = String(input || '').trim()
  if (!raw) throw new Error('Empty Steam identifier')

  let steam64 = null
  if (/^\d{17}$/.test(raw)) {
    steam64 = BigInt(raw)
  } else if (/^(?:steam:)?([0-9a-f]{12,16})$/i.test(raw)) {
    const hex = raw.replace(/^steam:/i, '')
    steam64 = BigInt('0x' + hex)
  } else if (/^STEAM_[0-5]:([01]):(\d+)$/i.test(raw)) {
    const m = raw.match(/^STEAM_[0-5]:([01]):(\d+)$/i)
    steam64 = STEAM_BASE + BigInt(m[2]) * 2n + BigInt(m[1])
  } else if (/^\[U:1:(\d+)\]$/i.test(raw)) {
    const m = raw.match(/^\[U:1:(\d+)\]$/i)
    steam64 = STEAM_BASE + BigInt(m[1])
  } else {
    throw new Error(`Unsupported Steam format: ${raw}`)
  }

  const accountId = steam64 - STEAM_BASE
  const y = accountId & 1n
  const z = (accountId - y) / 2n

  return {
    steam64: steam64.toString(),
    fivemHex: `steam:${steam64.toString(16)}`,
    steam2: `STEAM_0:${y}:${z}`,
    steam3: `[U:1:${accountId}]`,
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  const arg = process.argv[2]
  if (!arg) {
    console.log('Usage: node steam-hex-convert.mjs <steam64 | steam:hex | STEAM_0:x:y | [U:1:id]>')
    console.log('Batch browser converter: https://mythos.ac/en/fivem-id-converter')
    process.exit(1)
  }
  console.log(JSON.stringify(convertSteamId(arg), null, 2))
}
