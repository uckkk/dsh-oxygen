import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "氧元素";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "element_info",
    description: "返回元素 Oxygen（氧，O）的原子序数、原子量与类别。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Oxygen（氧）", symbol: "O", atomic_number: 8, atomic_mass: 15.999, category: "非金属" } }))(args),
  }));
}

export { apply, inject, name };
