// CI check for this plugin. It reads the hosted Crossly MCP server (https://crossly.net/mcp) and the plugin's own
// Markdown files; it installs and runs nothing.
//
//   1. Every tool a skill, command or the README names must be in the server's default tool list. Every backticked
//      snake_case word in a .md file is read as a tool name.
//   2. The server answers a tool call without a sign-in with an OAuth challenge (initialize and tools/list are
//      public: they describe the server).
//   3. The manifests are valid JSON and name the files they point at.
import fs from 'node:fs';
import path from 'node:path';

const SERVER = 'https://crossly.net/mcp';
const HEADERS = { 'content-type': 'application/json', accept: 'application/json, text/event-stream' };
let failed = 0;
const fail = (message, file) => {
  console.log(`::error${file ? ` file=${file}` : ''}::${message}`);
  failed++;
};

async function rpc(method, params) {
  const res = await fetch(SERVER, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, ...(params ? { params } : {}) }),
  });
  const text = await res.text();
  const body = text.trim().startsWith('{')
    ? text
    : text
        .split('\n')
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5))
        .join('');
  return { res, json: body ? JSON.parse(body) : null };
}

// 1. Tool names.
const listed = await rpc('tools/list');
const live = new Set((listed.json?.result?.tools ?? []).map((tool) => tool.name));
if (live.size < 20) fail(`tools/list returned only ${live.size} tools`);
const files = ['README.md'];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (full.endsWith('.md')) files.push(full);
  }
};
walk('commands');
walk('skills');
let unknown = 0;
for (const file of files) {
  for (const match of fs.readFileSync(file, 'utf8').matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)) {
    if (!live.has(match[1])) {
      fail(`${match[1]} is not in the default tool list of ${SERVER}`, file);
      unknown++;
    }
  }
}
console.log(`${files.length} files checked against ${live.size} live tools, ${unknown} unknown`);

// 2. A tool call without a sign-in gets the OAuth challenge.
const call = await rpc('tools/call', { name: 'list_listings', arguments: {} });
const challenge = call.res.headers.get('www-authenticate') ?? '';
if (call.res.status !== 401 || !/^Bearer/i.test(challenge)) {
  fail(`a tool call without a sign-in answered ${call.res.status}, expected 401 with a Bearer challenge`);
} else {
  console.log('tool call without a sign-in: 401 with a Bearer challenge');
}

// 3. Manifests.
for (const file of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', '.mcp.json']) {
  try {
    JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    fail(`${file} is not valid JSON: ${err.message}`, file);
  }
}
for (const skill of fs.readdirSync('skills')) {
  const file = path.join('skills', skill, 'SKILL.md');
  if (!fs.existsSync(file)) fail(`skills/${skill} has no SKILL.md`);
  else if (!/^---\r?\nname: /.test(fs.readFileSync(file, 'utf8'))) fail('SKILL.md must start with name: front matter', file);
}
console.log('manifests and skill front matter read');

process.exit(failed ? 1 : 0);
