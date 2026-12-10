#!/usr/bin/env node
import fs from 'node:fs'
import { auditServerCfg } from './check-server-cfg.mjs'
import { convertSteamId } from './steam-hex-convert.mjs'
import { SAMPLE_BAM_REG, decodeRegBuffer, parseBamRegText } from './bam-parser.mjs'
import { SAMPLE_JOURNAL_CSV, decodeJournalBuffer, parseJournalTraceText } from './journal-trace.mjs'

function printHelp() {
  console.log(`mythos-fivem-tools — Free FiveM server utilities by Mythos (https://mythos.ac/en)

Usage:
  mythos-fivem-tools cfg <path/to/server.cfg>
  mythos-fivem-tools id <steam64 | steam:hex | STEAM_0:x:y | [U:1:id]>
  mythos-fivem-tools bam <path/to/bam.reg | --sample>
  mythos-fivem-tools journal <path/to/export.csv | --sample>

Browser utilities (no upload, no sign-up):
  https://mythos.ac/en/tools
  https://mythos.ac/en/bam-parser
  https://mythos.ac/en/journal-trace
  https://mythos.ac/en/analyzer`)
}

export function runCli(argv) {
  const [cmd, arg] = argv
  if (!cmd || cmd === '--help' || cmd === '-h') {
    printHelp()
    return 0
  }
  if (cmd === 'cfg') {
    if (!arg) {
      console.error('Error: missing path to server.cfg')
      printHelp()
      return 1
    }
    const raw = fs.readFileSync(arg, 'utf8')
    const res = auditServerCfg(raw)
    console.log(JSON.stringify(res, null, 2))
    return 0
  }
  if (cmd === 'id') {
    if (!arg) {
      console.error('Error: missing Steam identifier')
      printHelp()
      return 1
    }
    const res = convertSteamId(arg)
    console.log(JSON.stringify(res, null, 2))
    return 0
  }
  if (cmd === 'bam') {
    if (!arg) {
      console.error('Error: missing path to bam.reg (or pass --sample)')
      printHelp()
      return 1
    }
    const raw = arg === '--sample' ? SAMPLE_BAM_REG : decodeRegBuffer(fs.readFileSync(arg))
    const res = parseBamRegText(raw)
    console.log(JSON.stringify(res, null, 2))
    return 0
  }
  if (cmd === 'journal') {
    if (!arg) {
      console.error('Error: missing path to journal CSV/TXT (or pass --sample)')
      printHelp()
      return 1
    }
    const raw = arg === '--sample' ? SAMPLE_JOURNAL_CSV : decodeJournalBuffer(fs.readFileSync(arg))
    const res = parseJournalTraceText(raw)
    console.log(JSON.stringify(res, null, 2))
    return 0
  }
  console.error(`Unknown command: ${cmd}`)
  printHelp()
  return 1
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  process.exit(runCli(process.argv.slice(2)))
}
