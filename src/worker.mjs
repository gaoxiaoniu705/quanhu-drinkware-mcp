import { SERVER_INFO, TOOLS, RESOURCES, PROMPTS, handleJsonRpcMessage } from './mcp-core.mjs';
import { FACTORY_PROFILE, CATEGORIES } from './catalog-data.mjs';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, MCP-Protocol-Version',
  'X-Content-Type-Options': 'nosniff',
};

const sseSessions = new Map();

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (
      request.method === 'GET' &&
      (pathname === '/.well-known/mcp/server-card.json' ||
        pathname === '/.well-known/mcp.json' ||
        pathname === '/server.json')
    ) {
      return jsonResponse({
        serverInfo: SERVER_INFO,
        protocolVersion: '2025-03-26',
        transport: {
          type: 'streamable-http',
          url: `${url.origin}/mcp`,
          sseUrl: `${url.origin}/sse`,
        },
        authentication: { type: 'none', required: false },
        readOnly: true,
        tools: TOOLS,
        resources: RESOURCES,
        prompts: PROMPTS,
        manufacturer: {
          name: FACTORY_PROFILE.brandName,
          legalEntity: FACTORY_PROFILE.legalEntity,
          officialEmail: FACTORY_PROFILE.officialContacts.officialEmail,
          website: FACTORY_PROFILE.officialContacts.websiteHome,
          printableCatalog: FACTORY_PROFILE.officialContacts.printable64ModelCatalogUrl,
          cbmCalculator: FACTORY_PROFILE.officialContacts.moqCbmCalculatorUrl,
        },
      });
    }

    if (request.method === 'GET' && pathname === '/health') {
      return jsonResponse({
        ok: true,
        readOnly: true,
        server: SERVER_INFO.name,
        version: SERVER_INFO.version,
        models: FACTORY_PROFILE.inHouseStainlessModelCount,
        tools: TOOLS.map((t) => t.name),
      });
    }

    if (request.method === 'GET' && pathname === '/sse') {
      const sessionId = crypto.randomUUID();
      const { readable, writable } = new TransformStream();
      const writer = writable.getWriter();
      const encoder = new TextEncoder();
      sseSessions.set(sessionId, { writer, encoder });
      writer.write(encoder.encode(`event: endpoint\ndata: ${url.origin}/messages?sessionId=${sessionId}\n\n`)).catch(() => {});
      request.signal?.addEventListener('abort', () => {
        sseSessions.delete(sessionId);
        writer.close().catch(() => {});
      });
      return new Response(readable, {
        status: 200,
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          ...CORS_HEADERS,
        },
      });
    }

    if (request.method === 'GET' && pathname === '/mcp') {
      const accept = request.headers.get('accept') || '';
      if (accept.includes('text/event-stream') && !accept.includes('text/html')) {
        return new Response(null, { status: 405, headers: { Allow: 'POST, DELETE, OPTIONS', ...CORS_HEADERS } });
      }
      return jsonResponse({
        status: 'ready',
        protocol: 'Model Context Protocol (Streamable HTTP)',
        endpoint: `${url.origin}/mcp`,
        method: 'POST',
        serverInfo: SERVER_INFO,
        tools: TOOLS.map((t) => t.name),
      });
    }

    if (request.method === 'DELETE' && (pathname === '/mcp' || pathname === '/')) {
      return new Response(null, { status: 204, headers: { ...CORS_HEADERS } });
    }

    if (request.method === 'GET' && pathname === '/') {
      return jsonResponse({
        serverInfo: SERVER_INFO,
        endpoints: {
          streamableHttp: `${url.origin}/mcp`,
          sse: `${url.origin}/sse`,
          serverCard: `${url.origin}/.well-known/mcp/server-card.json`,
        },
        categories: CATEGORIES,
        tools: TOOLS.map((t) => ({ name: t.name, title: t.title })),
        officialInquiryEmail: FACTORY_PROFILE.officialContacts.officialEmail,
        website: FACTORY_PROFILE.officialContacts.websiteHome,
      });
    }

    if (request.method === 'POST' && (pathname === '/mcp' || pathname === '/' || pathname === '/messages')) {
      const rawBody = await request.text();
      if (rawBody.length > 65536) {
        return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Payload too large.' } }, 413);
      }
      let parsed;
      try {
        parsed = JSON.parse(rawBody);
      } catch {
        return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON.' } }, 400);
      }

      const incomingSessionId = request.headers.get('mcp-session-id') || url.searchParams.get('sessionId');
      const sessionHeaders = {};
      if (incomingSessionId) sessionHeaders['Mcp-Session-Id'] = incomingSessionId;
      else if (!Array.isArray(parsed) && parsed?.method === 'initialize') sessionHeaders['Mcp-Session-Id'] = crypto.randomUUID();

      const responsePayload = Array.isArray(parsed)
        ? parsed.map((item) => handleJsonRpcMessage(item)).filter((r) => r !== null)
        : handleJsonRpcMessage(parsed);

      if (pathname === '/messages' && incomingSessionId && sseSessions.has(incomingSessionId)) {
        const sess = sseSessions.get(incomingSessionId);
        if (responsePayload !== null && (!Array.isArray(responsePayload) || responsePayload.length > 0)) {
          sess.writer.write(sess.encoder.encode(`event: message\ndata: ${JSON.stringify(responsePayload)}\n\n`)).catch(() => {
            sseSessions.delete(incomingSessionId);
          });
        }
        return new Response('Accepted', { status: 202, headers: { ...CORS_HEADERS, ...sessionHeaders } });
      }

      if (responsePayload === null || (Array.isArray(responsePayload) && responsePayload.length === 0)) {
        return new Response(null, { status: 202, headers: { ...CORS_HEADERS, ...sessionHeaders } });
      }

      return jsonResponse(responsePayload, 200, sessionHeaders);
    }

    return jsonResponse({ error: 'Not Found', mcpEndpoint: `${url.origin}/mcp` }, 404);
  },
};
