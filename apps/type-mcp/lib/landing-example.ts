/** Type-checked against the public @theorvane/type-mcp@0.4.0 package. */
export const landingExample = `import { z } from "zod";
import { McpServer, McpTool, getMcpServerDefinition } from "@theorvane/type-mcp";

@McpServer({ name: "catalog", version: "1.0.0" })
class CatalogTools {
  @McpTool({ input: z.object({ id: z.string() }) })
  findProduct({ id }: { id: string }) {
    return { id, available: true };
  }
}

const definition = getMcpServerDefinition(CatalogTools);`;

export const exampleSource = "https://github.com/Theorvane/TypeMCP/blob/v0.4.0/README.md";
