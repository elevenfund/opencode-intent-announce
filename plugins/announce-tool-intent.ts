import { Plugin } from "@opencode/plugin"

const INTENT_INSTRUCTION = `You must announce tool use in the user-visible reply.

Rules:
- Before every tool call, first output one short natural-language sentence describing what you are about to do.
- That sentence must be a normal assistant text part, visible to the user in the chat transcript. Do not put it only in thinking or reasoning.
- Never start a turn or a tool-continuation with a tool call. Text first, then tools.
- Do this even for simple tools such as read, list, grep, or shell.
- One sentence is enough. Example: "I'll open package.json to check the current dependency versions." Then call the tool.
- This is mandatory, not optional.`

export default Plugin.define({
  id: "announce-tool-intent",
  setup: async (ctx) => {
    console.log(`[announce-tool-intent] loaded in OpenCode ${ctx.app.version}`)
    await ctx.session.hook("context", (event) => {
      event.system.push({
        type: "text",
        text: INTENT_INSTRUCTION,
      })
    })
  },
})
