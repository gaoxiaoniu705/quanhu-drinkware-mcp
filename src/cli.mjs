#!/usr/bin/env node
// Standard stdio MCP Server entrypoint for Quanhu Drinkware OEM/ODM Catalog & CBM Calculator.
// Zero external dependencies; runs cleanly on Node.js >= 18 via `npx github:gaoxiaoniu705/quanhu-drinkware-mcp`.
import { createInterface } from 'node:readline';
import { handleJsonRpcMessage } from './mcp-core.mjs';

const rl = createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON.' },
      }) + '\n'
    );
    return;
  }

  if (Array.isArray(parsed)) {
    const results = parsed.map((item) => handleJsonRpcMessage(item)).filter((r) => r !== null);
    if (results.length > 0) {
      process.stdout.write(JSON.stringify(results) + '\n');
    }
    return;
  }

  const resp = handleJsonRpcMessage(parsed);
  if (resp !== null) {
    process.stdout.write(JSON.stringify(resp) + '\n');
  }
});
