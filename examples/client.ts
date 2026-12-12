import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

async function main(): Promise<void> {
  const endpoint = new URL(process.env.MCP_URL ?? 'https://finray.tech/mcp');
  const client = new Client({ name: 'finray-open-data-example', version: '1.0.0' });
  const transport = new StreamableHTTPClientTransport(endpoint);
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    console.log('Available tools:', tools.map((tool) => tool.name));
    const result = await client.callTool({
      name: 'lookup_iso20022_reason_code',
      arguments: { code: 'AC04' },
    });
    if (result.isError) throw new Error('The tool returned an error');
    for (const part of result.content as Array<{ type: string; text?: string }>) {
      if (part.type === 'text' && part.text) {
        const record = JSON.parse(part.text);
        console.log(JSON.stringify(record, null, 2));
      }
    }
  } finally {
    await client.close();
  }
}
main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
