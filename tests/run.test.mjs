import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { auditServerCfg } from '../check-server-cfg.mjs'
import { runCli } from '../cli.mjs'
import { SAMPLE_JOURNAL_CSV, parseJournalTraceText } from '../journal-trace.mjs'
import { convertSteamId } from '../steam-hex-convert.mjs'

test('auditServerCfg catches insecure pure/scripthook/everyone ACE flags', () => {
  const sample = [
    'sv_pureLevel 0',
    'sv_scriptHookAllowed 1',
    'add_ace builtin.everyone command.kick allow',
  ].join('\n')
  const res = auditServerCfg(sample)
  assert.equal(res.ok, false)
  assert.ok(res.findings.some((f) => f.code === 'PURE_OFF'))
  assert.ok(res.findings.some((f) => f.code === 'HOOK_ON'))
  assert.ok(res.findings.some((f) => f.code === 'EVERYONE_ALLOW'))
})

test('convertSteamId roundtrips Steam64, steam:hex, Steam2, and Steam3', () => {
  const res = convertSteamId('76561198000000000')
  assert.equal(res.fivemHex, 'steam:1100001025e4c00')
  const fromHex = convertSteamId(res.fivemHex)
  assert.equal(fromHex.steam64, '76561198000000000')
  assert.equal(convertSteamId(res.steam2).steam64, '76561198000000000')
  assert.equal(convertSteamId(res.steam3).steam64, '76561198000000000')
})

test('cli.mjs handles --help, id, and cfg commands cleanly', () => {
  assert.equal(runCli(['--help']), 0)
  assert.equal(runCli(['id', '76561198000000000']), 0)
  const tmpCfg = path.join(os.tmpdir(), `mythos-test-${Date.now()}.cfg`)
  fs.writeFileSync(tmpCfg, 'set sv_pureLevel 2\nsv_scriptHookAllowed 0\n', 'utf8')
  try {
    assert.equal(runCli(['cfg', tmpCfg]), 0)
  } finally {
    fs.unlinkSync(tmpCfg)
  }
})

test('journal-trace parses sample CSV, flags cheats, masks usernames, and handles CLI', () => {
  const res = parseJournalTraceText(SAMPLE_JOURNAL_CSV)
  assert.equal(res.ok, true)
  assert.equal(res.totalRows, 7)
  assert.ok(res.flaggedHigh >= 4)
  assert.equal(res.cleanupBurstDetected, true)
  assert.ok(res.entries.every((e) => e.redactedPath.includes('<USER>')))
  assert.equal(runCli(['journal', '--sample']), 0)
})
