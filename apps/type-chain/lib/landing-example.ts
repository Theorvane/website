/** Type-checked against the public @theorvane/type-chain@0.2.3 package. */
export const landingExample = `import { z } from "zod";
import { Tool, getToolDefinitions } from "@theorvane/type-chain";

class CatalogTools {
  @Tool({
    name: "find_product",
    description: "Find a product by id.",
    schema: z.object({ id: z.string() }),
  })
  findProduct({ id }: { id: string }) {
    return { id, available: true };
  }
}

const definitions = getToolDefinitions(new CatalogTools());`;

export const exampleSource = "https://www.npmjs.com/package/@theorvane/type-chain/v/0.2.3";
