#!/usr/bin/env node
/**
 * Free FiveM server.cfg Security Auditor CLI
 * Run: node check-server-cfg.mjs path/to/server.cfg
 */
import fs from 'node:fs'

export function auditServerCfg(rawText) {
  const lines = String(rawText || '').split(/\r?\n/)
  const findings = []
  let hasPure = false
  let scriptHookAllowed = false
  let oneSync = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line || line.startsWith('#') || line.startsWith('//')) continue
    const low = line.toLowerCase()

    if (/^(?:(?:set|sets|setr)\s+)?sv_purelevel\s+([0-9]+)/i.test(line)) {
      const lvl = Number(line.match(/([0-9]+)\s*$/)?.[1] || '0')
      hasPure = true
      if (lvl < 1) {
        findings.push({ line: i + 1, severity: 'high', code: 'PURE_OFF', msg: 'sv_pureLevel is 0 — players can load modified local game packs.' })
      }
    }
    if (/sv_scripthookallowed\s+1/i.test(low)) {
      scriptHookAllowed = true
      findings.push({ line: i + 1, severity: 'high', code: 'HOOK_ON', msg: 'sv_scriptHookAllowed 1 allows client-side mod loaders on your server.' })
    }
    if (/onesync\s+(on|1|true)/i.test(low)) {
      oneSync = true
    }
    if (/^(?:rcon_password|sv_licensekey|mysql_connection_string)\s+/i.test(low) && !/change_me|xxxx|\*\*\*/i.test(low)) {
      findings.push({ line: i + 1, severity: 'warn', code: 'SECRET_PRESENT', msg: 'Sensitive server credential line present — never share raw server.cfg publicly.' })
    }
    if (/add_ace\s+builtin\.everyone\s+.*allow/i.test(low)) {
      findings.push({ line: i + 1, severity: 'high', code: 'EVERYONE_ALLOW', msg: 'Over-broad builtin.everyone allow rule gives every player elevated permission.' })
    }
  }

  if (!hasPure) {
    findings.push({ line: 0, severity: 'medium', code: 'PURE_MISSING', msg: 'sv_pureLevel is not set — recommend set sv_pureLevel 1 or 2.' })
  }
  if (!oneSync) {
    findings.push({ line: 0, severity: 'info', code: 'ONESYNC_MISSING', msg: 'OneSync flag not detected; verify txAdmin or command-line OneSync setting.' })
  }

  return {
    ok: findings.filter((f) => f.severity === 'high').length === 0,
    hasPure,
    scriptHookAllowed,
    oneSync,
    findings,
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  const target = process.argv[2]
  if (!target) {
    console.log('Usage: node check-server-cfg.mjs <path/to/server.cfg>')
    console.log('Online browser version (auto-masks keys): https://mythos.ac/en/fivem-server-cfg-checker')
    process.exit(1)
  }
  const res = auditServerCfg(fs.readFileSync(target, 'utf8'))
  console.log(JSON.stringify(res, null, 2))
}
