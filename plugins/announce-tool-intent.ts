import { Plugin } from "@opencode/plugin"

export default Plugin.define({
  id: "announce-tool-intent",
  setup: async (ctx) => {
    await ctx.session.hook("context", (event) => {
      event.system.push({
        type: "text",
        text: "每次调用工具前，先用一句话自然语言说明你接下来要做什么",
      })
    })
  },
})
