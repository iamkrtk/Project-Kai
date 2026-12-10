# Project-Kai

Privacy-first local AI companion.

Mobile client → Tailscale → authenticated desktop gateway → local inference runtime. Qwen model identifiers are configurable.

This is a newly authored public reference scaffold, not the original production codebase. The example module is intentionally small and does not implement a complete application.

## Getting started

Install Node.js 20 or later and run `node --test` in the repository root.

## Structure

- `src/core.mjs`: example domain logic
- `src/core.test.mjs`: unit tests
- `SECURITY.md`: security guidance
- `CONTRIBUTING.md`: contribution process

## Roadmap

Expand domain modules, document integration boundaries, add accessibility and security tests. Production integration is out of scope.

## Licensing

No open-source license has been selected yet. Public visibility does not grant unrestricted reuse.
