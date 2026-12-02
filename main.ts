// importer les ressources pour le serveur MCP
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// creation du serveur
const server = new McpServer({
    name: "server-mcp-basic",
    version: "1.0.0"
});

// un outil / tool
server.tool(
    'ping-server',
    'Tool to ping the mcp server.',
    async () => {
        return {
            content: [
                {
                    type: "text",
                    text: "It works!"
                }
            ]
        };
    }
);

// un outil / tool avec un paramètre
server.tool(
    'reverse-word',
    'Tool to reverse a word.',
    {
        word: z.string().describe("The word to reverse."),
    },
    async ({word}) => {
        const reversedWord = word.split('').reverse().join('');

        return {
            content: [
                {
                    type: "text",
                    text: `The word ${word} reversed is ${reversedWord}.`
                }
            ]
        };
    }
);

// initialiser la communication
const transport = new StdioServerTransport();
server.connect(transport);
