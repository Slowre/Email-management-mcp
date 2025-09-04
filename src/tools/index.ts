import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp";

import { registerEmailTools, registerSendEmailSimulator } from "@/tools/email";

export function registerTools(server: McpServer) {
  registerEmailTools(server);
  registerSendEmailSimulator(server);
}
