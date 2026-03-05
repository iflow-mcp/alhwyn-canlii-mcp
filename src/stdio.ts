#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { MyMCP } from "./index.js";

async function main() {
  // 创建一个模拟的 DurableObjectState 和 Env
  const mockState = {
    storage: {
      get: async () => undefined,
      put: async () => undefined,
      delete: async () => undefined,
      list: async () => [],
      getAlarm: async () => null,
      setAlarm: async () => {},
      transaction: async () => undefined,
    },
    id: "stdio-adapter",
    waitUntil: () => {},
  };

  const mockEnv = {
    CANLII_API: process.env.CANLII_API || "",
  };

  // 创建 MyMCP 实例
  const mcp = new MyMCP(mockState as any, mockEnv as any);
  
  // 初始化 MCP 服务器
  await mcp.init();
  
  // 获取服务器实例
  const server = await mcp.server;
  
  // 创建 stdio 传输
  const transport = new StdioServerTransport();
  
  // 连接服务器到 stdio 传输
  await server.connect(transport);
  
  console.error("CanLII MCP Server started with stdio transport");
}

main().catch((error) => {
  console.error("Error starting server:", error);
  process.exit(1);
});