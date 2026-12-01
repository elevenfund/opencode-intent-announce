# opencode-intent-announce

OpenCode 2.x plugin that uses the `ctx.session.hook("context")` hook (the 2.x successor of the 1.x `chat.system.transform` hook) so the model states a one-sentence natural-language intent before each tool use.

This repository contains no secrets, tokens, API keys, or personal data.

## What it does

The plugin appends this system instruction to the session context:

> 每次调用工具前，先用一句话自然语言说明你接下来要做什么

Before any `tool_use`, the model should first say in plain language what it is about to do.

## Install

1. Copy `plugins/announce-tool-intent.ts` into your OpenCode plugins directory, usually `~/.config/opencode/plugins/`.
2. OpenCode 2.x auto-discovers local TypeScript plugins in that folder. If you register plugins explicitly, point `plugins` at the **directory** (not the `.ts` file):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["./plugins"]
}
```

A minimal example is in `opencode.json` in this repository. Do not put API keys or other secrets in that file.

## Requirements

- OpenCode 2.x (tested with 2.4.3)
- `@opencode/plugin`
