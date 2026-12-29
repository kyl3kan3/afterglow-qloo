import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {createMcpServer} from './lib/mcp.mjs';
const server=createMcpServer({access:'stdio'});
await server.connect(new StdioServerTransport());
