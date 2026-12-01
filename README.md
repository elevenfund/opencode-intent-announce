# opencode-intent-announce

OpenCode 2.x plugin that uses the `ctx.session.hook("context")` hook (the 2.x successor of the 1.x `chat.system.transform` hook) so the model states a one-sentence natural-language intent before each tool use.

This repository contains no secrets, tokens, API keys, or personal data.

## What it does

The plugin appends this system instruction to the session context:

> You must announce tool use in the user-visible reply.
>
> Rules:
> - Before every tool call, first output one short natural-language sentence describing what you are about to do.
> - That sentence must be a normal assistant text part, visible to the user in the chat transcript. Do not put it only in thinking or reasoning.
> - Never start a turn or a tool-continuation with a tool call. Text first, then tools.
> - Do this even for simple tools such as read, list, grep, or shell.
> - One sentence is enough. Example: "I'll open package.json to check the current dependency versions." Then call the tool.
> - This is mandatory, not optional.

The announcement must appear as a normal assistant text part in the chat transcript, not only in thinking or reasoning. Never start a turn or a tool-continuation with a tool call: text first, then tools. This is mandatory, not optional.

## Install

1. Copy the `plugins` directory to `~/.config/opencode/plugins/` or to the project's `.opencode/plugins/`.
2. In `opencode.json`, register that `plugins` directory with an **absolute path**. Do not use a relative path such as `"./plugins"`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["/absolute/path/to/plugins"]
}
```

3. Run `opencode plugin list`. It should list `announce-tool-intent`.
4. Then run `opencode service restart`.

Do not treat the `opencode.json` in this repository as the recommended install method.

## Requirements

- OpenCode 2.x (tested with 2.4.3)
- `@opencode/plugin`
