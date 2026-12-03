# Architecture source of truth

Updated: 6 October 2026, 16:45 IST (UTC+5:30).

This file sits in the repo root with the other docs. Those files are the source of truth for the codebase.

Before changing routes, models, auth, env, a user flow, or a response body, read:

- [ARCHITECTURE.md](ARCHITECTURE.md) for stack, API mounts, collections, routes, env, and known mismatches
- [FLOWS.md](FLOWS.md) for signup, login, post tuition, apply, unlock, and coin flows
- [API.md](API.md) for each response key and what the client does with it

Trust the code when it disagrees with those files. Do not invent endpoints, collections, roles, response keys, or libraries that the files and the code do not contain.

When a change alters those areas, update the matching markdown files in the same edit. Set each file's **Updated** line to the current date and time. Remove a known mismatch only after the code no longer has it.
