import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

test('plugin.json and marketplace.json follow official 2026 Claude Plugin schema with zero broken refs', () => {
  const plugin = JSON.parse(readFileSync(join(ROOT, '.claude-plugin/plugin.json'), 'utf8'));
  const market = JSON.parse(readFileSync(join(ROOT, '.claude-plugin/marketplace.json'), 'utf8'));
  const mcp = JSON.parse(readFileSync(join(ROOT, '.mcp.json'), 'utf8'));

  assert.equal(plugin.name, 'vendor-risk-compliance');
  assert.match(plugin.name, /^[a-z0-9-]+$/);
  assert.ok(plugin.displayName && plugin.version && plugin.description);
  assert.ok(plugin.userConfig?.apify_token?.sensitive === true);

  assert.equal(market.name, 'vendor-risk-compliance');
  assert.equal(market.plugins.length, 1);
  assert.equal(market.plugins[0].name, plugin.name);
  assert.equal(market.plugins[0].source, './');

  const servers = Object.entries(mcp.mcpServers || {});
  assert.equal(servers.length, 3);
  for (const [name, cfg] of servers) {
    assert.equal(cfg.type, 'http', `${name} must use remote HTTP MCP transport`);
    const u = new URL(cfg.url);
    assert.equal(u.protocol, 'https:', `${name} URL must be HTTPS`);
    assert.ok(u.pathname.endsWith('/mcp'), `${name} URL must end with /mcp`);
    // Ensure every ${user_config.KEY} reference is declared in plugin.json userConfig
    const hdr = JSON.stringify(cfg.headers || {});
    for (const m of hdr.matchAll(/\$\{user_config\.([A-Za-z0-9_]+)\}/g)) {
      assert.ok(plugin.userConfig[m[1]], `undeclared user_config key: ${m[1]}`);
    }
  }
});

test('all bundled skills have valid YAML frontmatter and zero symlinks exist', () => {
  const skillsDir = join(ROOT, 'skills');
  const entries = readdirSync(skillsDir).sort();
  assert.deepEqual(entries, [
    'icm-context-architect',
    'oss-license-drift-guard',
    'vendor-security-due-diligence',
  ]);

  for (const slug of entries) {
    const skillPath = join(skillsDir, slug, 'SKILL.md');
    assert.ok(existsSync(skillPath), `Missing ${skillPath}`);
    assert.equal(lstatSync(skillPath).isSymbolicLink(), false);
    const md = readFileSync(skillPath, 'utf8');
    assert.match(md, /^---\nname:\s*[a-z0-9-]+\ndescription:\s*.+\n---/s);
  }
});
